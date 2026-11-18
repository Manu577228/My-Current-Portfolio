// src/pages/portfolio/novaLipSync.js
// Lip-sync engine for Nova. No React in here, so it is easy to test.
//
// A mouth "pose" is four numbers:
//   jaw    0..1    how far the mouth is open
//   shape -1..1    -1 = rounded / pursed ("oo", "oh"), 0 = neutral, +1 = wide ("ee")
//   fric   0..1    teeth showing (s, f, th, sh sounds)
//   tongue 0..1    tongue raised (t, d, l, n, th)
//
// Where the pose comes from (best source first):
//   1. MP3 + offline analysis : the clip is decoded once and analysed ahead of
//      time (loudness, vowel colour, sibilance). Playback just reads the
//      track at audio.currentTime, so there is no analyser lag.
//   2. MP3 + live analyser    : same idea, measured on the fly (used for the
//      first moments while the clip is still being analysed).
//   3. Text timeline          : the line is turned into visemes (letters ->
//      mouth shapes) and timed. Used for the browser voice, and re-synced on
//      every word boundary event the browser gives us.
//
// The same text parse drives the karaoke caption, so the highlighted word and
// the mouth always agree.

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (u) => u * u * (3 - 2 * u);

// the mouth leads the sound by a hair, which is how real speech looks
const LEAD = 0.035;

/* ------------------------------------------------------------------ */
/* FFT (radix 2, in place)                                             */
/* ------------------------------------------------------------------ */
const FFT_N = 1024;
const HOP_S = 0.01; // one analysis frame every 10 ms
const rev = new Uint16Array(FFT_N);
const cosT = new Float32Array(FFT_N / 2);
const sinT = new Float32Array(FFT_N / 2);
const hann = new Float32Array(FFT_N);
(() => {
  const bits = Math.log2(FFT_N);
  for (let i = 0; i < FFT_N; i++) {
    let r = 0;
    for (let b = 0; b < bits; b++) if (i & (1 << b)) r |= 1 << (bits - 1 - b);
    rev[i] = r;
    hann[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (FFT_N - 1));
  }
  for (let k = 0; k < FFT_N / 2; k++) {
    cosT[k] = Math.cos((2 * Math.PI * k) / FFT_N);
    sinT[k] = Math.sin((2 * Math.PI * k) / FFT_N);
  }
})();

function fft(re, im) {
  const n = FFT_N;
  for (let i = 0; i < n; i++) {
    const j = rev[i];
    if (j > i) {
      let t = re[i]; re[i] = re[j]; re[j] = t;
      t = im[i]; im[i] = im[j]; im[j] = t;
    }
  }
  for (let size = 2; size <= n; size <<= 1) {
    const half = size >> 1;
    const step = n / size;
    for (let i = 0; i < n; i += size) {
      for (let j = 0, k = 0; j < half; j++, k += step) {
        const wr = cosT[k];
        const wi = -sinT[k];
        const a = i + j;
        const b = a + half;
        const tr = re[b] * wr - im[b] * wi;
        const ti = re[b] * wi + im[b] * wr;
        re[b] = re[a] - tr;
        im[b] = im[a] - ti;
        re[a] += tr;
        im[a] += ti;
      }
    }
  }
}

const quant = (arr, q, from = 0, to = arr.length) => {
  const s = Array.prototype.slice.call(arr, from, to).sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.floor(q * (s.length - 1)))] : 0;
};

/* ------------------------------------------------------------------ */
/* 1. Offline audio analysis                                           */
/* ------------------------------------------------------------------ */
const BARS = [90, 300, 800, 2000, 4500, 9000]; // 5 equaliser bands

export function analyzeSamples(samples, sr) {
  const hop = Math.max(1, Math.round(sr * HOP_S));
  const n = Math.max(1, Math.floor(samples.length / hop));
  const binHz = sr / FFT_N;
  const bin = (f) => Math.max(1, Math.min(FFT_N / 2 - 1, Math.round(f / binHz)));
  const band = (p, f0, f1) => {
    let s = 0;
    for (let k = bin(f0); k <= bin(f1); k++) s += p[k];
    return s;
  };

  const re = new Float32Array(FFT_N);
  const im = new Float32Array(FFT_N);
  const p = new Float32Array(FFT_N / 2);
  const rms = new Float32Array(n);
  const low = new Float32Array(n);
  const mid = new Float32Array(n);
  const hi = new Float32Array(n);
  const sib = new Float32Array(n);
  const fA = new Float32Array(n);
  const fB = new Float32Array(n);
  const b5 = new Float32Array(n * 5);

  for (let i = 0; i < n; i++) {
    const start = i * hop - FFT_N / 2; // centred on the frame time
    let sq = 0;
    for (let j = 0; j < FFT_N; j++) {
      const idx = start + j;
      const v = idx >= 0 && idx < samples.length ? samples[idx] : 0;
      sq += v * v;
      re[j] = v * hann[j];
      im[j] = 0;
    }
    rms[i] = Math.sqrt(sq / FFT_N);
    fft(re, im);
    for (let k = 0; k < FFT_N / 2; k++) p[k] = re[k] * re[k] + im[k] * im[k];
    low[i] = band(p, 250, 900);
    mid[i] = band(p, 900, 2300);
    hi[i] = band(p, 2300, 4500);
    sib[i] = band(p, 4500, 9500);
    fA[i] = band(p, 200, 450);
    fB[i] = band(p, 500, 1000);
    for (let k = 0; k < 5; k++) b5[i * 5 + k] = band(p, BARS[k], BARS[k + 1]);
  }

  // loudness -> 0..1 with a noise gate that adapts to the clip
  const p90 = quant(rms, 0.9);
  const p10 = quant(rms, 0.1);
  const gate = Math.min(p10 * 1.6, p90 * 0.15) + 0.002;
  const span = Math.max(p90 - gate, 1e-4);
  const norm = new Float32Array(n);
  for (let i = 0; i < n; i++) norm[i] = clamp((rms[i] - gate) / span);

  // vowel colour, measured against this clip's own range among voiced frames
  const voiced = [];
  for (let i = 0; i < n; i++) if (norm[i] > 0.12) voiced.push(i);
  const rr = new Float32Array(n);
  const ff = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    rr[i] = Math.log10((hi[i] + 0.35 * mid[i] + 1e-9) / (low[i] + 1e-9));
    ff[i] = Math.log10((fB[i] + 1e-9) / (fA[i] + 1e-9));
  }
  const vr = voiced.map((i) => rr[i]);
  const vf = voiced.map((i) => ff[i]);
  const r20 = quant(vr, 0.2), r80 = quant(vr, 0.8);
  const f20 = quant(vf, 0.2), f80 = quant(vf, 0.8);

  const jaw = new Float32Array(n);
  const shape = new Float32Array(n);
  const fric = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    if (norm[i] <= 0.03) continue;
    const sp = clamp((rr[i] - r20) / Math.max(r80 - r20, 0.25)); // 0 round .. 1 wide
    const f1 = clamp((ff[i] - f20) / Math.max(f80 - f20, 0.25)); // 0 close .. 1 open vowel
    const tot = low[i] + mid[i] + hi[i] + sib[i] + 1e-12;
    const fr = smooth(clamp((sib[i] / tot - 0.2) / 0.4));
    let j = Math.pow(norm[i], 0.7) * (0.7 + 0.3 * f1);
    j *= 1 - 0.65 * fr; // s / sh / f: teeth, not a wide open mouth
    jaw[i] = j;
    let sh = (sp - 0.5) * 2;
    if (sh > 0) sh *= 1 - 0.6 * f1; // an open "ah" is not a smile
    shape[i] = lerp(sh, 0.45, fr);
    fric[i] = fr;
  }

  // gentle smoothing so frame noise never looks like mumbling
  const blur = (a, times) => {
    for (let t = 0; t < times; t++) {
      const o = new Float32Array(a.length);
      for (let i = 0; i < a.length; i++) {
        o[i] = 0.25 * a[Math.max(0, i - 1)] + 0.5 * a[i] + 0.25 * a[Math.min(a.length - 1, i + 1)];
      }
      a.set(o);
    }
  };
  blur(jaw, 1);
  blur(shape, 2);
  blur(fric, 2);

  // equaliser bands, normalised per band
  const bars = new Float32Array(n * 5);
  for (let k = 0; k < 5; k++) {
    const col = new Float32Array(n);
    for (let i = 0; i < n; i++) col[i] = b5[i * 5 + k];
    const top = Math.max(quant(col, 0.95), 1e-9);
    for (let i = 0; i < n; i++) bars[i * 5 + k] = clamp(Math.sqrt(col[i] / top));
  }

  // where speech starts and ends, and the silent gaps inside it
  let iStart = -1;
  let iEnd = -1;
  for (let i = 0; i + 2 < n; i++) {
    if (jaw[i] > 0.1 && jaw[i + 1] > 0.1 && jaw[i + 2] > 0.1) {
      if (iStart < 0) iStart = i;
      iEnd = i + 2;
    }
  }
  const duration = n * HOP_S;
  const vs = iStart >= 0 ? iStart * HOP_S : 0;
  const ve = iEnd >= 0 ? (iEnd + 1) * HOP_S : duration;
  const gaps = [];
  let run = -1;
  for (let i = Math.max(0, iStart); i <= Math.min(n - 1, iEnd); i++) {
    if (jaw[i] < 0.06) {
      if (run < 0) run = i;
    } else if (run >= 0) {
      if (i - run >= 14) gaps.push({ start: run * HOP_S, end: i * HOP_S });
      run = -1;
    }
  }

  return { hop: HOP_S, n, duration, vs, ve, gaps, jaw, shape, fric, level: norm, bars };
}

export async function analyzeAudio(arrayBuffer) {
  const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!AC) return null;
  const ctx = new AC(1, 1, 44100);
  const audio = await new Promise((res, rej) => {
    const pr = ctx.decodeAudioData(arrayBuffer, res, rej);
    if (pr && pr.then) pr.then(res, rej);
  });
  const ch = audio.numberOfChannels;
  const len = audio.length;
  const mono = new Float32Array(len);
  for (let c = 0; c < ch; c++) {
    const d = audio.getChannelData(c);
    for (let i = 0; i < len; i++) mono[i] += d[i] / ch;
  }
  return analyzeSamples(mono, audio.sampleRate);
}

function sampleTrack(tr, t, out) {
  const x = clamp(t / tr.hop, 0, tr.n - 1);
  const i0 = Math.floor(x);
  const i1 = Math.min(tr.n - 1, i0 + 1);
  const f = x - i0;
  out.jaw = lerp(tr.jaw[i0], tr.jaw[i1], f);
  out.shape = lerp(tr.shape[i0], tr.shape[i1], f);
  out.fric = lerp(tr.fric[i0], tr.fric[i1], f);
  out.tongue = 0;
  for (let k = 0; k < 5; k++) out.bars[k] = lerp(tr.bars[i0 * 5 + k], tr.bars[i1 * 5 + k], f);
}

/* ------------------------------------------------------------------ */
/* 2. Text -> visemes -> timeline                                      */
/* ------------------------------------------------------------------ */
const pauseAfter = (w) => {
  if (/[.!?\u2026]["'\u2019\u201d)\]]*$/.test(w)) return 0.34;
  if (/[,;:\u2014\u2013]["'\u2019\u201d)\]]*$/.test(w)) return 0.16;
  return 0;
};

/** Splits a line into words with character ranges. Shared with the caption. */
export function parseText(text) {
  const out = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(text))) {
    out.push({ text: m[0], c0: m.index, c1: m.index + m[0].length, pause: pauseAfter(m[0]) });
  }
  return out;
}

const mk = (jaw, shape, w, extra) => ({ jaw, shape, fric: 0, tongue: 0, w, ...(extra || {}) });
const V = {
  a: mk(0.95, 0.05, 1.5),
  e: mk(0.55, 0.55, 1.4),
  i: mk(0.4, 0.6, 1.3),
  o: mk(0.72, -0.65, 1.5),
  u: mk(0.38, -1, 1.4),
  ae: mk(0.62, 0.45, 1.5), // ai, ay, ei
  aw: mk(0.85, -0.35, 1.5), // au, aw
};
const C = {
  closed: mk(0, 0, 0.6), // b p m
  fv: mk(0.14, 0.3, 0.7, { fric: 0.7 }),
  s: mk(0.1, 0.55, 0.7, { fric: 1 }),
  sh: mk(0.2, -0.45, 0.8, { fric: 0.55 }),
  th: mk(0.2, 0.15, 0.7, { fric: 0.6, tongue: 1 }),
  tdnl: mk(0.28, 0.25, 0.6, { tongue: 1 }),
  r: mk(0.3, -0.35, 0.65),
  kgh: mk(0.34, 0, 0.55),
  w: mk(0.3, -0.9, 0.7),
  y: mk(0.3, 0.7, 0.6),
  digit: mk(0.6, 0, 1.2),
};
const DIGRAPH = {
  th: C.th, sh: C.sh, ch: C.sh, ph: C.fv, ng: C.kgh, wh: C.w,
  ee: V.i, ea: V.i, ie: V.i,
  oo: V.u, ou: V.u, ew: V.u, ue: V.u,
  oa: V.o, ow: V.o, oi: V.o,
  ai: V.ae, ay: V.ae, ei: V.ae, ey: V.ae,
  au: V.aw, aw: V.aw,
};
const SINGLE = {
  a: V.a, e: V.e, i: V.i, o: V.o, u: V.u,
  b: C.closed, p: C.closed, m: C.closed,
  f: C.fv, v: C.fv,
  s: C.s, z: C.s,
  j: C.sh,
  t: C.tdnl, d: C.tdnl, n: C.tdnl, l: C.tdnl,
  r: C.r,
  k: C.kgh, g: C.kgh, h: C.kgh, q: C.kgh, x: C.kgh, c: C.kgh,
  w: C.w,
};

export function wordVisemes(raw) {
  let s = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s) return [];
  if (s.length > 3 && /[^aeiouy]e$/.test(s)) s = s.slice(0, -1); // silent final e
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    const two = s.substr(i, 2);
    if (c >= "0" && c <= "9") { out.push(C.digit); i++; continue; }
    if (two === "qu") { out.push(C.kgh, C.w); i += 2; continue; }
    if (DIGRAPH[two]) { out.push(DIGRAPH[two]); i += 2; continue; }
    if (c === "y") { out.push(i === 0 ? C.y : V.i); i++; continue; }
    if (c === "c" && /[eiy]/.test(s[i + 1] || "")) { out.push(C.s); i++; continue; }
    if (SINGLE[c]) {
      // doubled consonants are one sound
      if (!/[aeiou]/.test(c) && s[i - 1] === c) { i++; continue; }
      out.push(SINGLE[c]);
    }
    i++;
  }
  return out;
}

const rest = (t) => ({ t, jaw: 0, shape: 0, fric: 0, tongue: 0 });

/** Words get start/end times (seconds); keys are the mouth keyframes. */
export function buildTimeline(text, scale = 1) {
  const words = parseText(text);
  const keys = [rest(0)];
  let t = 0.05 * scale;
  words.forEach((w, i) => {
    const vis = wordVisemes(w.text);
    const letters = (w.text.match(/[a-z0-9]/gi) || []).length;
    const dur = (letters ? Math.max(0.11, letters * 0.064) : 0.04) * scale;
    w.start = t;
    w.end = t + dur;
    const W = vis.reduce((a, v) => a + v.w, 0) || 1;
    let tt = t;
    for (const v of vis) {
      const d = (dur * v.w) / W;
      keys.push({ t: tt + d / 2, jaw: v.jaw, shape: v.shape, fric: v.fric, tongue: v.tongue });
      tt += d;
    }
    t += dur;
    const pz = w.pause * scale;
    if (pz > 0 && i < words.length - 1) {
      keys.push(rest(t + 0.04 * scale), rest(t + pz - 0.04 * scale));
      t += pz;
    } else {
      t += 0.018 * scale;
    }
  });
  keys.push(rest(t + 0.06));
  return { words, keys, total: t };
}

function sampleKeys(keys, x, out) {
  const n = keys.length;
  let lo = 0;
  let hi = n - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (keys[mid].t <= x) lo = mid;
    else hi = mid - 1;
  }
  const k0 = keys[lo];
  const k1 = keys[Math.min(lo + 1, n - 1)];
  const span = k1.t - k0.t;
  const u = span > 1e-6 ? smooth(clamp((x - k0.t) / span)) : 1;
  out.jaw = lerp(k0.jaw, k1.jaw, u);
  out.shape = lerp(k0.shape, k1.shape, u);
  out.fric = lerp(k0.fric, k1.fric, u);
  out.tongue = lerp(k0.tongue, k1.tongue, u);
}

function wordAt(words, tt) {
  if (!words.length || tt < words[0].start) return -1;
  let lo = 0;
  let hi = words.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (words[mid].start <= tt) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/* Maps audio time -> text time, anchoring text pauses (. , ;) to the real
   silent gaps found in the audio. Falls back to simple proportion. */
function buildMap(track, layout, duration) {
  const words = layout.words;
  const T0 = words.length ? words[0].start : 0;
  const T1 = words.length ? words[words.length - 1].end : 1;
  const a0 = track.ve > track.vs ? track.vs : 0;
  const a1 = track.ve > track.vs ? track.ve : duration || track.duration;
  const anchors = [{ a: a0, t: T0 }];

  const pauses = [];
  for (let i = 0; i < words.length - 1; i++) {
    if (words[i].pause > 0) pauses.push({ p: words[i].pause, t0: words[i].end, t1: words[i + 1].start, i });
  }
  const K = Math.min(track.gaps.length, pauses.length);
  if (K > 0) {
    const gs = track.gaps.slice().sort((x, y) => y.end - y.start - (x.end - x.start)).slice(0, K).sort((x, y) => x.start - y.start);
    const ps = pauses.slice().sort((x, y) => y.p - x.p || x.i - y.i).slice(0, K).sort((x, y) => x.i - y.i);
    for (let k = 0; k < K; k++) {
      const ft = (ps[k].t0 - T0) / Math.max(T1 - T0, 1e-6);
      const fa = (gs[k].start - a0) / Math.max(a1 - a0, 1e-6);
      if (Math.abs(ft - fa) > 0.22) continue; // does not fit: ignore that anchor
      anchors.push({ a: gs[k].start, t: ps[k].t0 }, { a: gs[k].end, t: ps[k].t1 });
    }
  }
  anchors.push({ a: a1, t: T1 });
  anchors.sort((x, y) => x.a - y.a);

  return (a) => {
    const first = anchors[0];
    const last = anchors[anchors.length - 1];
    if (a <= first.a) return first.t + (a - first.a);
    if (a >= last.a) return last.t + (a - last.a);
    for (let i = 0; i < anchors.length - 1; i++) {
      const p = anchors[i];
      const q = anchors[i + 1];
      if (a >= p.a && a <= q.a) {
        const span = q.a - p.a;
        return span > 1e-6 ? lerp(p.t, q.t, (a - p.a) / span) : q.t;
      }
    }
    return last.t;
  };
}

/* ------------------------------------------------------------------ */
/* 3. The driver: one object the face asks for a pose every frame      */
/* ------------------------------------------------------------------ */
export class LipDriver {
  constructor() {
    this.pose = { jaw: 0, shape: 0, fric: 0, tongue: 0, level: 0, word: -1, progress: 0, bars: new Float32Array(5) };
    this.onWord = null;
    this.reset();
  }

  reset() {
    this.mode = "none";
    this.audio = null;
    this.track = null;
    this.map = null;
    this.analyser = null;
    this.latency = 0;
    this.layout = null;
    this.tl = null;
    this.scale = 1;
    this.t0 = 0;
    this.lastB = null;
    this.peak = 0.08;
    this.td = null;
    this.fd = null;
    this._lastWord = -1;
    const P = this.pose;
    P.jaw = P.shape = P.fric = P.tongue = P.level = P.progress = 0;
    P.word = -1;
    P.bars.fill(0);
  }

  /** An MP3 started. `analyser` is optional (live fallback). */
  playAudio(audio, text, { analyser = null, latency = 0 } = {}) {
    this.reset();
    this.mode = "audio";
    this.audio = audio;
    this.analyser = analyser;
    this.latency = clamp(latency, 0, 0.25);
    this.layout = buildTimeline(text, 1);
    if (analyser) {
      this.td = new Uint8Array(analyser.fftSize);
      this.fd = new Uint8Array(analyser.frequencyBinCount);
    }
  }

  /** The offline analysis of that MP3 finished. */
  setTrack(audio, track) {
    if (this.audio !== audio || !track) return;
    this.track = track;
    this.map = buildMap(track, this.layout, Number.isFinite(audio.duration) ? audio.duration : track.duration);
  }

  /** Browser voice started speaking `text`. */
  playSpeech(text, rate = 1) {
    this.reset();
    this.mode = "tts";
    this.scale = 1 / clamp(rate, 0.5, 2);
    this.text = text;
    this.tl = buildTimeline(text, this.scale);
    this.t0 = performance.now();
  }

  /** The browser voice reached a word. Re-anchors the timeline to the real voice. */
  boundary(charIndex, now = performance.now()) {
    if (this.mode !== "tts" || !this.tl) return;
    const words = this.tl.words;
    let wi = 0;
    for (let i = 0; i < words.length; i++) if (words[i].c0 <= charIndex) wi = i;
    if (this.lastB && wi > this.lastB.wi) {
      const predicted = words[wi].start - words[this.lastB.wi].start;
      const actual = (now - this.lastB.at) / 1000;
      if (predicted > 0.05 && actual > 0.03) {
        // blend towards the observed speaking speed, then rebuild
        this.scale = clamp(this.scale * (0.6 + 0.4 * (actual / predicted)), 0.55, 2);
        this.tl = buildTimeline(this.text, this.scale);
      }
    }
    this.t0 = now - this.tl.words[wi].start * 1000;
    this.lastB = { wi, at: now };
  }

  update(now) {
    const P = this.pose;
    if (this.mode === "audio") this._audio();
    else if (this.mode === "tts") this._tts(now);
    else {
      P.jaw = P.shape = P.fric = P.tongue = 0;
    }
    P.level = clamp(P.jaw * 0.9 + P.fric * 0.15);
    if (P.word !== this._lastWord) {
      this._lastWord = P.word;
      if (this.onWord) this.onWord(P.word);
    }
    return P;
  }

  _audio() {
    const P = this.pose;
    const a = this.audio;
    const dur = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : 0;
    const t = a.currentTime - this.latency;
    P.progress = dur ? clamp(a.currentTime / dur) : 0;
    const L = this.layout;
    const T0 = L.words.length ? L.words[0].start : 0;
    const T1 = L.words.length ? L.words[L.words.length - 1].end : 1;

    if (this.track) {
      sampleTrack(this.track, clamp(t + LEAD, 0, this.track.duration), P);
      P.word = wordAt(L.words, this.map(t));
      return;
    }
    // no track yet: proportional word position
    const tt = dur ? T0 + (a.currentTime / dur) * (T1 - T0) : 0;
    P.word = wordAt(L.words, tt);

    if (this.analyser) {
      this._live();
    } else {
      sampleKeys(L.keys, tt, P);
      this._pseudoBars();
    }
  }

  _live() {
    const P = this.pose;
    const an = this.analyser;
    an.getByteTimeDomainData(this.td);
    let sum = 0;
    for (let i = 0; i < this.td.length; i++) {
      const v = (this.td[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.sqrt(sum / this.td.length);
    this.peak = Math.max(this.peak * 0.996, rms, 0.05);
    const norm = clamp((rms - 0.012) / (this.peak * 0.85));
    an.getByteFrequencyData(this.fd);
    const binHz = (an.context ? an.context.sampleRate : 44100) / an.fftSize;
    const avg = (f0, f1) => {
      let s = 0;
      let c = 0;
      for (let k = Math.round(f0 / binHz); k <= Math.round(f1 / binHz) && k < this.fd.length; k++) { s += this.fd[k]; c++; }
      return c ? s / c : 0;
    };
    const lo = avg(250, 900);
    const mi = avg(900, 2300) + avg(2300, 4500);
    const sb = avg(4500, 9500);
    const x = (mi * 0.5) / (lo + 1);
    const fr = smooth(clamp((sb / (lo + mi * 0.5 + sb + 1) - 0.2) / 0.4));
    P.jaw = Math.pow(norm, 0.75) * (1 - 0.65 * fr);
    P.shape = clamp((x - 0.7) / 0.5, -1, 1) * norm;
    P.fric = fr;
    P.tongue = 0;
    this._pseudoBars();
  }

  _tts(now) {
    const P = this.pose;
    let el = (now - this.t0) / 1000;
    // once real word events are arriving, never run ahead of the voice:
    // wait at the end of the current word until the next one is reported
    if (this.lastB) {
      const next = this.tl.words[this.lastB.wi + 1];
      if (next) el = Math.min(el, next.start - 0.001);
    }
    sampleKeys(this.tl.keys, el, P);
    P.word = wordAt(this.tl.words, el);
    P.progress = clamp(el / this.tl.total);
    this._pseudoBars();
  }

  _pseudoBars() {
    const P = this.pose;
    const b = P.bars;
    b[0] = P.jaw * 0.7;
    b[1] = P.jaw;
    b[2] = P.jaw * (0.6 + 0.4 * Math.max(0, P.shape));
    b[3] = P.jaw * 0.5 + P.fric * 0.6;
    b[4] = P.fric;
  }
}
