// src/pages/about/voiceMotion.js
// One shared "mouth target" for Nova. Narrator writes into `voice` every frame,
// NovaFaceCanvas reads it and does the smoothing + drawing.
//
//   voice.open   0..1  how far the jaw drops
//   voice.wide   0..1  lips stretched sideways ("ee", "s")
//   voice.round  0..1  lips pulled in and rounded ("oo", "oh")
//   voice.sib    0..1  sibilant / fricative: teeth show, small opening
//
// Three sources feed it, best first:
//   1. your MP3, analysed live (loudness + spectrum), delayed by the output latency
//      so the lips land exactly when the sound is heard
//   2. the browser voice: no audio access, so mouth cues are built from the words
//      (one pulse per syllable, vowel decides the shape, consonants close the lips)
//   3. silent captions: the same text cues, on the caption timer

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

export const voice = { open: 0, wide: 0, round: 0, sib: 0, live: false };

export const closeMouth = () => {
  voice.open = voice.wide = voice.round = voice.sib = 0;
  voice.live = false;
  hist.length = 0;
};

/* ---------- 1. live analysis of the MP3 ---------- */

const hist = []; // recent frames: { t, o, w, r, s }

export const createAnalyserReader = (ctx, an) => {
  an.fftSize = 1024;
  an.smoothingTimeConstant = 0;
  an.minDecibels = -90;
  an.maxDecibels = -20;
  const td = new Uint8Array(an.fftSize);
  const fd = new Uint8Array(an.frequencyBinCount);
  const hz = ctx.sampleRate / an.fftSize;
  const bin = (f) => Math.max(1, Math.min(fd.length - 1, Math.round(f / hz)));
  const b250 = bin(250), b900 = bin(900), b2800 = bin(2800), b7000 = bin(7000);

  let peak = 0.08; // slow-moving loudest level: makes quiet and loud recordings open the same

  return () => {
    an.getByteTimeDomainData(td);
    let sum = 0;
    for (let i = 0; i < td.length; i++) {
      const v = (td[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.sqrt(sum / td.length);

    an.getByteFrequencyData(fd);
    let lo = 0, mid = 0, hi = 0, wsum = 0, wf = 0;
    for (let b = b250; b <= b7000; b++) {
      const p = Math.pow(fd[b] / 255, 3);
      if (b < b900) lo += p;
      else if (b < b2800) mid += p;
      else hi += p;
      if (b <= bin(5000)) {
        wsum += p;
        wf += p * b * hz;
      }
    }
    const total = lo + mid + hi + 1e-6;
    const centroid = wsum > 1e-6 ? wf / wsum : 1200;

    peak = Math.max(0.04, Math.max(rms, peak * 0.9985));
    const gate = rms < 0.009 ? 0 : 1;
    const norm = clamp(rms / peak) * gate;

    // sibilants: lots of energy above 2.8 kHz
    const sib = clamp((hi / total - 0.38) / 0.35) * gate;
    let open = clamp(Math.pow(norm, 0.65) * 1.12);
    open *= 1 - 0.55 * sib;
    const wide = clamp((centroid - 1300) / 1400) * gate * (0.6 + 0.4 * norm);
    const round = clamp((1050 - centroid) / 520) * clamp(norm * 1.6);
    return { o: open, w: wide, r: round, s: sib };
  };
};

// push the raw frame, then read it back `latency` seconds late
export const pushFrame = (now, f) => {
  hist.push({ t: now, o: f.o, w: f.w, r: f.r, s: f.s });
  while (hist.length > 2 && now - hist[0].t > 0.7) hist.shift();
};

export const sampleDelayed = (now, latency) => {
  const want = now - clamp(latency, 0, 0.25);
  let h = hist[0];
  for (let i = 0; i < hist.length; i++) {
    if (hist[i].t <= want) h = hist[i];
    else break;
  }
  if (!h) return;
  voice.open = h.o;
  voice.wide = h.w;
  voice.round = h.r;
  voice.sib = h.s;
  voice.live = true;
};

/* ---------- 2 + 3. cues built from text ---------- */

// vowel -> mouth shape
const SHAPE = {
  a: { o: 0.95, w: 0.2, r: 0 },
  e: { o: 0.6, w: 0.75, r: 0 },
  i: { o: 0.42, w: 1, r: 0 },
  y: { o: 0.42, w: 0.9, r: 0 },
  o: { o: 0.78, w: 0, r: 0.85 },
  u: { o: 0.48, w: 0, r: 1 },
};

// one word -> a list of syllable cues, times in seconds from `t0`
export const wordCues = (word, t0, dur) => {
  const groups = word.toLowerCase().match(/[aeiouy]+/g) || [];
  const list = groups.length ? groups : ["e"];
  const slot = dur / list.length;
  const hiss = /^(s|sh|ch|z|f|th)/i.test(word) ? 0.5 : 0;
  return list.map((g, i) => ({
    t0: t0 + i * slot,
    t1: t0 + (i + 1) * slot,
    ...SHAPE[g[0]],
    s: i === 0 ? hiss : 0,
  }));
};

// a whole sentence -> cues, assuming `msPerChar` of speech
export const sentenceCues = (text, msPerChar) => {
  const out = [];
  const re = /[A-Za-z0-9'’]+|[,;:]|[.!?]+/g;
  let m;
  while ((m = re.exec(text))) {
    const t = (m.index * msPerChar) / 1000;
    const w = m[0];
    if (/^[,;:]$/.test(w) || /^[.!?]+$/.test(w)) continue; // pauses are just gaps
    const dur = Math.max(0.16, (w.length * msPerChar) / 1000 * 0.92);
    out.push(...wordCues(w, t, dur));
  }
  return out;
};

// the cue list evaluated at time `t` (seconds). Syllable edges close the lips (consonants).
export const sampleCues = (cues, t) => {
  for (let i = 0; i < cues.length; i++) {
    const c = cues[i];
    if (t < c.t0) break;
    if (t < c.t1) {
      const u = (t - c.t0) / (c.t1 - c.t0);
      const env = Math.pow(Math.sin(Math.PI * u), 0.6);
      voice.open = c.o * env;
      voice.wide = c.w * env;
      voice.round = c.r * env;
      voice.sib = (c.s || 0) * (1 - u);
      voice.live = true;
      return;
    }
  }
  voice.open = voice.wide = voice.round = voice.sib = 0;
  voice.live = true;
};
