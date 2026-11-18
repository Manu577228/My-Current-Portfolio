import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { logotext } from "../content_option"; // Logo.jsx sits in src/header/
import "./Logo.css";

// Every letter is alive:
//  - it floats and breathes (weight) on its own rhythm, and a teal glint
//    runs through the name every few seconds
//  - the cursor lifts, tilts, grows and colours the letters it is near
//  - a click makes the letters explode outward and spring back
//  - a little ball hops after the last word
const COLORS = ["var(--hd-a, #2bc4a8)", "var(--hd-b, #d68c46)", "var(--hd-c, #0a6e5f)"]; // teal, clay, deep teal / light teal
const REACH = 72; // px: how far the cursor's pull reaches

export const Logo = () => {
  const words = logotext.split(" ").filter(Boolean);
  const letters = useRef([]);
  const timer = useRef(null);
  const [boom, setBoom] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const move = (e) => {
    if (e.pointerType === "touch") return;
    letters.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(
        e.clientX - (r.left + r.width / 2),
        e.clientY - (r.top + r.height / 2)
      );
      el.style.setProperty("--t", Math.max(0, 1 - d / REACH).toFixed(3));
    });
  };

  const calm = () =>
    letters.current.forEach((el) => el && el.style.setProperty("--t", "0"));

  const pop = () => {
    clearTimeout(timer.current);
    setBoom(false);
    requestAnimationFrame(() => {
      setBoom(true);
      timer.current = setTimeout(() => setBoom(false), 1100);
    });
  };

  let n = 0;
  return (
    <Link
      to="/"
      className={`hx-logo${boom ? " is-boom" : ""}`}
      aria-label={`${logotext}, home`}
      onPointerMove={move}
      onPointerLeave={calm}
      onClick={pop}
    >
      <span className="hx-name" aria-hidden="true">
        {words.map((w, wi) => (
          <span className="hx-line" key={wi}>
            {[...w].map((c) => {
              n += 1;
              const k = n;
              return (
                <span
                  className="hx-l"
                  key={k}
                  ref={(el) => (letters.current[k - 1] = el)}
                  style={{
                    "--i": k,
                    "--r": ((k * 37) % 25) - 12, // tilt, degrees
                    "--x": (((k * 53) % 7) - 3) / 3, // explode sideways
                    "--y": 0.6 + ((k * 29) % 5) / 5, // explode upwards
                    "--hc": COLORS[k % 3],
                  }}
                >
                  <span className="hx-g">{c}</span>
                </span>
              );
            })}
            {wi === words.length - 1 && <span className="hx-dot" />}
          </span>
        ))}
      </span>
    </Link>
  );
};