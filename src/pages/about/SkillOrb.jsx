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

import React, { useRef, useState } from "react";
import { TechIcon } from "../../components/liquid";
import "./skillOrb.css";

const limit = (value) => Math.max(-8, Math.min(8, value));

// A stable, readable skill field. Motion only affects the tile being touched;
// no frame loop, depth fading, overlapping text, or per-tile backdrop filters.
export default function SkillOrb({ items = [] }) {
  const [selected, setSelected] = useState(-1);
  const drag = useRef(null);
  const suppressClick = useRef(false);

  const begin = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    const tile = event.currentTarget;
    drag.current = { tile, id: event.pointerId, x: event.clientX, y: event.clientY };
    tile.setPointerCapture?.(event.pointerId);
  };

  const move = (event) => {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    if (!suppressClick.current && Math.hypot(dx, dy) < 5) return;
    suppressClick.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    active.tile.classList.add("is-dragging");
    active.tile.style.setProperty("--skill-x", `${limit(dx * 0.35)}px`);
    active.tile.style.setProperty("--skill-y", `${limit(dy * 0.35)}px`);
  };

  const end = (event) => {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    drag.current = null;
    active.tile.classList.remove("is-dragging");
    active.tile.style.removeProperty("--skill-x");
    active.tile.style.removeProperty("--skill-y");
  };

  return (
    <ul className="orb-field skill-board" aria-label="All skills">
      {items.map((skill, i) => (
        <li key={`${skill.name}-${i}`} className="skill-cell">
          <button
            type="button"
            className="orb-tag skill-tile"
            aria-pressed={selected === i}
            onPointerDown={begin}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={end}
            onLostPointerCapture={end}
            onClick={(event) => {
              if (event.detail === 0 || !suppressClick.current) {
                setSelected((current) => current === i ? -1 : i);
              }
              suppressClick.current = false;
            }}
          >
            <span className="skill-symbol"><TechIcon name={skill.name} /></span>
            <span className="skill-name">{skill.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
