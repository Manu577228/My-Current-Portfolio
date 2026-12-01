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
import "./skillOrb.css";

const { sin, cos, sqrt, atan2, PI, round, min } = Math;
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const wrap = (a) => atan2(sin(a), cos(a));

const spread = (n) =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = sqrt(1 - y * y);
    const t = i * 2.39996;
    return [r * cos(t), y, r * sin(t)];
  });

export default function SkillOrb({ items }) {
  const box = useRef(null);
  const glow = useRef(null);
  const tags = useRef([]);
  const api = useRef({});
  const names = (items || []).map((s) => String(s.name));

  useEffect(() => {
    const el = box.current;
    const n = names.length;
    if (!el || !n) return undefined;

    const root = el.closest(".ab-root");
    const calm =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const idle = calm ? 0 : 0.0035;
    const P = spread(n);

    const s = {
      yaw: 0.4,
      pitch: -0.2,
      vy: idle,
      vp: 0,
      drag: false,
      moved: 0,
      lx: 0,
      ly: 0,
      userAt: 0,
      focus: -1,
      focusUntil: 0,
      lvl: 0,
      visible: true,
    };

    api.current.focus = (i) => {
      if (s.moved > 6) return;
      s.focus = i;
      s.focusUntil = performance.now() + 3500;
    };

    const onDown = (e) => {
      s.drag = true;
      s.moved = 0;
      s.lx = e.clientX;
      s.ly = e.clientY;
      s.userAt = performance.now();
      s.focusUntil = 0;
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };
    const onMove = (e) => {
      const dx = e.clientX - s.lx;
      const dy = e.clientY - s.ly;
      s.lx = e.clientX;
      s.ly = e.clientY;
      s.moved += Math.abs(dx) + Math.abs(dy);
      s.yaw += dx * 0.009;
      s.vy = dx * 0.004;
      if (e.pointerType !== "touch") {
        s.pitch = clamp(s.pitch + dy * 0.006, -1.2, 1.2);
        s.vp = dy * 0.002;
      }
      s.userAt = performance.now();
    };
    const onUp = () => {
      s.drag = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      setTimeout(() => (s.moved = 0), 0);
    };
    el.addEventListener("pointerdown", onDown);

    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([en]) => (s.visible = en.isIntersecting));
      io.observe(el);
    }

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!s.visible || document.hidden) return;

      const raw = root
        ? parseFloat(root.style.getPropertyValue("--lvl")) || 0
        : 0;
      s.lvl += (clamp(raw, 0, 1.2) - s.lvl) * 0.3;

      const now = performance.now();
      let want = -1;
      if (now < s.focusUntil) want = s.focus;
      else if (!s.drag && now - s.userAt > 2500)
        want = tags.current.findIndex(
          (t) => t && t.classList.contains("speaking"),
        );

      if (want >= 0 && !s.drag) {
        const [x, y, z] = P[want];
        const ty = atan2(-x, z);
        const z1 = -x * sin(ty) + z * cos(ty);
        const tp = clamp(atan2(y, z1), -1.2, 1.2);

        const ease = now < s.focusUntil ? 0.075 : 0.16;
        s.yaw += wrap(ty - s.yaw) * ease;
        s.pitch += (tp - s.pitch) * ease;
        s.vy = 0;
        s.vp = 0;
      } else if (!s.drag) {
        s.yaw += s.vy;
        s.pitch = clamp(s.pitch + s.vp, -1.2, 1.2);
        s.vy += (idle - s.vy) * 0.02;
        s.vp *= 0.94;
        s.pitch += (-0.2 - s.pitch) * 0.008;
      }

      const W = el.clientWidth;
      const H = el.clientHeight;
      const R = min(W * 0.4, H * 0.4) * (1 + s.lvl * 0.06);
      const RX = min(W * 0.42, R * 1.7);
      const ca = cos(s.yaw),
        sa = sin(s.yaw);
      const cb = cos(s.pitch),
        sb = sin(s.pitch);

      for (let i = 0; i < n; i++) {
        const t = tags.current[i];
        if (!t) continue;
        const [x, y, z] = P[i];
        const x1 = x * ca + z * sa;
        const z1 = -x * sa + z * ca;
        const y2 = y * cb - z1 * sb;
        const z2 = y * sb + z1 * cb;
        const d = (z2 + 1) / 2;
        const sc = 0.6 + 0.55 * d;
        t.style.transform = `translate(-50%, -50%) translate(${(x1 * RX).toFixed(1)}px, ${(y2 * R).toFixed(1)}px) scale(${sc.toFixed(3)})`;
        const said = t.classList.contains("speaking");
        t.style.opacity = Math.max(
          0.16 + 0.84 * Math.pow(d, 1.25),
          said ? 0.9 : 0,
        ).toFixed(3);
        t.style.zIndex = String(round(d * 100));
        t.style.pointerEvents = d < 0.3 ? "none" : "auto";
        t.classList.toggle("front", d > 0.92);
      }

      if (glow.current) {
        glow.current.style.transform = `translate(-50%, -50%) scale(${(1 + s.lvl * 0.35).toFixed(3)})`;
        glow.current.style.opacity = (0.55 + s.lvl * 0.45).toFixed(3);
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [names.length]);

  return (
    <div
      className="orb-field"
      ref={box}
      role="group"
      aria-label="Skills globe: drag to spin, tap a skill to bring it forward"
    >
      <i className="orb-glow" ref={glow} aria-hidden="true" />
      <i className="orb-ring" aria-hidden="true" />
      {names.map((nm, i) => (
        <button
          type="button"
          key={`${nm}-${i}`}
          className="orb-tag"
          ref={(t) => (tags.current[i] = t)}
          onClick={() => api.current.focus && api.current.focus(i)}
        >
          {nm}
        </button>
      ))}
      <p className="orb-hint" aria-hidden="true">
        Drag to spin. Tap a skill to bring it forward.
      </p>
    </div>
  );
}
