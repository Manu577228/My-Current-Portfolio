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

import { useEffect, useRef } from "react";

const { sin, cos, PI, exp, floor, random: rnd } = Math;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease3 = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const BPM = 118;
const MAX_PARTICLES =
  typeof window !== "undefined" && window.innerWidth <= 640 ? 4500 : 7500;

const SHADES = [1, 1, 0.94, 0.82, 0.66, 0.5];
const makePalette = (rgb) => SHADES.map((a) => `rgba(${rgb}, ${a})`);

const NameParticles = ({ pRef, name = "Manu Bharadwaj" }) => {
  const cv = useRef(null);

  useEffect(() => {
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let parts = [];
    let palette = makePalette("234, 250, 246");
    let last = -1;
    let W = 0,
      H = 0,
      dpr = 1,
      raf;
    let minX = 0,
      span = 1;
    let alive = true;

    const build = () => {
      last = -1;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;

      const phone = W <= 640;
      let fs = Math.min(0.17 * H, 0.15 * W);
      const lines = name.split(" ");
      const cy = (H - H * (phone ? 0.1 : 0.14)) / 2;

      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const g = off.getContext("2d", { willReadFrequently: true });
      g.fillStyle = "#000";
      g.font = `800 ${fs}px Syne, system-ui, -apple-system, "Segoe UI", sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";

      // Fit the widest line before sampling pixels, leaving room for particle motion.
      const maxWidth = Math.max(1, W - 2 * Math.max(12, W * 0.04));
      const widest = Math.max(1, ...lines.map((t) => {
        const m = g.measureText(t);
        return Math.max(m.width, 2 * (m.actualBoundingBoxLeft || 0), 2 * (m.actualBoundingBoxRight || 0));
      }));
      fs *= Math.min(1, maxWidth / widest);
      g.font = `800 ${fs}px Syne, system-ui, -apple-system, "Segoe UI", sans-serif`;
      const lh = fs * 0.98;

      lines.forEach((t, i) =>
        g.fillText(t, W / 2, cy + (i - (lines.length - 1) / 2) * lh),
      );
      const d = g.getImageData(0, 0, W, H).data;

      let step = Math.max(2, Math.round(fs / 42));
      let raw = [];
      for (let tries = 0; tries < 4; tries++) {
        raw = [];
        for (let y = 0; y < H; y += step) {
          for (let x = 0; x < W; x += step) {
            if (d[(y * W + x) * 4 + 3] > 110) raw.push([x, y]);
          }
        }
        if (raw.length <= MAX_PARTICLES) break;
        step += 1;
      }
      minX = W;
      let maxX = 0;
      raw.forEach(([x]) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      });
      span = Math.max(1, maxX - minX);
      parts = raw.map(([tx, ty]) => {
        const a = rnd() * PI * 2;
        const rad = (0.35 + rnd() * 0.65) * Math.max(W, H) * 0.65;
        return {
          tx,
          ty,
          sx: W / 2 + cos(a) * rad,
          sy: H * 0.5 + sin(a) * rad * 0.6,
          dl: clamp(((tx - minX) / span) * 0.8 + rnd() * 0.2),
          c: floor(rnd() * rnd() * 6),
          sz: step * (0.75 + rnd() * 0.4),
          ph: rnd() * 6.283,
        };
      });
      parts.sort((p, q) => p.c - q.c);
    };

    build();
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(() => alive && build());
    window.addEventListener("resize", build);

    const loop = (now) => {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      const t = now / 1000;
      const p = reduce ? 1 : pRef.current;
      const mm = reduce ? 1 : ease3(clamp((p - 0.89) / 0.11));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (mm <= 0.001) return;

      const b = (t * BPM) / 60;
      const pulse = exp(-(b - floor(b)) * 6);

      const sweepOn = clamp((mm - 0.8) / 0.2);
      const sweepX = minX + (((t * 0.32) % 1.5) - 0.25) * span;
      const band = span * 0.07;

      for (let i = 0; i < parts.length; i++) {
        const q = parts[i];
        const k = ease3(clamp(mm * 1.7 - q.dl * 0.7));
        if (k <= 0) continue;
        const inv = 1 - k;
        const ox = q.sx - q.tx;
        const oy = q.sy - q.ty;
        const ang = inv * 1.8;
        let x = q.tx + (ox * cos(ang) - oy * sin(ang)) * inv;
        let y = q.ty + (ox * sin(ang) + oy * cos(ang)) * inv;
        const sh = reduce ? 0 : k * (1.1 + pulse * 1.6);
        x += sin(t * 2.2 + q.ph) * sh;
        y += cos(t * 2.6 + q.ph * 1.3) * sh;
        let s = q.sz * (1 + pulse * 0.25 * k);
        let boost = 0;
        if (sweepOn > 0 && !reduce) {
          const dd = Math.abs(q.tx - sweepX);
          if (dd < band) boost = (1 - dd / band) * sweepOn;
        }
        if (boost > 0) s *= 1 + boost * 0.5;
        ctx.globalAlpha = k;
        if (q.c !== last) {
          ctx.fillStyle = palette[q.c];
          last = q.c;
        }
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
    };
  }, [pRef, name]);

  return (
    <>
      <canvas ref={cv} className="dn-particles" aria-hidden="true" />
      <span className="dn-sr">{name}</span>
    </>
  );
};

export default NameParticles;
