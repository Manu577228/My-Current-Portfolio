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

import { useEffect, useRef, useState } from "react";
import "./EnterGate.css";

const { sin, cos, PI, sqrt, min, max, hypot, random: rnd } = Math;
const clamp = (v, a, b) => max(a, min(b, v));

const GLOBE = 900;
const DUST = 320;
const D = 3.4;
const NEAR = 0.2;
const RANGE = 40;
const OUT_MS = 1600;

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="26"
    height="26"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h13" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default function EnterGate({ onEnter, onDone }) {
  const cvRef = useRef(null);
  const doneTimer = useRef(null);
  const st = useRef({
    hover: 0,
    hoverT: 0,
    press: 0,
    pressT: 0,
    mx: 0,
    my: 0,
    px: null,
    py: null,
    t0: 0,
    reduce: false,
  }).current;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const canvas = cvRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    st.reduce = reduce;
    let W = 0,
      H = 0,
      dpr = 1,
      f = 1,
      raf;

    const gx = new Float32Array(GLOBE),
      gy = new Float32Array(GLOBE),
      gz = new Float32Array(GLOBE);
    const gpx = new Float32Array(GLOBE),
      gpy = new Float32Array(GLOBE);
    const gs = new Float32Array(GLOBE);
    const golden = PI * (3 - sqrt(5));
    for (let i = 0; i < GLOBE; i++) {
      const y = 1 - (2 * (i + 0.5)) / GLOBE;
      const r = sqrt(1 - y * y);
      const th = i * golden;
      gx[i] = cos(th) * r;
      gy[i] = y;
      gz[i] = sin(th) * r;
      gs[i] = 0.7 + rnd() * 0.9;
      gpx[i] = NaN;
    }
    const dx0 = new Float32Array(DUST),
      dy0 = new Float32Array(DUST),
      dz0 = new Float32Array(DUST);
    const dpx = new Float32Array(DUST),
      dpy = new Float32Array(DUST);
    for (let i = 0; i < DUST; i++) {
      dx0[i] = (rnd() - 0.5) * 16;
      dy0[i] = (rnd() - 0.5) * 12;
      dz0[i] = 1 + rnd() * (RANGE - 1);
      dpx[i] = NaN;
    }

    const resize = () => {
      dpr = min(2, window.devicePixelRatio || 1);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      f = min(W, H) * 0.95;
    };
    resize();
    window.addEventListener("resize", resize);
    const onMove = (e) => {
      st.px = e.clientX;
      st.py = e.clientY;
    };
    window.addEventListener("pointermove", onMove);

    let last = performance.now();
    let zoff = 0;

    const wrapZ = (z) => NEAR + ((((z - NEAR) % RANGE) + RANGE) % RANGE);

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const cx = W / 2,
        cy = H / 2;
      const px = st.px ?? cx,
        py = st.py ?? cy;

      st.mx += ((px - cx) / W - st.mx) * 0.05;
      st.my += ((py - cy) / H - st.my) * 0.05;
      st.hover += (st.hoverT - st.hover) * 0.08;
      st.press += (st.pressT - st.press) * 0.12;

      const tt = st.t0 && !reduce ? (now - st.t0) / 1000 : 0;
      const warping = tt > 0;
      if (warping) zoff += (2 + 78 * tt * tt) * dt;
      const spread = warping ? clamp(tt / 0.55, 0, 1) : 0;
      const streak = warping;

      const sc =
        1 +
        0.05 * st.hover -
        0.1 * st.press +
        (reduce ? 0 : 0.012 * sin(t * 1.3));
      const yaw = reduce ? 0.6 : t * 0.16 * (1 + st.hover * 1.4) + st.mx * 1.3;
      const pitch = 0.32 + st.my * 0.7;
      const cy_ = cos(yaw),
        sy_ = sin(yaw),
        cp = cos(pitch),
        sp = sin(pitch);
      const repel = 120 * (1 - spread);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      ctx.lineCap = "round";
      for (let i = 0; i < DUST; i++) {
        const z = wrapZ(dz0[i] - (reduce ? 0 : t * 0.35) - zoff);
        const X = cx + (dx0[i] * f) / z;
        const Y = cy + (dy0[i] * f) / z;
        const near = clamp(1.6 / z, 0, 1);
        if (
          streak &&
          !isNaN(dpx[i]) &&
          hypot(X - dpx[i], Y - dpy[i]) < max(W, H) * 0.7
        ) {
          ctx.strokeStyle = `rgba(175, 240, 230, ${(0.15 + near * 0.7).toFixed(2)})`;
          ctx.lineWidth = 0.6 + near * 2.2;
          ctx.beginPath();
          ctx.moveTo(dpx[i], dpy[i]);
          ctx.lineTo(X, Y);
          ctx.stroke();
        } else if (!streak) {
          ctx.fillStyle = `rgba(91, 206, 187, ${(0.1 + near * 0.5).toFixed(2)})`;
          ctx.fillRect(X, Y, 1 + near * 1.2, 1 + near * 1.2);
        }
        dpx[i] = X;
        dpy[i] = Y;
      }

      for (let i = 0; i < GLOBE; i++) {
        const x1 = gx[i] * cy_ + gz[i] * sy_;
        const z1 = -gx[i] * sy_ + gz[i] * cy_;
        const y2 = gy[i] * cp - z1 * sp;
        const z2 = gy[i] * sp + z1 * cp;
        const k = sc * (1 + spread * 3.2);
        const zc = wrapZ(D + z2 * sc - zoff);
        let X = cx + (x1 * k * f) / zc;
        let Y = cy + (y2 * k * f) / zc;
        const front = (z2 + 1) / 2;
        let a, size;

        if (!streak) {
          const ddx = X - px,
            ddy = Y - py;
          const dd = hypot(ddx, ddy);
          if (dd < repel && dd > 0.01) {
            const push = (1 - dd / repel) ** 2 * 46;
            X += (ddx / dd) * push;
            Y += (ddy / dd) * push;
          }

          const wave = reduce ? 0 : max(0, sin(y2 * 3.2 - t * 1.7)) ** 8;
          a = clamp(0.16 + 0.62 * front + wave * 0.5 + st.hover * 0.1, 0, 1);
          size = gs[i] * (0.55 + front * 0.9) * (1 + wave * 0.8);
          ctx.fillStyle =
            wave > 0.35
              ? `rgba(190, 240, 230, ${a.toFixed(2)})`
              : `rgba(91, 206, 187, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(X, Y, size, 0, PI * 2);
          ctx.fill();
        } else if (
          !isNaN(gpx[i]) &&
          hypot(X - gpx[i], Y - gpy[i]) < max(W, H) * 0.7
        ) {
          const near = clamp(1.4 / zc, 0, 1);
          ctx.strokeStyle = `rgba(${(175 + 55 * spread) | 0}, 240, 232, ${(0.25 + near * 0.7).toFixed(2)})`;
          ctx.lineWidth = 0.7 + near * 2.4;
          ctx.beginPath();
          ctx.moveTo(gpx[i], gpy[i]);
          ctx.lineTo(X, Y);
          ctx.stroke();
        }
        gpx[i] = X;
        gpy[i] = Y;
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      clearTimeout(doneTimer.current);
    };
  }, [st]);

  const enter = () => {
    if (st.t0) return;
    st.t0 = performance.now();
    st.pressT = 0;
    setOpen(true);
    onEnter?.();
    doneTimer.current = setTimeout(
      () => onDone?.(),
      (st.reduce ? 500 : OUT_MS) + 60,
    );
  };

  return (
    <div className={`eg ${open ? "is-open" : ""}`}>
      <div className="eg-layer">
        <canvas ref={cvRef} className="eg-canvas" aria-hidden="true" />
        <div className="eg-center">
          <button
            type="button"
            className="eg-btn"
            onClick={enter}
            onPointerEnter={() => {
              st.hoverT = 1;
            }}
            onPointerLeave={() => {
              st.hoverT = 0;
              st.pressT = 0;
            }}
            onPointerDown={() => {
              st.pressT = 1;
            }}
            onPointerUp={() => {
              st.pressT = 0;
            }}
            onFocus={() => {
              st.hoverT = 1;
            }}
            onBlur={() => {
              st.hoverT = 0;
            }}
            autoFocus
          >
            <span className="eg-icon">
              <ArrowIcon />
            </span>
            <span className="eg-label">Enter Portfolio</span>
          </button>
        </div>
        <p className="eg-hint">Sound on for the full experience</p>
      </div>
      <div className="eg-flash" aria-hidden="true" />
    </div>
  );
}
