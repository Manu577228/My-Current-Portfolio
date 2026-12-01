/*
 *  ╔══════════════════════════════════════════════════════════════════╗
 *  ║                                                                  ║
 *  ║   ███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗                         ║
 *  ║   ████╗ ████║██╔══██╗████╗  ██║██║   ██║                         ║
 *  ║   ██╔████╔██║███████║██╔██╗ ██║██║   ██║                         ║
 *  ║   ██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║                         ║
 *  ║   ██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝                         ║
 *  ║   ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝                          ║
 *  ║                                                                  ║
 *  ║                    PERSONAL PORTFOLIO                            ║
 *  ║                    Designed & Developed                          ║
 *  ║                                                                  ║
 *  ╠══════════════════════════════════════════════════════════════════╣
 *  ║                                                                  ║
 *  ║  AUTHOR    : Manu Bharadwaj                                      ║
 *  ║  GITHUB    : https://github.com/Manu577228                       ║
 *  ║  YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj        ║
 *  ║  PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/        ║
 *  ║                                                                  ║
 *  ║  © 2026 Manu Bharadwaj. All rights reserved.                     ║
 *  ║                                                                  ║
 *  ╚══════════════════════════════════════════════════════════════════╝
 */

const cache = new Map();

const envelope = (buf, win = 0.01) => {
  const ch = buf.getChannelData(0);
  const n = Math.floor(buf.sampleRate * win);
  const out = new Float32Array(Math.floor(ch.length / n));
  for (let i = 0; i < out.length; i++) {
    let s = 0;
    const o = i * n;
    for (let j = 0; j < n; j++) s += ch[o + j] * ch[o + j];
    out[i] = Math.sqrt(s / n);
  }
  return { env: out, win };
};

export const findSpeech = (env, win, minGap = 0.11) => {
  const sorted = Float32Array.from(env).sort();
  const peak = sorted[Math.floor(sorted.length * 0.95)] || 0;
  const thr = Math.max(0.004, peak * 0.07);
  const on = (i) => env[i] >= thr;

  let a = 0;
  while (a < env.length - 3 && !(on(a) && on(a + 1) && on(a + 2))) a++;
  let b = env.length - 1;
  while (b > a + 3 && !(on(b) && on(b - 1) && on(b - 2))) b--;

  const gaps = [];
  let i = a;
  while (i <= b) {
    if (on(i)) {
      i++;
      continue;
    }
    let j = i;
    while (j <= b && !on(j)) j++;
    if ((j - i) * win >= minGap) gaps.push({ a: i * win, b: j * win });
    i = j;
  }
  return { start: a * win, end: (b + 1) * win, gaps };
};

export const analyzeAudio = (url) => {
  if (cache.has(url)) return cache.get(url);
  const job = (async () => {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Ctx) return null;
    const res = await fetch(url);
    if (!res.ok) return null;
    const raw = await res.arrayBuffer();
    const ctx = new Ctx(1, 1, 44100);
    const buf = await new Promise((ok, no) => {
      const p = ctx.decodeAudioData(raw, ok, no);
      if (p && p.catch) p.catch(no);
    });
    const { env, win } = envelope(buf);
    return { dur: buf.duration, ...findSpeech(env, win) };
  })().catch(() => null);
  cache.set(url, job);
  return job;
};

const sylWord = (w) => {
  if (/^\d+$/.test(w)) return 2 * Math.ceil(w.length / 2);
  if (/^[A-Z]{2,5}$/.test(w)) return w.length;
  const s = w
    .toLowerCase()
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "")
    .replace(/^y/, "");
  return Math.max(1, (s.match(/[aeiouy]{1,2}/g) || []).length);
};

const buildWeights = (text) => {
  const units = [];
  const re = /[A-Za-z0-9'’]+|[+#]|\.(?=[A-Za-z])/g;
  let m;
  while ((m = re.exec(text))) {
    const t = m[0];
    const syl = /^[+#.]/.test(t) ? 1 : sylWord(t);
    units.push([m.index, t.length, syl]);
  }
  const puncts = [];
  const pr = /[,;:.!?]+(?=\s|$)/g;
  const last = text.trim().length;
  while ((m = pr.exec(text))) {
    if (m.index + m[0].length < last) {
      puncts.push({ pos: m.index, end: m.index + m[0].length });
    }
  }
  return { units, puncts };
};

const PUNCT_W = 0.9;

export const buildTimeAt = (text, an) => {
  const { units, puncts } = buildWeights(text);
  const wAt = (off) => {
    let w = 0;
    for (const [o, len, syl] of units) {
      if (o + len <= off) w += syl;
      else if (o < off) w += (syl * (off - o)) / len;
      else break;
    }
    for (const p of puncts) if (p.pos < off) w += PUNCT_W;
    return w;
  };

  const totalW = Math.max(1, wAt(text.length));
  const D = Math.max(0.5, an.end - an.start);
  const starts = [{ off: 0, t: an.start }];
  const stops = [];

  const m = puncts.length;
  const k = an.gaps.length;
  const rel = puncts.map((p) => (wAt(p.pos) / totalW) * D);
  const gt = an.gaps.map((g) => (g.a + g.b) / 2 - an.start);
  let pairs = [];
  if (m && k && m === k) {
    pairs = puncts.map((_, i) => [i, i]);
  } else if (m && k) {
    const SKIP_P = 1.5;
    const SKIP_G = 0.3;
    const dp = Array.from({ length: m + 1 }, () => new Float64Array(k + 1));
    const from = Array.from({ length: m + 1 }, () => new Int8Array(k + 1));
    for (let i = 1; i <= m; i++) {
      dp[i][0] = i * SKIP_P;
      from[i][0] = 1;
    }
    for (let j = 1; j <= k; j++) {
      dp[0][j] = j * SKIP_G;
      from[0][j] = 2;
    }
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= k; j++) {
        const pair = dp[i - 1][j - 1] + Math.abs(rel[i - 1] - gt[j - 1]);
        const sp = dp[i - 1][j] + SKIP_P;
        const sg = dp[i][j - 1] + SKIP_G;
        const best = Math.min(pair, sp, sg);
        dp[i][j] = best;
        from[i][j] = best === pair ? 0 : best === sp ? 1 : 2;
      }
    }
    for (let i = m, j = k; i > 0 || j > 0;) {
      const f = from[i][j];
      if (i > 0 && j > 0 && f === 0) {
        pairs.push([i - 1, j - 1]);
        i--;
        j--;
      } else if (i > 0 && (j === 0 || f === 1)) i--;
      else j--;
    }
    pairs.reverse();
  }

  pairs.forEach(([pi, gj]) => {
    const p = puncts[pi];
    const gap = an.gaps[gj];
    stops.push({ off: p.pos, t: gap.a });
    starts.push({ off: p.end, t: gap.b });
  });
  stops.push({ off: text.length, t: an.end });

  const segs = starts.map((a, k) => ({
    o0: a.off,
    t0: a.t,
    w0: wAt(a.off),
    o1: stops[k].off,
    t1: stops[k].t,
    w1: wAt(stops[k].off),
  }));

  return (off) => {
    if (off <= segs[0].o0) return segs[0].t0;
    for (let k = 0; k < segs.length; k++) {
      const s = segs[k];
      if (off <= s.o1) {
        const span = s.w1 - s.w0;
        const f = span > 0 ? (wAt(off) - s.w0) / span : 0;
        return s.t0 + Math.min(1, Math.max(0, f)) * (s.t1 - s.t0);
      }
      const nx = segs[k + 1];
      if (nx && off < nx.o0) return (s.t1 + nx.t0) / 2;
    }
    return segs[segs.length - 1].t1;
  };
};

export const partOffsets = (text, parts, from = 0) => {
  const out = [];
  let at = from;
  parts.forEach((p) => {
    const i = text.indexOf(p, at);
    const pos = i < 0 ? at : i;
    out.push(pos);
    at = pos + p.length;
  });
  return out;
};
