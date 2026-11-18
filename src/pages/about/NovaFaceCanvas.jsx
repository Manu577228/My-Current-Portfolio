import React, { useEffect, useRef } from "react";
import { voice } from "./voiceMotion";

const portrait = `${process.env.PUBLIC_URL || ""}/images/nova-face.png`;

// src/pages/about/NovaFaceCanvas.jsx
// Nova's face with a lip-sync rig that FINDS HER LIPS IN THE PICTURE.
//
// Needs only  public/images/nova-face.png.
//
// Why this version: hard-coded lip coordinates only work for one exact picture. Now, when the image
// loads, the rig scans the mouth area for the red lips and measures, per column, the top edge of
// the upper lip, the dark line between the lips, and the bottom edge of the lower lip. Everything
// (opening, teeth, which pixels move) is built from those measurements, so it fits the real lips
// even if you swap or resize the picture.
//
// While she speaks, a layer is painted over the lips:
//   dark mouth interior (hint of tongue) -> soft upper teeth -> shadow under the upper lip
//   -> her real upper lip, lifting a touch -> her real lower lip, dropping.
// The corners stay put and the middle moves most. It reads `voice` (see voiceMotion.js):
// open, wide, round, sib. Fully closed = the untouched original picture.
//
// Tuning: open the page with  ?mouth=debug  to see the detected lip lines (cyan = top edge,
// yellow = lip line, magenta = bottom edge) and to make her talk on a loop without audio.

const STEP = 2; // sample spacing in picture px
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const DEBUG = typeof window !== "undefined" && /[?&]mouth=debug/.test(window.location.search);

/* ---------- find the lips ---------- */

const smooth = (a, r) => {
  const out = a.slice();
  for (let i = 0; i < a.length; i++) {
    let s = 0;
    let n = 0;
    for (let k = -r; k <= r; k++) {
      const v = a[i + k];
      if (v !== undefined) {
        s += v;
        n++;
      }
    }
    out[i] = s / n;
  }
  return out;
};

const median = (a, r) =>
  a.map((_, i) => {
    const w = [];
    for (let k = -r; k <= r; k++) if (a[i + k] !== undefined) w.push(a[i + k]);
    w.sort((p, q) => p - q);
    return w[Math.floor(w.length / 2)];
  });

// fallback if the scan finds nothing: a typical smiling mouth at the centre of the picture
const fallbackGeometry = (W, H) => {
  const xl = W * 0.428;
  const xr = W * 0.61;
  const cy = H * 0.572;
  const n = Math.floor((xr - xl - 6) / STEP) + 1;
  const xs = [];
  const top = [];
  const seam = [];
  const bot = [];
  for (let i = 0; i < n; i++) {
    const x = xl + 3 + i * STEP;
    const u = (x - xl) / (xr - xl);
    const s = Math.pow(Math.sin(Math.PI * u), 0.8);
    xs.push(x);
    top.push(cy - 22 * s - 2);
    seam.push(cy + 2 - 4 * s);
    bot.push(cy + 22 * s + 4);
  }
  return { xl, xr, xs, top, seam, bot };
};

const detectLips = (img) => {
  const W = img.naturalWidth;
  const H = img.naturalHeight;
  try {
    const wx0 = Math.round(W * 0.38);
    const wx1 = Math.round(W * 0.64);
    const wy0 = Math.round(H * 0.53);
    const wy1 = Math.round(H * 0.66);
    const w = wx1 - wx0;
    const h = wy1 - wy0;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const cx = c.getContext("2d", { willReadFrequently: true });
    cx.drawImage(img, wx0, wy0, w, h, 0, 0, w, h);
    const d = cx.getImageData(0, 0, w, h).data;

    // lip red: strongly red, green and blue far below it (skin is much paler)
    const lip = (x, y) => {
      const i = (y * w + x) * 4;
      const r = d[i];
      return r > 80 && d[i + 1] < r * 0.46 && d[i + 2] < r * 0.52 && r - d[i + 1] > 55;
    };
    const lum = (x, y) => {
      const i = (y * w + x) * 4;
      return d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    };

    const colTop = new Array(w).fill(-1);
    const colBot = new Array(w).fill(-1);
    for (let x = 0; x < w; x++) {
      for (let y = 0; y < h - 2; y++) {
        if (lip(x, y) && lip(x, y + 1) && lip(x, y + 2)) {
          colTop[x] = y;
          break;
        }
      }
      for (let y = h - 1; y > 1; y--) {
        if (lip(x, y) && lip(x, y - 1) && lip(x, y - 2)) {
          colBot[x] = y;
          break;
        }
      }
    }
    const ok = (x) => colTop[x] >= 0 && colBot[x] - colTop[x] >= 3;
    let xl = -1;
    let xr = -1;
    for (let x = 0; x < w - 5; x++) {
      if ([0, 1, 2, 3, 4].every((k) => ok(x + k))) {
        xl = x;
        break;
      }
    }
    for (let x = w - 1; x > 5; x--) {
      if ([0, 1, 2, 3, 4].every((k) => ok(x - k))) {
        xr = x;
        break;
      }
    }
    if (xl < 0 || xr - xl < W * 0.1 || xr - xl > W * 0.3) return fallbackGeometry(W, H);

    const n = Math.floor((xr - xl - 6) / STEP) + 1;
    let top = [];
    let bot = [];
    const seam = [];
    const xs = [];
    for (let i = 0; i < n; i++) {
      const x = xl + 3 + i * STEP;
      xs.push(wx0 + x);
      top.push(colTop[x]);
      bot.push(colBot[x]);
    }
    top = smooth(median(top, 2), 2);
    bot = smooth(median(bot, 2), 2);

    for (let i = 0; i < n; i++) {
      const x = xl + 3 + i * STEP;
      const span = bot[i] - top[i];
      if (span < 9) {
        seam.push((top[i] + bot[i]) / 2);
        continue;
      }
      // the line between the lips is the darkest row in the middle of the lip
      let best = top[i] + span * 0.4;
      let bl = 1e9;
      const y0 = Math.round(top[i] + span * 0.2);
      const y1 = Math.round(top[i] + span * 0.72);
      for (let y = y0; y <= y1; y++) {
        const l = (lum(x - 1, y) + lum(x, y) + lum(x + 1, y)) / 3;
        if (l < bl) {
          bl = l;
          best = y;
        }
      }
      seam.push(best);
    }
    const seamS = smooth(smooth(median(seam, 3), 3), 3);

    // back to picture coordinates
    return {
      xl: wx0 + xl,
      xr: wx0 + xr,
      xs,
      top: top.map((v) => wy0 + v),
      seam: seamS.map((v) => wy0 + v),
      bot: bot.map((v) => wy0 + v),
    };
  } catch (e) {
    return fallbackGeometry(W, H);
  }
};

/* ---------- build the lip layers from the picture ---------- */

const buildRig = (img) => {
  const g = detectLips(img);
  const n = g.xs.length;
  const width = g.xr - g.xl;
  const maxOpen = width * 0.3;
  const x0 = Math.floor(g.xl - 6);
  const w = Math.ceil(width + 12);
  const y0 = Math.floor(Math.min(...g.top) - 14);
  const h = Math.ceil(Math.max(...g.bot) + maxOpen + 16 - y0);
  const rel = (a, off) => a.map((v) => v - off);
  const rig = {
    n,
    x0,
    y0,
    w,
    h,
    maxOpen,
    xl: g.xl,
    xr: g.xr,
    xs: rel(g.xs, x0),
    top: rel(g.top, y0),
    seam: rel(g.seam, y0),
    bot: rel(g.bot, y0),
    colU: g.xs.map((x) => {
      const u = clamp((x - g.xl) / width);
      return Math.pow(Math.sin(Math.PI * u), 0.8);
    }),
    teethU: g.xs.map((x) => {
      const u = clamp((x - g.xl) / width);
      return Math.pow(Math.sin(Math.PI * u), 0.5) * clamp((u - 0.1) / 0.18) * clamp((0.9 - u) / 0.18);
    }),
  };

  const base = document.createElement("canvas");
  base.width = w;
  base.height = h;
  base.getContext("2d").drawImage(img, x0, y0, w, h, 0, 0, w, h);

  // cut a layer out of `base` with a per-column soft mask
  const cut = (paintMask) => {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const c = cv.getContext("2d");
    c.drawImage(base, 0, 0);
    const mk = document.createElement("canvas");
    mk.width = w;
    mk.height = h;
    const m = mk.getContext("2d");
    for (let i = 0; i < n; i++) paintMask(m, rig.xs[i] - STEP / 2, i);
    c.globalCompositeOperation = "destination-in";
    c.drawImage(mk, 0, 0);
    return cv;
  };

  // lower lip: from the lip line to the bottom edge, fading into the chin over a few px
  rig.lower = cut((m, sx, i) => {
    const ya = rig.seam[i] - 0.5;
    const yb = rig.bot[i] + 7;
    const gr = m.createLinearGradient(0, ya, 0, yb);
    gr.addColorStop(0, "rgba(0,0,0,1)");
    gr.addColorStop(clamp((rig.bot[i] - 2 - ya) / (yb - ya)), "rgba(0,0,0,1)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    m.fillStyle = gr;
    m.fillRect(sx, ya, STEP, yb - ya);
  });

  // upper lip: from just above its top edge (soft) down to the lip line
  rig.upper = cut((m, sx, i) => {
    const ya = rig.top[i] - 4;
    const yb = rig.seam[i] + 0.5;
    const gr = m.createLinearGradient(0, ya, 0, yb);
    gr.addColorStop(0, "rgba(0,0,0,0)");
    gr.addColorStop(clamp(4 / (yb - ya)), "rgba(0,0,0,1)");
    gr.addColorStop(1, "rgba(0,0,0,1)");
    m.fillStyle = gr;
    m.fillRect(sx, ya, STEP, yb - ya);
  });

  rig.cv = document.createElement("canvas");
  rig.cv.width = w;
  rig.cv.height = h;
  return rig;
};

/* ---------- paint one frame of the mouth ---------- */

const drawMouth = (rig, s) => {
  const { n, w, h, xs, seam, top, colU, teethU } = rig;
  const ctx = rig.cv.getContext("2d");
  const dl = s.o * rig.maxOpen; // lower lip drop
  const du = Math.min(7, dl * 0.12); // upper lip lifts a little
  ctx.clearRect(0, 0, w, h);

  // ----- the opening, between the (lifted) upper lip line and the dropped lower lip -----
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const y = seam[i] - du * colU[i] - 0.6;
    i ? ctx.lineTo(xs[i], y) : ctx.moveTo(xs[i], y);
  }
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(xs[i], seam[i] + dl * colU[i] + 1.2);
  ctx.closePath();
  ctx.clip();

  let tMin = 1e9;
  let tMax = -1e9;
  for (let i = 0; i < n; i++) {
    tMin = Math.min(tMin, seam[i] - du * colU[i]);
    tMax = Math.max(tMax, seam[i] + dl * colU[i]);
  }
  const g = ctx.createLinearGradient(0, tMin, 0, tMax + 2);
  g.addColorStop(0, "#1c0309");
  g.addColorStop(0.55, "#3a0a16");
  g.addColorStop(1, "#6a1b2b"); // a hint of tongue near the lower lip
  ctx.fillStyle = g;
  ctx.fillRect(0, tMin - 2, w, tMax - tMin + 6);

  // upper teeth: also on "s", "sh" and "ee", even with a small opening
  const teethAmt = Math.max(clamp((dl - 4) / 14), s.s * 0.85, s.w * 0.45 * clamp(dl / 7));
  if (teethAmt > 0.02) {
    const tall = Math.min(Math.max(dl * 0.42, 3 + s.s * 2), rig.maxOpen * 0.28);
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const y = seam[i] - du * colU[i] + 0.4;
      i ? ctx.lineTo(xs[i], y) : ctx.moveTo(xs[i], y);
    }
    for (let i = n - 1; i >= 0; i--) {
      ctx.lineTo(xs[i], seam[i] - du * colU[i] + 0.4 + tall * teethU[i] * teethAmt);
    }
    ctx.closePath();
    const tg = ctx.createLinearGradient(0, tMin, 0, tMin + tall + 2);
    tg.addColorStop(0, "rgba(214,190,182,0.95)");
    tg.addColorStop(0.35, "rgba(255,246,238,0.98)");
    tg.addColorStop(1, "rgba(236,214,204,0.9)");
    ctx.fillStyle = tg;
    ctx.fill();
  }

  // shadow the upper lip casts into the mouth
  const sh = ctx.createLinearGradient(0, tMin, 0, tMin + 7);
  sh.addColorStop(0, "rgba(30,2,10,0.55)");
  sh.addColorStop(1, "rgba(30,2,10,0)");
  ctx.fillStyle = sh;
  ctx.fillRect(0, tMin - 1, w, 8);
  ctx.restore();

  // ----- her real upper lip (lifting) and lower lip (dropping), column by column -----
  for (let i = 0; i < n; i++) {
    const sx = xs[i] - STEP / 2;
    ctx.drawImage(rig.upper, sx, 0, STEP, h, sx, -du * colU[i], STEP, h);
  }
  for (let i = 0; i < n; i++) {
    const sx = xs[i] - STEP / 2;
    ctx.drawImage(rig.lower, sx, 0, STEP, h, sx, dl * colU[i], STEP, h);
  }

  // thin dark rim where the dropped lip meets the mouth, so its top edge reads as a lip edge
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const y = seam[i] + dl * colU[i] + 0.8;
    i ? ctx.lineTo(xs[i], y) : ctx.moveTo(xs[i], y);
  }
  ctx.strokeStyle = "rgba(78,8,26,0.4)";
  ctx.lineWidth = 1.2;
  ctx.lineJoin = "round";
  ctx.stroke();
};

/* ---------- the component ---------- */

export function NovaPortrait({ ampRef, zoom = 0.96 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    let rig = null;
    let frame = 0;
    let alive = true;
    let dirty = true;
    let wasOpen = false;
    let last = performance.now();
    const st = { o: 0, w: 0, r: 0, s: 0 };
    const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // smoothing independent of the frame rate: quick to open, a little slower to close
    const ease = (cur, tar, dt, up, down) => cur + (tar - cur) * (1 - Math.exp(-dt / (tar > cur ? up : down)));

    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const want = Math.max(160, Math.min(720, Math.round((canvas.clientWidth || 120) * dpr)));
      if (Math.abs(canvas.width - want) > 8) {
        canvas.width = want;
        canvas.height = want;
        dirty = true;
      }
    };

    const paint = () => {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      const size = Math.min(cw, ch) * zoom;
      const ox = (cw - size) / 2;
      const oy = (ch - size) / 2;
      ctx.drawImage(img, ox, oy, size, size);

      if (!rig) return;
      const S = size / img.naturalWidth;
      const dl = st.o * rig.maxOpen;

      if (dl >= 0.6) {
        drawMouth(rig, st);
        // lips purse for "oo", stretch for "ee": scale the layer sideways around the mouth centre
        const cx = (rig.xl + rig.xr) / 2;
        const sx = 1 + 0.035 * st.w - 0.05 * st.r;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(S, S);
        ctx.translate(cx, 0);
        ctx.scale(sx, 1);
        ctx.translate(-cx, 0);
        ctx.drawImage(rig.cv, rig.x0, rig.y0);
        ctx.restore();
      }

      if (DEBUG) {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(S, S);
        const line = (arr, col) => {
          ctx.beginPath();
          rig.xs.forEach((x, i) => {
            const X = x + rig.x0;
            const Y = arr[i] + rig.y0;
            i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
          });
          ctx.strokeStyle = col;
          ctx.lineWidth = 2 / S;
          ctx.stroke();
        };
        line(rig.top, "cyan");
        line(rig.seam, "yellow");
        line(rig.bot, "magenta");
        ctx.restore();
      }
    };

    const loop = (now) => {
      if (!alive) return;
      frame = requestAnimationFrame(loop);
      if (!img.complete || !img.naturalWidth) return;
      if (!rig) {
        rig = buildRig(img);
        dirty = true;
        // eslint-disable-next-line no-console
        if (DEBUG) console.log("[Nova mouth] detected lips", { x: [rig.xl, rig.xr], box: [rig.x0, rig.y0, rig.w, rig.h] });
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      let o;
      let wd;
      let rd;
      let sb;
      if (DEBUG) {
        // talk on a loop so the mouth can be checked without audio
        const t = now / 1000;
        o = clamp(0.5 + 0.5 * Math.sin(t * 5.2));
        wd = clamp(Math.sin(t * 1.7));
        rd = clamp(-Math.sin(t * 1.7));
        sb = 0;
      } else if (voice.live && !calm) {
        o = voice.open;
        wd = voice.wide;
        rd = voice.round;
        sb = voice.sib;
      } else {
        o = calm ? 0 : clamp((ampRef && ampRef.current) || 0);
        wd = rd = sb = 0;
      }
      st.o = ease(st.o, o, dt, 0.03, 0.07);
      st.w = ease(st.w, wd, dt, 0.06, 0.1);
      st.r = ease(st.r, rd, dt, 0.06, 0.1);
      st.s = ease(st.s, sb, dt, 0.05, 0.09);

      fit();
      const open = rig ? st.o * rig.maxOpen >= 0.6 : false;
      if (!dirty && !open && !wasOpen && !DEBUG) return; // closed and unchanged: nothing to repaint
      wasOpen = open;
      dirty = false;
      paint();
    };

    img.onload = () => {
      dirty = true;
    };
    img.src = portrait;
    frame = requestAnimationFrame(loop);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      img.onload = null;
    };
  }, [ampRef, zoom]);

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={400}
      aria-label="Nova portrait"
      role="img"
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
