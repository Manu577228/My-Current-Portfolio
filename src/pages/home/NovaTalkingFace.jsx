// src/pages/home/NovaTalkingFace.jsx
// Nova's full face (pigtails included) with a hand-built talking mouth.
// Picture: public/images/nova-face.png  (1254 x 1254)
// ampRef.current is 0..1 (how open the mouth is).
//
// The upper lip stays put; the lower lip and chin slide down column by column,
// so the lips stretch like real ones. The mouth also changes SHAPE while she
// talks (wide "ee" vs narrow "oo"), which is what makes it read as speech.

import React, { useEffect, useRef } from "react";

const IMG = 1254;

// Mouth geometry in picture pixels (matched to the new PNG).
const MOUTH = {
  cx: 651,      // middle of the lips
  rx: 114,      // half width (lip corners)
  top: 722,     // parting line, middle
  corner: 713,  // parting line at the corners (her smile lifts them)
  slice: 130,   // lower lip + chin that slides down
  maxGap: 46,   // widest opening
};

const SIZE = 900; // canvas resolution

const NovaTalkingFace = ({ ampRef, zoom = 1, src = "/images/nova-face.png" }) => {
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
      // viseme: mouth narrows a little on big opens ("oo"), widens on small ones ("ee")
      const rx = MOUTH.rx * (1 - 0.22 * amp * (0.5 + 0.5 * Math.sin(t * 9)) + 0.05 * (1 - amp));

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

        // tongue, only when she opens wide
        if (d > 14 && Math.abs(u) < 0.5) {
          ctx.fillStyle = "#9c3b4c";
          ctx.fillRect(x, ys + d * 0.6, 2.6, d * 0.4);
        }

        // upper teeth
        if (Math.abs(u) < 0.68) {
          const th = Math.min(d * 0.55, 20 * (1 - u * u));
          ctx.fillStyle = teeth;
          ctx.fillRect(x, ys, 2.6, th);
        }

        // lower lip and chin, slid down
        ctx.drawImage(img, x, ys, 2, slice, x, ys + d, 2.6, slice);
      }
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!ready) return;
      const a = Math.round(Math.min(1, Math.max(0, ampRef.current || 0)) * 50) / 50;
      // while talking, redraw every frame so the mouth shape keeps changing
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
    // eslint-disable-next-line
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
