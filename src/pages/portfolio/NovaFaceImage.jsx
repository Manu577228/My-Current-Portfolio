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

import React, { useEffect, useRef } from "react";
const portrait = `${process.env.PUBLIC_URL || ""}/images/nova-face.png`;

export const MOUTH = { x: 0.524, y: 0.574, rx: 0.093, ry: 0.039 };
const EYE = { x: 0.405, y: 0.385, w: 0.124, h: 0.067 };

const STRIPS = 56;

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const smooth = (u) => u * u * (3 - 2 * u);

const profile = (u) => Math.pow(Math.max(0, 1 - u * u), 0.8);

export function drawMouth(ctx, img, offsetX, offsetY, size, pose) {
  const jaw = clamp(pose.jaw);
  const x = offsetX + size * MOUTH.x;
  const y = offsetY + size * MOUTH.y;
  const rx = size * MOUTH.rx;
  const ry = size * MOUTH.ry;

  const open = size * 0.052 * jaw * (1 + Math.max(0, -pose.shape) * 0.12);
  const wRaw = pose.shape >= 0 ? 1 + pose.shape * 0.05 : 1 + pose.shape * 0.11;
  const ws = 1 + (wRaw - 1) * clamp(jaw * 3);
  const UP = 0.42;
  const DN = 0.58;

  const sx0 = img.naturalWidth * MOUTH.x;
  const sy0 = img.naturalHeight * MOUTH.y;
  const srx = img.naturalWidth * MOUTH.rx;
  const sry = img.naturalHeight * MOUTH.ry;
  const N = STRIPS;

  if (open > 0.4) {
    const px = [];
    const top = [];
    const bot = [];
    for (let i = 0; i <= N; i++) {
      const u = -1 + (2 * i) / N;
      const wt = profile(u);
      px.push(x + u * rx * ws);
      top.push(y - open * UP * wt - 1.5 * wt);
      bot.push(y + open * DN * wt + 1.5 * wt);
    }
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= N; i++)
      i ? ctx.lineTo(px[i], top[i]) : ctx.moveTo(px[i], top[i]);
    for (let i = N; i >= 0; i--) ctx.lineTo(px[i], bot[i]);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, y - open * UP, 0, y + open * DN);
    g.addColorStop(0, "#1b060e");
    g.addColorStop(0.5, "#3b0f1a");
    g.addColorStop(1, "#5e202d");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.clip();

    const tw = rx * ws * 0.52;
    const th = open * 0.4;
    const tcy = y + open * DN * 0.98 + th * 0.12 - pose.tongue * open * 0.4;
    const tg = ctx.createRadialGradient(x, tcy - th * 0.3, 1, x, tcy, tw);
    tg.addColorStop(0, "#cf6a79");
    tg.addColorStop(1, "#8c3345");
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.ellipse(x, tcy, tw, th, 0, 0, Math.PI * 2);
    ctx.fill();

    const teeth =
      smooth(clamp((jaw - 0.08) / 0.22)) * clamp(0.78 + pose.fric * 0.22);
    if (teeth > 0.02) {
      const tH =
        Math.min(open * 0.55, size * 0.028) * (0.75 + 0.25 * pose.fric);
      const tg2 = ctx.createLinearGradient(
        0,
        y - open * UP,
        0,
        y - open * UP + tH,
      );
      tg2.addColorStop(0, "#fffaf5");
      tg2.addColorStop(1, "#f0e5de");
      ctx.globalAlpha = teeth;
      ctx.fillStyle = tg2;
      ctx.beginPath();
      const span = (u) => profile(u) * clamp((0.92 - Math.abs(u)) / 0.22);
      for (let i = 0; i <= N; i++) {
        const u = -1 + (2 * i) / N;
        const yy = y - open * UP * profile(u) - 1;
        i ? ctx.lineTo(px[i], yy) : ctx.moveTo(px[i], yy);
      }
      for (let i = N; i >= 0; i--) {
        const u = -1 + (2 * i) / N;
        ctx.lineTo(px[i], y - open * UP * profile(u) - 1 + tH * span(u));
      }
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  const sw = (2 * srx) / N;
  const dw = (2 * rx * ws) / N;
  for (let i = 0; i < N; i++) {
    const u = -1 + (2 * (i + 0.5)) / N;
    const wt = profile(u);
    const up = open * UP * wt;
    const dn = open * DN * wt;
    const dx = x + u * rx * ws - dw / 2;
    const sx = sx0 + u * srx - sw / 2;
    ctx.globalAlpha = clamp((1 - Math.abs(u)) * 6);
    ctx.drawImage(img, sx, sy0 - sry, sw, sry, dx, y - ry - up, dw + 0.7, ry);
    ctx.drawImage(img, sx, sy0, sw, sry, dx, y + dn, dw + 0.7, ry);
  }
  ctx.globalAlpha = 1;
}

export function NovaPortrait({ poseRef, ampRef, winkRef, zoom = 0.96 }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    let frame = 0;
    let alive = true;
    let last = 0;
    let dirty = true;
    let wasActive = false;
    const cur = { jaw: 0, shape: 0, fric: 0, tongue: 0 };
    img.src = portrait;
    img.onload = () => {
      dirty = true;
    };

    const fit = () => {
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const px = Math.round(Math.max(240, canvas.clientWidth * dpr));
      if (canvas.width !== px) {
        canvas.width = px;
        canvas.height = px;
        dirty = true;
      }
    };
    fit();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(fit);
      ro.observe(canvas);
    }

    const draw = (now) => {
      if (!alive) return;
      frame = requestAnimationFrame(draw);
      if (!img.complete || !img.naturalWidth) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;

      const t =
        poseRef && poseRef.current
          ? poseRef.current
          : {
              jaw: Math.min(1, Math.max(0, (ampRef && ampRef.current) || 0)),
              shape: 0,
              fric: 0,
              tongue: 0,
            };
      const k = (tau) => 1 - Math.exp(-dt / tau);
      cur.jaw += (t.jaw - cur.jaw) * k(t.jaw > cur.jaw ? 0.03 : 0.06);
      cur.shape += (t.shape - cur.shape) * k(0.06);
      cur.fric += (t.fric - cur.fric) * k(0.05);
      cur.tongue += (t.tongue - cur.tongue) * k(0.06);

      const elapsed =
        winkRef && winkRef.current ? performance.now() - winkRef.current : -1;
      const winking = elapsed >= 0 && elapsed < 600;
      const speaking = cur.jaw >= 0.012;
      const active = speaking || winking;
      if (!active && !dirty && !wasActive) return;
      wasActive = active;
      dirty = false;

      const w = canvas.width;
      const h = canvas.height;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, w, h);

      const size = Math.min(w, h) * zoom;
      const offsetX = (w - size) / 2;
      const offsetY = (h - size) / 2;
      ctx.drawImage(img, offsetX, offsetY, size, size);

      if (winking) {
        const phase =
          elapsed < 230
            ? elapsed / 230
            : Math.max(0, 1 - (elapsed - 230) / 370);
        const strength = Math.sin(Math.PI * 0.5 * phase);
        const ex = offsetX + size * EYE.x;
        const ey = offsetY + size * EYE.y;
        const ew = size * EYE.w;
        const eh = size * EYE.h;

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(ex, ey, ew * 0.52, eh * 0.58, 0, 0, Math.PI * 2);
        ctx.clip();
        const sy = img.naturalHeight * EYE.y;
        const sh = img.naturalHeight * EYE.h;
        const sx = img.naturalWidth * (EYE.x - EYE.w / 2);
        const sw = img.naturalWidth * EYE.w;
        ctx.drawImage(
          img,
          sx,
          sy - sh / 2,
          sw,
          sh,
          ex - ew / 2,
          ey - eh * (0.5 - strength * 0.06),
          ew,
          eh * (1 - strength * 0.82),
        );
        ctx.strokeStyle = `rgba(53, 27, 36, ${0.88 * strength})`;
        ctx.lineWidth = Math.max(1, size * 0.007);
        ctx.beginPath();
        ctx.moveTo(ex - ew * 0.46, ey + eh * 0.04);
        ctx.quadraticCurveTo(
          ex,
          ey + eh * (0.16 + strength * 0.12),
          ex + ew * 0.46,
          ey - eh * 0.04,
        );
        ctx.stroke();
        ctx.restore();
      }

      if (speaking) drawMouth(ctx, img, offsetX, offsetY, size, cur);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      img.onload = null;
      if (ro) ro.disconnect();
    };
  }, [poseRef, ampRef, winkRef, zoom]);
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
