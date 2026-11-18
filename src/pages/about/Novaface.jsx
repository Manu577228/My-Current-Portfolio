import React, { useEffect, useRef } from "react";
import { NovaDefs, HeadBack, HeadFront, Bust, animateFace } from "./NovaArt";

/*
  Nova's portrait: the same illustrated woman as the dancer (see NovaArt.jsx), cropped to
  head and shoulders. Under the head she wears a harlequin corset dress with a sweetheart
  neckline and a cropped open jacket (black on the left, red on the right).

  She dances with the dancer through poseRef (head turn, tilt, sway, nod on the beat),
  her mouth opens with ampRef, her tails swing a beat behind her head, and she blinks.
  The card is 3:4; the drawing is a 300 x 400 viewBox.
*/

const NovaFace = ({ ampRef, poseRef, open }) => {
  const R = useRef({});
  const rf = (k) => (el) => (R.current[k] = el);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const r = R.current;
      if (!r.body) return;
      const time = now / 1000;
      const amp = ampRef && ampRef.current ? ampRef.current : 0;

      // the dance, straight from the dancer (falls back to the same 118 BPM clock)
      const ps = poseRef && poseRef.current;
      const b = ps ? ps.b : (time * 118) / 60;
      const hd = reduce ? 0 : ps ? ps.hd : Math.sin(Math.PI * b * 0.5) * 0.18;
      const sway = reduce ? 0 : ps ? ps.sway : Math.sin(Math.PI * b) * 0.1;
      const pulse = reduce ? 0 : Math.exp(-(b - Math.floor(b)) * 6);
      const bounce = reduce ? 0 : Math.abs(Math.sin(Math.PI * b));
      const roll = reduce ? 0 : (Math.sin(Math.PI * b) * 0.07 + hd * 0.25) * 57.3;

      const bx = sway * 40;
      r.body.setAttribute("transform", `translate(${bx.toFixed(2)} ${(bounce * 2).toFixed(2)})`);
      const headT = `translate(${(bx + hd * 22).toFixed(2)} ${(bounce * 2.5 + pulse * 2).toFixed(2)}) rotate(${roll.toFixed(2)} 150 250)`;
      r.headBack.setAttribute("transform", headT);
      r.headFront.setAttribute("transform", headT);

      animateFace(r, { time, amp, b, hd, pulse, reduce });
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ampRef, poseRef]);

  return (
    <svg
      className={`nv ${open ? "is-in" : ""}`}
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Nova"
    >
      <NovaDefs p="nv" />
      <g ref={rf("headBack")}>
        <HeadBack rf={rf} />
      </g>

      {/* neck, chest, dress, jacket, choker */}
      <g ref={rf("body")}>
        <Bust p="nv" />
      </g>

      <g ref={rf("headFront")}>
        <HeadFront p="nv" rf={rf} />
      </g>
    </svg>
  );
};

export default NovaFace;
