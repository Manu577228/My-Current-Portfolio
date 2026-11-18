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

const PUBLIC =
  typeof process !== "undefined" && process.env && process.env.PUBLIC_URL
    ? process.env.PUBLIC_URL
    : "";
const SRC = `${PUBLIC}/images/nova-face.png`;

const DEFAULT_MOUTH = { x: 0.524, y: 0.574, rx: 0.093, ry: 0.039 };
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

export function ContactNovaPortrait({
  ampRef,
  mouthRef,
  zoom = 0.96,
  mouth = DEFAULT_MOUTH,
  debug = false,
}) {
  const canvasRef = useRef(null);
  const { x: mX, y: mY, rx: mRX, ry: mRY } = { ...DEFAULT_MOUTH, ...mouth };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    const mc = document.createElement("canvas"); // the mouth patch is built here, then feathered in
    const mx = mc.getContext("2d");
    const img = new Image();

    let raf = 0;
    let alive = true;
    let started = false;
    let baseDrawn = false;
    let drawnOpen = false;

    // geometry, filled in once the image has loaded
    let size = 0,
      offX = 0,
      offY = 0,
      cx = 0,
      cy = 0,
      rx0 = 0,
      ry0 = 0,
      W = 0,
      H = 0;

    const read = () => {
      const s = mouthRef && mouthRef.current;
      if (s) return s;
      const a = clamp((ampRef && ampRef.current) || 0);
      return { open: a, wide: 0, round: 0, sib: 0 };
    };

    const drawBase = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offX, offY, size, size);
    };

    const paintMouth = (s) => {
      const o = clamp(s.open);
      const wd = clamp(s.wide);
      const rd = clamp(s.round);
      const sb = clamp(s.sib);

      const bx = Math.round(cx - W / 2);
      const by = Math.round(cy - H / 2);
      const lx = cx - bx; // mouth centre inside the patch
      const ly = cy - by;

      const wf = 1 + 0.1 * wd - 0.16 * rd; // spread for "ee", purse for "oo"
      const rx = rx0 * wf;
      const opening = size * 0.05 * o * (1 + 0.25 * rd - 0.3 * wd);

      mx.setTransform(1, 0, 0, 1, 0, 0);
      mx.globalCompositeOperation = "source-over";
      mx.globalAlpha = 1;
      mx.clearRect(0, 0, W, H);
      // start from the untouched pixels, so the patch matches the face exactly
      mx.drawImage(canvas, bx, by, W, H, 0, 0, W, H);

      // the mouth cavity, spanning the gap between the parted lips
      const ch = opening * 0.5 + 0.4;
      const cyc = ly + opening * 0.065;
      if (opening > 0.8) {
        const crx = rx * 0.86;
        mx.save();
        mx.beginPath();
        mx.ellipse(lx, cyc, crx, ch, 0, 0, Math.PI * 2);
        mx.clip();

        const g = mx.createLinearGradient(0, cyc - ch, 0, cyc + ch);
        g.addColorStop(0, "#1d070d");
        g.addColorStop(1, "#4a1420");
        mx.fillStyle = g;
        mx.fillRect(lx - crx, cyc - ch, crx * 2, ch * 2);

        // soft shadow under the upper lip
        const sh = mx.createLinearGradient(0, cyc - ch, 0, cyc);
        sh.addColorStop(0, "rgba(0,0,0,0.38)");
        sh.addColorStop(1, "rgba(0,0,0,0)");
        mx.fillStyle = sh;
        mx.fillRect(lx - crx, cyc - ch, crx * 2, ch);

        // teeth: show as she opens, and strongly on s / sh / f
        const showT = clamp(o * 1.7 + sb * 0.8 - 0.15);
        if (showT > 0.02) {
          const th = Math.min(ch * 1.1, size * 0.02) * showT;
          const tg = mx.createLinearGradient(0, cyc - ch, 0, cyc - ch + th);
          tg.addColorStop(0, "#fffaf3");
          tg.addColorStop(1, "#e9ddd0");
          mx.fillStyle = tg;
          mx.fillRect(lx - crx * 0.78, cyc - ch - 1, crx * 1.56, th + 1);
          const lowA = clamp(sb * 0.8 + (o - 0.7));
          if (lowA > 0.05) {
            mx.globalAlpha = lowA;
            mx.fillStyle = "#e4d8cb";
            mx.fillRect(
              lx - crx * 0.6,
              cyc + ch - th * 0.6,
              crx * 1.2,
              th * 0.6 + 1,
            );
            mx.globalAlpha = 1;
          }
        }

        // tongue, only on wide-open vowels
        const tong = clamp((o - 0.28) * 2 - sb);
        if (tong > 0.02) {
          mx.globalAlpha = tong;
          mx.fillStyle = "#b9475c";
          mx.beginPath();
          mx.ellipse(
            lx,
            cyc + ch * 0.78,
            crx * 0.55,
            ch * 0.55,
            0,
            0,
            Math.PI * 2,
          );
          mx.fill();
          mx.fillStyle = "rgba(255,170,185,0.35)";
          mx.beginPath();
          mx.ellipse(
            lx,
            cyc + ch * 0.62,
            crx * 0.22,
            ch * 0.16,
            0,
            0,
            Math.PI * 2,
          );
          mx.fill();
          mx.globalAlpha = 1;
        }
        mx.restore();
      }

      // the original lips, halves displaced: the upper rises, the lower (the jaw) drops further
      const dx = lx - rx;
      mx.drawImage(
        canvas,
        cx - rx0,
        cy - ry0,
        rx0 * 2,
        ry0,
        dx,
        ly - ry0 - opening * 0.42,
        rx * 2,
        ry0,
      );
      mx.drawImage(
        canvas,
        cx - rx0,
        cy,
        rx0 * 2,
        ry0,
        dx,
        ly + opening * 0.55,
        rx * 2,
        ry0,
      );

      // feather the edge of the patch so it melts into the face
      mx.globalCompositeOperation = "destination-in";
      mx.save();
      mx.translate(W / 2, H / 2);
      mx.scale(1, H / W);
      const mg = mx.createRadialGradient(0, 0, 0, 0, 0, W / 2);
      mg.addColorStop(0, "rgba(0,0,0,1)");
      mg.addColorStop(0.72, "rgba(0,0,0,1)");
      mg.addColorStop(1, "rgba(0,0,0,0)");
      mx.fillStyle = mg;
      mx.fillRect(-W / 2, -W / 2, W, W);
      mx.restore();
      mx.globalCompositeOperation = "source-over";

      ctx.drawImage(mc, bx, by);
    };

    const paintDebug = () => {
      ctx.save();
      ctx.strokeStyle = "rgba(60,255,120,0.95)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx0, ry0, 0, 0, Math.PI * 2);
      ctx.moveTo(cx - rx0 * 1.3, cy);
      ctx.lineTo(cx + rx0 * 1.3, cy);
      ctx.moveTo(cx, cy - ry0 * 2);
      ctx.lineTo(cx, cy + ry0 * 2);
      ctx.stroke();
      ctx.restore();
    };

    const frame = () => {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      const s = read();
      const active = s.open > 0.012;
      if (!active && !debug && baseDrawn && !drawnOpen) return; // closed and already painted: do nothing
      drawBase();
      baseDrawn = true;
      drawnOpen = active;
      if (active) paintMouth(s);
      if (debug) paintDebug();
    };

    const start = () => {
      if (!alive || started || !img.naturalWidth) return;
      started = true;
      const w = canvas.width;
      const h = canvas.height;
      size = Math.min(w, h) * zoom;
      offX = (w - size) / 2;
      offY = (h - size) / 2;
      cx = offX + size * mX;
      cy = offY + size * mY;
      rx0 = size * mRX;
      ry0 = size * mRY;
      W = Math.ceil(rx0 * 2 * 1.55);
      H = Math.ceil(ry0 * 2 * 1.2 + size * 0.14);
      mc.width = W;
      mc.height = H;
      raf = requestAnimationFrame(frame);
    };

    img.onload = start;
    img.src = SRC;
    if (img.complete && img.naturalWidth) start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      img.onload = null;
    };
  }, [ampRef, mouthRef, zoom, debug, mX, mY, mRX, mRY]);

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
