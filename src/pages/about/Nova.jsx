// src/pages/about/Nova.jsx
// Nova's face for the voice dock: the SAME illustration as the loader (your picture), cropped to a
// round portrait. Her lips open with the voice loudness, read from the --lvl variable that Narrator
// writes on the page root.
//
// - while the tour is narrating (root has the "narrating" class) her head bobs and tilts to the beat;
//   when idle she only sways gently
// - her face turns a little toward the pointer
// - the picture keeps its own colours, so it reads the same in light and dark themes
//
// Needs, next to this file:
//     NovaFaceCanvas.jsx   and   nova-face.webp  (the Projects picture, nova-face_1.webp, renamed)

import React, { useEffect, useRef } from "react";
import { NovaPortrait } from "./NovaFaceCanvas";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const { sin, abs, exp, floor, PI } = Math;

export const Nova = ({ rootRef }) => {
  const amp = useRef(0); // voice loudness 0..1, read by the mouth
  const head = useRef(null); // the box that bobs and tilts

  useEffect(() => {
    const root = rootRef.current;
    const el = head.current;
    if (!root || !el) return undefined;

    // Nova only draws inside the dock's face window. Used anywhere else she stays hidden.
    if (!el.closest(".nv-face")) {
      el.style.display = "none";
      return undefined;
    }

    const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lvl = 0;
    let look = 0; // pointer, -1..1 across the screen
    let lookS = 0;

    const onMove = (e) => (look = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1));
    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const t = now / 1000;

      const raw = parseFloat(root.style.getPropertyValue("--lvl")) || 0;
      // the head keeps a smoothed level; the mouth gets the raw one (it reads `voice` and smooths itself)
      lvl += (clamp(raw, 0, 1.2) - lvl) * 0.35;
      amp.current = calm ? 0 : clamp(raw, 0, 1);

      const talking = root.classList.contains("narrating");
      const k = calm ? 0 : talking ? 1 : 0.4; // how much she dances
      lookS += (look - lookS) * 0.06;

      const b = (t * 118) / 60; // 118 BPM
      const bounce = abs(sin(PI * b)) * k;
      const pulse = exp(-(b - floor(b)) * 6) * k;
      const roll = calm ? 0 : sin(PI * b) * 2.2 * k + lookS * 2.5;
      const dx = calm ? 0 : sin(PI * b * 0.5) * 2.5 * k + lookS * 3;
      const dy = calm ? 0 : -bounce * 2.5 - pulse * 1.5 - lvl * 1.4;

      el.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${roll.toFixed(2)}deg)`;
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
    // eslint-disable-next-line
  }, []);

  return (
    <div
      className="nv-face-cv"
      style={{ display: "block", width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}
    >
      <div ref={head} style={{ width: "100%", height: "100%", transformOrigin: "50% 85%", willChange: "transform" }}>
        <NovaPortrait ampRef={amp} zoom={0.96} />
      </div>
    </div>
  );
};
