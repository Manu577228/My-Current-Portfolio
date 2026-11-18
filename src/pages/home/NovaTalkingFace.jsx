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

const IMG = 1254;

const MOUTH = {
  cx: 651,
  rx: 114,
  top: 722,
  corner: 713,
  slice: 130,
  maxGap: 46,
};

const SIZE = 900;

const NovaTalkingFace = ({
  ampRef,
  zoom = 1,
  src = "/images/nova-face.png",
}) => {
  const cv = useRef(null);

  useEffect(() => {
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    let ready = false;
    let raf = 0;
    let last = -1;

    const sw = IMG / zoom;
    const sx = Math.min(IMG - sw, Math.max(0, IMG / 2 - sw / 2));
    const sy = Math.min(IMG - sw, Math.max(0, IMG / 2 - sw / 2));
    const s = SIZE / sw;

    const draw = (amp, t) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.setTransform(s, 0, 0, s, -sx * s, -sy * s);
      ctx.drawImage(img, 0, 0);

      const gap = MOUTH.maxGap * amp;
      if (gap < 0.8) return;

      const { cx, top, corner, slice } = MOUTH;

      const rx =
        MOUTH.rx *
        (1 - 0.22 * amp * (0.5 + 0.5 * Math.sin(t * 9)) + 0.05 * (1 - amp));

      const inside = ctx.createLinearGradient(0, top, 0, top + gap);
      inside.addColorStop(0, "#4a0c18");
      inside.addColorStop(0.6, "#16050a");
      inside.addColorStop(1, "#3a0d17");
      const teeth = ctx.createLinearGradient(0, top, 0, top + gap * 0.5);
      teeth.addColorStop(0, "#d8cabd");
      teeth.addColorStop(0.4, "#f1e9df");
      teeth.addColorStop(1, "#d9c9bb");

      for (let x = cx - rx; x < cx + rx; x += 2) {
        const u = (x + 1 - cx) / rx;
        const k = 1 - u * u;
        if (k <= 0) continue;
        const ys = corner + (top - corner) * k;
        const d = gap * Math.pow(k, 0.8);
        if (d < 0.5) continue;

        ctx.fillStyle = inside;
        ctx.fillRect(x, ys - 0.5, 2.6, d + 1);

        if (d > 14 && Math.abs(u) < 0.5) {
          ctx.fillStyle = "#9c3b4c";
          ctx.fillRect(x, ys + d * 0.6, 2.6, d * 0.4);
        }

        if (Math.abs(u) < 0.68) {
          const th = Math.min(d * 0.55, 20 * (1 - u * u));
          ctx.fillStyle = teeth;
          ctx.fillRect(x, ys, 2.6, th);
        }

        ctx.drawImage(img, x, ys, 2, slice, x, ys + d, 2.6, slice);
      }
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!ready) return;
      const a =
        Math.round(Math.min(1, Math.max(0, ampRef.current || 0)) * 50) / 50;

      if (a === last && a === 0) return;
      last = a;
      draw(a, now / 1000);
    };

    img.onload = () => {
      ready = true;
      last = -1;
    };
    img.src = src;
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [src, zoom]);

  return (
    <canvas
      ref={cv}
      width={SIZE}
      height={SIZE}
      style={{ display: "block", width: "100%", height: "100%" }}
      aria-hidden="true"
    />
  );
};

export default NovaTalkingFace;
