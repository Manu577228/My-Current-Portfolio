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

import { useCallback, useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import AppRoutes from "./routes";
import { Analytics } from "@vercel/analytics/react";
import Headermain from "../header";
import Loader from "../Loader/Loader";
import "./App.css";
import "./SpatialDesign.css";

const SAFETY_MS = 120000;

const LOADER_KEY = "loader-seen";

const loaderSeen = () => {
  try {
    return sessionStorage.getItem(LOADER_KEY) === "1";
  } catch {
    return false;
  }
};

function useReady() {
  const [ready, setReady] = useState(loaderSeen);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(LOADER_KEY, "1");
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) return undefined;
    const t = setTimeout(finish, SAFETY_MS);
    return () => clearTimeout(t);
  }, [ready, finish]);

  return [ready, finish];
}

function ScrollProgress({ watch }) {
  const ref = useRef(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      el.style.transform = `scaleX(${t.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [watch]);

  return (
    <div className="app-progress" aria-hidden="true">
      <i ref={ref} />
    </div>
  );
}

const CURSOR_CSS = `
.nm-root{
  --nm-bg:#e0e5ec; --nm-hi:#e8edf4; --nm-lo:#d4dae3;
  --nm-light:rgba(255,255,255,.95); --nm-dark:rgba(163,177,198,.75);
  --nm-edge:rgba(255,255,255,.45);
  --nm-accent:#6d5dfc; --nm-text:#4a5568;
  position:fixed; inset:0; pointer-events:none; z-index:2147483647;
  opacity:0; transition:opacity .25s ease;
}
@media (prefers-color-scheme: dark){
  .nm-root{
    --nm-bg:#2b2f36; --nm-hi:#31363e; --nm-lo:#262a30;
    --nm-light:rgba(255,255,255,.07); --nm-dark:rgba(0,0,0,.6);
    --nm-edge:rgba(255,255,255,.12);
    --nm-text:#cbd5e0;
  }
}
.nm-root.on{opacity:1}
body.has-cursor, body.has-cursor *{cursor:none !important}

.nm-ringpos,.nm-dotpos{position:fixed; left:0; top:0; will-change:transform}

.nm-ring{
  position:absolute; left:0; top:0;
  width:38px; height:38px; border-radius:50%;
  display:grid; place-items:center;
  background:transparent;
  box-shadow:
    6px 6px 12px var(--nm-dark),
    -6px -6px 12px var(--nm-light),
    inset 0 0 0 1px var(--nm-edge);
  transform:translate(-50%,-50%) rotate(var(--rot,0deg)) scale(var(--sx,1),var(--sy,1));
  transition:box-shadow .2s ease;
}
.nm-root:not(.is-morph) .nm-ring{
  transition:width .3s ease, height .3s ease, border-radius .3s ease,
             box-shadow .2s ease;
}

.nm-dot{
  position:absolute; left:0; top:0; display:block;
  width:8px; height:8px; border-radius:50%;
  transform:translate(-50%,-50%);
  background:var(--nm-accent);
  box-shadow:2px 2px 4px var(--nm-dark), -1px -1px 3px var(--nm-light);
  transition:transform .2s ease, opacity .2s ease;
}

.nm-root.is-morph .nm-ring{
  background:transparent;
  box-shadow:
    8px 8px 16px var(--nm-dark),
    -8px -8px 16px var(--nm-light),
    inset 0 0 0 1px var(--nm-edge);
}
.nm-root.is-morph .nm-dot{transform:translate(-50%,-50%) scale(.5); opacity:.6}

.nm-root.is-text .nm-ring{
  width:5px; height:28px; border-radius:4px;
  box-shadow:inset 1px 1px 2px var(--nm-dark), inset -1px -1px 2px var(--nm-light);
}
.nm-root.is-text .nm-dot{opacity:0}

.nm-root.is-press .nm-ring{
  background:transparent;
  box-shadow:
    inset 5px 5px 10px var(--nm-dark),
    inset -5px -5px 10px var(--nm-light);
}
.nm-root.is-press .nm-dot{transform:translate(-50%,-50%) scale(1.5)}

.nm-ripples{position:absolute; inset:0; overflow:hidden}
.nm-ripple{
  position:fixed; width:24px; height:24px; margin:-12px 0 0 -12px;
  border-radius:50%;
  box-shadow:4px 4px 8px var(--nm-dark), -4px -4px 8px var(--nm-light);
  animation:nm-rip .6s ease-out forwards;
}
@keyframes nm-rip{
  from{transform:scale(.4); opacity:.9}
  to{transform:scale(3.2); opacity:0}
}
@media (prefers-reduced-motion: reduce){
  .nm-ripple{animation:none; display:none}
}
`;

const MORPH =
  'a[href], button, [role="button"], [role="tab"], summary, select, label[for], ' +
  'input[type="submit"], input[type="button"], input[type="checkbox"], ' +
  'input[type="radio"], .btn, .pebble, [data-cursor="link"]';
const TEXT =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), ' +
  'textarea, [contenteditable="true"]';

const MODES = ["morph", "text"];

function Cursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringPosRef = useRef(null);
  const ringRef = useRef(null);
  const ripRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ringPos = ringPosRef.current;
    const ring = ringRef.current;
    const rip = ripRef.current;
    document.body.classList.add("has-cursor");

    const m = { x: -200, y: -200 };
    const r = { x: -200, y: -200 };
    let mode = "idle";
    let target = null;
    let radius = 12;
    let raf = 0;
    let running = false;

    const setMode = (next, el) => {
      if (next !== mode) {
        MODES.forEach((k) => root.classList.toggle(`is-${k}`, k === next));
        if (next !== "morph") {
          ring.style.width = "";
          ring.style.height = "";
          ring.style.borderRadius = "";
        }
        mode = next;
      }
      target = next === "morph" ? el : null;
      if (target)
        radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 10;
    };

    const step = () => {
      let tx = m.x;
      let ty = m.y;
      let k = reduce ? 1 : 0.2;

      if (mode === "morph" && target && target.isConnected) {
        const b = target.getBoundingClientRect();
        const w = b.width + 14;
        const h = b.height + 10;
        const cx = b.left + b.width / 2;
        const cy = b.top + b.height / 2;
        tx = cx + (m.x - cx) * 0.14;
        ty = cy + (m.y - cy) * 0.14;
        k = reduce ? 1 : 0.3;
        ring.style.width = `${w.toFixed(1)}px`;
        ring.style.height = `${h.toFixed(1)}px`;
        ring.style.borderRadius = `${Math.min(radius + 5, h / 2).toFixed(1)}px`;
      } else if (mode === "morph") {
        setMode("idle");
      }

      r.x += (tx - r.x) * k;
      r.y += (ty - r.y) * k;
      ringPos.style.transform = `translate3d(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px, 0)`;

      let sx = 1,
        sy = 1,
        rot = 0;
      if (mode === "idle" && !reduce) {
        const dx = m.x - r.x;
        const dy = m.y - r.y;
        const s = Math.min(Math.hypot(dx, dy) / 90, 0.5);
        sx = 1 + s;
        sy = 1 - s * 0.4;
        rot = (Math.atan2(dy, dx) * 180) / Math.PI;
      }
      ring.style.setProperty("--sx", sx.toFixed(3));
      ring.style.setProperty("--sy", sy.toFixed(3));
      ring.style.setProperty("--rot", `${rot.toFixed(1)}deg`);

      const moving = Math.abs(tx - r.x) > 0.3 || Math.abs(ty - r.y) > 0.3;
      if (moving || mode === "morph") raf = requestAnimationFrame(step);
      else running = false;
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };

    const onMove = (e) => {
      m.x = e.clientX;
      m.y = e.clientY;
      dot.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      root.classList.add("on");
      kick();
    };

    const onOver = (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      const mo = t.closest(MORPH);
      if (t.closest(TEXT)) setMode("text");
      else if (mo) {
        const b = mo.getBoundingClientRect();
        if (b.width > 280 || b.height > 90) setMode("idle");
        else setMode("morph", mo);
      } else setMode("idle");
      kick();
    };

    const onDown = (e) => {
      root.classList.add("is-press");
      if (reduce) return;
      const s = document.createElement("span");
      s.className = "nm-ripple";
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.addEventListener("animationend", () => s.remove());
      rip.appendChild(s);
    };
    const onUp = () => root.classList.remove("is-press");
    const onOut = (e) => {
      if (!e.relatedTarget) root.classList.remove("on");
    };
    const onBlur = () => root.classList.remove("on", "is-press");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerout", onOut);
    window.addEventListener("blur", onBlur);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <div className="nm-root" ref={rootRef} aria-hidden="true">
      <style>{CURSOR_CSS}</style>
      <div className="nm-ripples" ref={ripRef} />
      <div className="nm-ringpos" ref={ringPosRef}>
        <div className="nm-ring" ref={ringRef} />
      </div>
      <div className="nm-dotpos" ref={dotRef}>
        <i className="nm-dot" />
      </div>
    </div>
  );
}

// A single observer and a single pointer frame, scoped to the current route.
// Existing puzzle, project deck, Nova and form interactions keep their handlers.
function useSpatialMotion(pathname, ready) {
  useEffect(() => {
    if (!ready) return undefined;
    const main = document.getElementById("main");
    if (!main) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const revealSelector = ".ab-root .ed-hero, .ab-root .ed-side, .ab-root .say-group, .ab-root .wk-row, .ab-root .field-wrap, .ab-root .ed-end, .pf-head, .pd-widget, .pf-plate, .pd-section-head, .ct-signal .sg-head, .cf-widget, .ct-signal .sg-card, .hc-build-signal";
    const tiltSelector = ".hc-door, .hc-fact, .hc-build-tile, .pd-widget, .cf-widget, .ab-root .wk-row";
    let observer = null;
    let active = null;
    let bounds = null;
    let frame = 0;
    let px = 0;
    let py = 0;
    const targets = Array.from(main.querySelectorAll(revealSelector));
    const tiles = Array.from(main.querySelectorAll(tiltSelector));
    const seen = new WeakSet();
    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (active) {
        active.classList.remove("sp-hover");
        active.style.removeProperty("--sp-rx");
        active.style.removeProperty("--sp-ry");
      }
      active = null;
      bounds = null;
    };
    const draw = () => {
      frame = 0;
      if (!active || !bounds) return;
      const x = Math.max(-1, Math.min(1, (px - bounds.left) / Math.max(1, bounds.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, (py - bounds.top) / Math.max(1, bounds.height) * 2 - 1));
      active.style.setProperty("--sp-rx", (-y * 7).toFixed(2) + "deg");
      active.style.setProperty("--sp-ry", (x * 9).toFixed(2) + "deg");
    };
    const move = (e) => {
      if (reduced.matches || !fine.matches || e.pointerType === "touch") return;
      const target = e.target instanceof Element ? e.target.closest(tiltSelector) : null;
      if (target !== active) {
        reset();
        if (!target || !main.contains(target)) return;
        active = target;
        bounds = target.getBoundingClientRect();
        target.classList.add("sp-tilt", "sp-hover");
      }
      if (!active) return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const configure = () => {
      reset();
      observer?.disconnect();
      observer = null;
      if (reduced.matches) {
        targets.forEach((el) => el.classList.remove("sp-arrive"));
        return;
      }
      if (typeof IntersectionObserver === "undefined") return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting || seen.has(target)) return;
          observer?.unobserve(target);
          seen.add(target);
          if (!target.matches(":focus-within")) target.classList.add("sp-arrive");
        });
      }, { rootMargin: "0px 0px 80px 0px", threshold: 0 });
      targets.forEach((el) => { if (!seen.has(el)) observer.observe(el); });
    };
    tiles.forEach((el) => el.classList.add("sp-tilt"));
    configure();
    main.addEventListener("pointermove", move, { passive: true });
    main.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    reduced.addEventListener?.("change", configure);
    fine.addEventListener?.("change", reset);
    return () => {
      reset();
      observer?.disconnect();
      targets.forEach((el) => el.classList.remove("sp-arrive"));
      tiles.forEach((el) => el.classList.remove("sp-tilt", "sp-hover"));
      main.removeEventListener("pointermove", move);
      main.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      reduced.removeEventListener?.("change", configure);
      fine.removeEventListener?.("change", reset);
    };
  }, [pathname, ready]);
}

function Shell() {
  const [ready, finishLoader] = useReady();
  const { pathname } = useLocation();
  useSpatialMotion(pathname, ready);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Cursor />

      {!ready ? (
        <Loader onEnter={finishLoader} />
      ) : (
        <>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <ScrollProgress watch={pathname} />

          <div key={pathname} className="route-curtain" aria-hidden="true" />

          <Headermain />
          <main id="main" tabIndex={-1} key={pathname}>
            <AppRoutes />
          </main>
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Shell />
      <Analytics />
    </Router>
  );
}
