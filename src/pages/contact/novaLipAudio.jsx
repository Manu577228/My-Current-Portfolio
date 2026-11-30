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

const nodes = new WeakMap();
let sharedCtx = null;

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const NB = 5;

export const makeMouthState = () => ({
  open: 0,
  wide: 0,
  round: 0,
  sib: 0,
  bands: new Array(NB).fill(0),
});
export const CLOSED_MOUTH = Object.freeze(makeMouthState());

function getCtx() {
  if (sharedCtx && sharedCtx.state !== "closed") return sharedCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    sharedCtx = new AC({ latencyHint: "interactive" });
  } catch (_) {
    try {
      sharedCtx = new AC();
    } catch (__) {
      sharedCtx = null;
    }
  }
  return sharedCtx;
}

function makeSynthetic(audio) {
  const out = makeMouthState();
  const shape = () => {
    if (audio.paused || audio.ended || audio.muted) return CLOSED_MOUTH;
    const t = audio.currentTime;
    const syl = Math.pow(Math.abs(Math.sin(t * Math.PI * 3.2)), 0.8);
    const phrase = 0.55 + 0.45 * Math.sin(t * Math.PI * 2 * 1.3 + 1);
    out.open = clamp(syl * phrase * 0.7);
    out.wide = clamp(0.5 + 0.5 * Math.sin(t * 5.3)) * 0.5 * out.open;
    out.round = clamp(0.5 + 0.5 * Math.sin(t * 3.1 + 2)) * 0.5 * out.open;
    out.sib = 0;
    for (let i = 0; i < NB; i++)
      out.bands[i] = clamp(out.open * (0.6 + 0.4 * Math.sin(t * 9 + i * 1.3)));
    return out;
  };
  return {
    synthetic: true,
    resume: () => Promise.resolve(),
    dispose: () => {},
    shape,
    level: () => shape().open,
  };
}

export function attachNovaLipAudio(audio) {
  if (nodes.has(audio)) return nodes.get(audio);
  let obj;
  try {
    const ctx = getCtx();
    if (!ctx) throw new Error("no AudioContext");

    const source = ctx.createMediaElementSource(audio);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.3;
    analyser.minDecibels = -100;
    analyser.maxDecibels = -20;
    source.connect(analyser);
    analyser.connect(ctx.destination);

    const hasFloat = typeof analyser.getFloatTimeDomainData === "function";
    const td = new Float32Array(analyser.fftSize);
    const tb = hasFloat ? null : new Uint8Array(analyser.fftSize);
    const fd = new Float32Array(analyser.frequencyBinCount);
    const hz = ctx.sampleRate / analyser.fftSize;
    const bin = (f) => clamp(Math.round(f / hz), 1, fd.length - 1);
    const range = (a, b) => [bin(a), Math.max(bin(a) + 1, bin(b))];

    const R = {
      low: range(80, 400),
      f1: range(400, 1000),
      f2a: range(1000, 1800),
      f2b: range(1800, 3200),
      sib: range(4500, 9000),
    };
    const DB = [
      range(80, 250),
      range(250, 600),
      range(600, 1500),
      range(1500, 3500),
      range(3500, 8000),
    ];

    const power = (r) => {
      let s = 0;
      for (let i = r[0]; i < r[1]; i++) s += Math.pow(10, fd[i] / 10);
      return s;
    };
    const level01 = (r) => {
      let s = 0;
      for (let i = r[0]; i < r[1]; i++) s += Math.max(fd[i], -100);
      return clamp((s / (r[1] - r[0]) + 90) / 55);
    };

    const hist = [];
    let peak = 0.12;
    let lastT = 0;
    let lastPush = -1e9;

    const measure = (nowMs) => {
      analyser.getFloatFrequencyData(fd);
      let sum = 0;
      if (hasFloat) {
        analyser.getFloatTimeDomainData(td);
        for (let i = 0; i < td.length; i++) sum += td[i] * td[i];
      } else {
        analyser.getByteTimeDomainData(tb);
        for (let i = 0; i < tb.length; i++) {
          const v = (tb[i] - 128) / 128;
          sum += v * v;
        }
      }
      const rms = Math.sqrt(sum / analyser.fftSize);
      const dt = clamp((nowMs - lastT) / 1000, 0.001, 0.1);
      lastT = nowMs;
      peak = Math.max(0.05, rms, peak * Math.exp(-dt / 4));

      const gate = clamp((rms - 0.007) / 0.018); // quiet gaps between words close the mouth
      const n = Math.pow(clamp(rms / (peak * 0.9)), 0.95) * gate; // more contrast between syllables and gaps

      const pL = power(R.low);
      const p1 = power(R.f1);
      const p2a = power(R.f2a);
      const p2b = power(R.f2b);
      const pS = power(R.sib);
      const voiced = pL + p1 + p2a + p2b + 1e-18;
      const all = voiced + pS;

      const f1r = p1 / voiced;
      const lowDom = (pL + p1) / voiced;
      const hiRatio = p2b / (p1 + p2a + 1e-18);
      const sibR = pS / (all + 1e-18);

      const sib = clamp((sibR - 0.3) * 2.6) * gate;
      let open = n * (0.5 + 0.5 * clamp(f1r * 2.4));
      const wide = clamp((hiRatio - 0.1) * 2.4) * clamp(n * 1.5) * (1 - sib);
      const round =
        clamp((lowDom - 0.8) * 5) * clamp(n * 1.5) * (1 - wide) * (1 - sib);
      open *= 1 - 0.55 * sib;

      const bands = DB.map((r) => Math.pow(level01(r), 1.4) * gate);
      return { open: clamp(open), wide, round, sib, bands };
    };

    const delayMs = () =>
      clamp((ctx.outputLatency || 0) + (ctx.baseLatency || 0), 0, 0.25) * 1000;

    const shape = (nowMs = performance.now()) => {
      if (audio.paused || audio.ended || audio.muted) {
        hist.length = 0;
        return CLOSED_MOUTH;
      }
      if (nowMs - lastPush >= 8) {
        hist.push({ t: nowMs, f: measure(nowMs) });
        lastPush = nowMs;
        while (hist.length && hist[0].t < nowMs - 600) hist.shift();
      }
      const want = nowMs - delayMs();
      for (let i = hist.length - 1; i >= 0; i--) {
        if (hist[i].t <= want) return hist[i].f;
      }
      return CLOSED_MOUTH;
    };

    obj = {
      synthetic: false,
      resume: () =>
        ctx.state === "suspended"
          ? ctx.resume().catch(() => {})
          : Promise.resolve(),
      shape,
      level: () => shape(performance.now()).open,
      dispose: () => {
        try {
          source.disconnect();
        } catch (_) {}
        try {
          analyser.disconnect();
        } catch (_) {}
        nodes.delete(audio);
      },
    };
  } catch (_) {
    obj = makeSynthetic(audio);
  }
  nodes.set(audio, obj);
  return obj;
}

export function smoothNovaLip(current, target, dt) {
  const tau = target > current ? 0.055 : 0.14; // gentle open, softer close
  return (
    current + (target - current) * (1 - Math.exp(-Math.min(dt, 0.1) / tau))
  );
}

export function smoothNovaMouth(cur, tgt, dt) {
  const d = Math.min(dt, 0.1);
  cur.open = smoothNovaLip(cur.open, tgt.open, d);
  const k = 1 - Math.exp(-d / 0.13);
  const ks = 1 - Math.exp(-d / 0.1);
  cur.wide += (tgt.wide - cur.wide) * k;
  cur.round += (tgt.round - cur.round) * k;
  cur.sib += (tgt.sib - cur.sib) * ks;
  for (let i = 0; i < NB; i++) {
    const t = tgt.bands[i];
    const tau = t > cur.bands[i] ? 0.03 : 0.09;
    cur.bands[i] += (t - cur.bands[i]) * (1 - Math.exp(-d / tau));
  }
  if (cur.open < 0.01 && tgt.open < 0.01) cur.open = 0;
  return cur;
}
