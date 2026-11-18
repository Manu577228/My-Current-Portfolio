import React, { useEffect, useRef } from "react";
import "./NovaFaceImage.css";

/*
  ONE Nova face for the whole project: your exact illustration, with a lip-sync mouth that stays clean.

  Files (keep them together):   NovaFaceImage.jsx   NovaFaceImage.css
  Pictures:                     public/images/nova-face.webp   (your portrait, untouched)
                                public/images/nova-lip.png     (NEW: the lower lip, cut out of the portrait)

  Usage anywhere:
      const amp = useRef(0);               // 0..1 voice loudness, you write to it
      <div style={{ width: 120, height: 120, borderRadius: "50%" }}>
        <NovaPortrait ampRef={amp} zoom={1.55} />
      </div>

  Props
    ampRef   ref whose .current (0..1) opens her mouth. Leave out for a closed mouth.
    zoom     1 = whole picture fits the box height. 1.5+ crops in on her face (good for round avatars).
    focusY   which height of the picture stays centred when zoomed (0.47 = her face). Default 0.47.
    className / style   passed to the outer box.

  How the mouth works now
    The portrait itself is never moved or cut. A tiny canvas sits over the lips and, only while she
    speaks, draws: a dark mouth opening that follows the real lip line, a soft row of upper teeth,
    and her real lower lip (the cut-out) dropped column by column. The corners of the mouth stay put
    and the middle opens most, so the lips keep their shape and the chin is never dragged along.
    At 0 the canvas is hidden and you see your original picture exactly.
*/

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const FACE_SRC = `${process.env.PUBLIC_URL || ""}/images/nova-face.webp`;
export const LIP_SRC = `${process.env.PUBLIC_URL || ""}/images/nova-lip.png`;

// Lip geometry measured from public/images/nova-face.webp (1254 px square picture).
// Regenerate with build_lip.py if you ever change the picture.
const BOX = [528, 688, 250, 104];            // canvas box in picture px: x, y, w, h
const XL = 547, XR = 754, STEP = 2;   // lip corner to corner, sample spacing
// y of the lip line (where upper and lower lip meet), one value per STEP px, relative to BOX y
const SEAM = [39.42, 40.33, 40.92, 41.24, 41.31, 41.17, 40.85, 40.37, 39.76, 39.03, 38.22, 37.32, 36.37, 35.38, 34.36, 33.32, 32.28, 31.24, 30.21, 29.2, 28.22, 27.26, 26.35, 25.47, 24.63, 23.83, 23.08, 22.38, 21.72, 21.1, 20.54, 20.01, 19.53, 19.1, 18.7, 18.34, 18.02, 17.73, 17.48, 17.25, 17.05, 16.88, 16.73, 16.61, 16.5, 16.41, 16.34, 16.28, 16.24, 16.21, 16.19, 16.18, 16.18, 16.19, 16.21, 16.25, 16.29, 16.34, 16.41, 16.49, 16.58, 16.69, 16.82, 16.97, 17.13, 17.32, 17.54, 17.78, 18.05, 18.35, 18.68, 19.05, 19.45, 19.89, 20.38, 20.9, 21.47, 22.08, 22.73, 23.42, 24.16, 24.94, 25.76, 26.62, 27.52, 28.44, 29.39, 30.37, 31.36, 32.35, 33.35, 34.33, 35.29, 36.22, 37.11, 37.93, 38.66, 39.31, 39.83, 40.21, 40.43, 40.46, 40.27, 39.83];

const MAX_OPEN = 30; // lower-lip drop in picture px at full voice (middle of the mouth)

// how far each column opens: zero at the corners, full in the middle
const colOpen = (x) => {
  const u = clamp((x - XL) / (XR - XL));
  return Math.pow(Math.sin(Math.PI * u), 0.8);
};
// teeth only show in the middle part of the mouth
const colTeeth = (x) => {
  const u = clamp((x - XL) / (XR - XL));
  const k = clamp((u - 0.1) / 0.18) * clamp((0.9 - u) / 0.18);
  return Math.pow(Math.sin(Math.PI * u), 0.5) * k;
};

const drawMouth = (m, d) => {
  const cv = m.cv;
  const lip = m.sprite;
  if (!cv || !lip || !lip.complete || !lip.naturalWidth) return;
  const ctx = cv.getContext("2d");
  const W = BOX[2];
  const H = BOX[3];
  const X0 = BOX[0];
  ctx.clearRect(0, 0, W, H);

  const n = SEAM.length;
  const xs = (i) => XL + i * STEP - X0; // canvas x of sample i

  // ----- the opening, bounded by the lip line above and the dropped lip below -----
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = xs(i);
    const y = SEAM[i] - 0.6;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  for (let i = n - 1; i >= 0; i--) {
    ctx.lineTo(xs(i), SEAM[i] + d * colOpen(XL + i * STEP) + 1.2);
  }
  ctx.closePath();
  ctx.clip();

  let top = 1e9;
  let bot = -1e9;
  for (let i = 0; i < n; i++) {
    top = Math.min(top, SEAM[i]);
    bot = Math.max(bot, SEAM[i] + d * colOpen(XL + i * STEP));
  }
  const g = ctx.createLinearGradient(0, top, 0, bot + 2);
  g.addColorStop(0, "#1c0309");
  g.addColorStop(0.55, "#3a0a16");
  g.addColorStop(1, "#6a1b2b"); // hint of tongue near the lower lip
  ctx.fillStyle = g;
  ctx.fillRect(0, top - 2, W, bot - top + 6);

  // ----- upper teeth: small, soft, slightly shaded -----
  if (d > 6) {
    const t = clamp((d - 6) / 18);
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = xs(i);
      const y = SEAM[i] + 0.4;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    for (let i = n - 1; i >= 0; i--) {
      const h = Math.min(d * 0.42, 7.5) * colTeeth(XL + i * STEP) * t;
      ctx.lineTo(xs(i), SEAM[i] + 0.4 + h);
    }
    ctx.closePath();
    const tg = ctx.createLinearGradient(0, top, 0, top + 9);
    tg.addColorStop(0, "rgba(214,190,182,0.95)");
    tg.addColorStop(0.35, "rgba(255,246,238,0.98)");
    tg.addColorStop(1, "rgba(236,214,204,0.9)");
    ctx.fillStyle = tg;
    ctx.fill();
  }

  // shadow the upper lip casts into the mouth
  const sh = ctx.createLinearGradient(0, top, 0, top + 7);
  sh.addColorStop(0, "rgba(30,2,10,0.55)");
  sh.addColorStop(1, "rgba(30,2,10,0)");
  ctx.fillStyle = sh;
  ctx.fillRect(0, top - 1, W, 8);
  ctx.restore();

  // ----- her real lower lip, dropped column by column -----
  for (let i = 0; i < n; i++) {
    const sx = XL + i * STEP - X0;
    const dy = d * colOpen(XL + i * STEP);
    ctx.drawImage(lip, sx, 0, STEP, H, sx, dy, STEP, H);
  }

  // thin dark rim where the dropped lip meets the mouth, so its top edge reads as a lip edge
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const y = SEAM[i] + d * colOpen(XL + i * STEP) + 0.8;
    i ? ctx.lineTo(xs(i), y) : ctx.moveTo(xs(i), y);
  }
  ctx.strokeStyle = "rgba(78,8,26,0.4)";
  ctx.lineWidth = 1.3;
  ctx.lineJoin = "round";
  ctx.stroke();
};

export const setMouth = (m, amp) => {
  // dead zone so room noise never wobbles the lips, then a quick open and a slightly slower close
  const target = clamp(Math.max(0, amp - 0.04) * 1.8);
  m.cur += (target - m.cur) * (target > m.cur ? 0.4 : 0.22);
  const d = m.cur * MAX_OPEN;

  if (!m.sprite && typeof Image !== "undefined") {
    m.sprite = new Image();
    m.sprite.src = LIP_SRC;
  }
  if (!m.cv) return;
  if (d < 0.7) {
    if (m.shown) {
      m.cv.style.visibility = "hidden"; // fully closed: show the untouched original picture
      m.shown = false;
    }
    return;
  }
  if (!m.shown) {
    m.cv.style.visibility = "visible";
    m.shown = true;
  }
  drawMouth(m, d);
};

export const useMouth = () => useRef({ cur: 0, cv: null, sprite: null, shown: false });

export const FaceLayers = ({ src = FACE_SRC, mouth, alt = "" }) => (
  <>
    <img className="nf-img" src={src} alt={alt} draggable="false" />
    <canvas
      className="nf-mouth"
      width={BOX[2]}
      height={BOX[3]}
      aria-hidden="true"
      style={{
        left: `${(BOX[0] / 1254) * 100}%`,
        top: `${(BOX[1] / 1254) * 100}%`,
        width: `${(BOX[2] / 1254) * 100}%`,
        height: `${(BOX[3] / 1254) * 100}%`,
      }}
      ref={(el) => {
        mouth.current.cv = el;
      }}
    />
  </>
);

/* ---------- the reusable face ---------- */
export const NovaPortrait = ({ ampRef, zoom = 1, focusY = 0.47, className = "", style, label = "Nova" }) => {
  const mouth = useMouth();

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      setMouth(mouth.current, reduce ? 0 : ampRef && ampRef.current ? ampRef.current : 0);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ampRef, mouth]);

  const inner =
    zoom === 1
      ? undefined
      : { height: `${zoom * 100}%`, top: `${(50 - focusY * zoom * 100).toFixed(2)}%` };

  return (
    <div className={`nf ${className}`} style={style} role="img" aria-label={label}>
      <div className="nf-inner" style={inner}>
        <FaceLayers mouth={mouth} />
      </div>
    </div>
  );
};

export default NovaPortrait;
