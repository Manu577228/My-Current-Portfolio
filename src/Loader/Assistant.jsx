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

import { useEffect, useRef, useState } from "react";
import "./Assistant.css";

const CLIPS = 3;

const BARS = 34;
const SHAPE = Array.from({ length: BARS }, (_, i) =>
  Math.round(26 + 74 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.55 + 1))),
);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const DEFAULT_LINES = (owner) => [
  `Access granted. I'm Nova, ${owner}'s assistant.`,
  "React, Angular, Spring Boot, Django. He ships all of it.",
  "Enjoy the show, and watch me spell his name.",
];

const SpeakerIcon = ({ muted }) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M11 5 6 9H3v6h3l5 4V5z" />
    {muted ? (
      <path d="m16 9 5 6M21 9l-5 6" />
    ) : (
      <>
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 6a9 9 0 0 1 0 12" />
      </>
    )}
  </svg>
);

export default function Assistant({
  name = "Nova",
  owner = "Manu",
  script,
  startDelay = 900,
  ampRef,
}) {
  const localAmp = useRef({ clipIndex: -1 });
  const playback = ampRef || localAmp.current;
  const lines = (script || DEFAULT_LINES(owner))
    .map((line) => (typeof line === "string" ? line : line.text))
    .slice(0, CLIPS);

  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [finished, setFinished] = useState(false);
  const [wordIdx, setWordIdx] = useState(-1);
  const [prog, setProg] = useState(0);
  const [needsSound, setNeedsSound] = useState(false);
  const [muted, setMuted] = useState(false);

  const timer = useRef(null);
  const startedRef = useRef(false);
  const cancelled = useRef(false);
  const currentRef = useRef(-1);
  const wordsRef = useRef(0);
  const countRef = useRef(lines.length);
  countRef.current = lines.length;

  currentRef.current = current;
  const words = current >= 0 ? (lines[current] || "").split(" ") : [];
  wordsRef.current = words.length;

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  const begin = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    playback.finished = false;
    setStarted(true);
    setCurrent(0);
  };
  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(begin, 350);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const unlock = () => {
      if (!playback.needsSound) return;
      playback.gestureAt = performance.now();
      playback.setMuted?.(false);
    };
    const opts = { capture: true };
    const evs = ["pointerdown", "keydown", "touchend"];
    evs.forEach((e) => document.addEventListener(e, unlock, opts));
    return () =>
      evs.forEach((e) => document.removeEventListener(e, unlock, opts));
  }, []);

  useEffect(() => {
    let raf;
    const last = { w: -2, p: -1, ns: null, m: null, a: -1 };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = rootRef.current;
      const av = playback.amp || 0;
      if (el && Math.abs(av - last.a) > 0.04) {
        last.a = av;
        el.style.setProperty("--amp", av.toFixed(2));
      }

      const n = wordsRef.current;
      const dur = playback.duration || 0;
      const playing = playback.clipIndex >= 0 && dur > 0;
      const frac = playing ? clamp(playback.time / dur) : 0;
      let w = -1;
      if (playback.videoError || playback.videoEnded === currentRef.current)
        w = n;
      else if (frac > 0)
        w = Math.min(n - 1, Math.floor(clamp((frac - 0.03) / 0.9) * n));
      if (w !== last.w) {
        last.w = w;
        setWordIdx(w);
      }

      const cur = currentRef.current;
      const clipFrac = playback.videoEnded === cur ? 1 : frac;
      const p = playback.finished
        ? 1
        : Math.round(((Math.max(cur, 0) + clipFrac) / countRef.current) * 100) /
          100;
      if (p !== last.p) {
        last.p = p;
        setProg(p);
      }

      const ns = !!playback.needsSound;
      if (ns !== last.ns) {
        last.ns = ns;
        setNeedsSound(ns);
      }
      const m = !!playback.muted;
      if (m !== last.m) {
        last.m = m;
        setMuted(m);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const finish = () => {
    setFinished(true);
    setOpen(false);
    playback.clipIndex = -1;
    playback.needsSound = false;
    playback.finished = true;
  };

  useEffect(() => {
    if (!started || current < 0 || finished) return undefined;
    playback.clipIndex = current;
    playback.videoEnded = -1;
    playback.videoError = "";
    playback.time = 0;
    playback.duration = 0;
    let raf;
    let alive = true;
    let timeout;
    const next = (delay = 0) => {
      if (!alive) return;
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      timer.current = setTimeout(() => {
        if (cancelled.current) return;
        if (current + 1 < lines.length) setCurrent(current + 1);
        else finish();
      }, delay);
    };
    const poll = () => {
      if (!alive) return;
      if (playback.videoError) {
        console.warn("[Nova]", playback.videoError);
        next(1800 + (lines[current] || "").length * 45);
        return;
      }

      if (playback.videoEnded === current) {
        next(current + 1 < lines.length ? 0 : 1200);
        return;
      }
      raf = requestAnimationFrame(poll);
    };
    raf = requestAnimationFrame(poll);

    timeout = setTimeout(() => {
      console.warn("[Nova] video timed out");
      next(300);
    }, 60000);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      clearTimeout(timer.current);
    };
  }, [current, started, finished]);

  useEffect(() => {
    cancelled.current = false;
    return () => {
      cancelled.current = true;
      playback.clipIndex = -1;
      clearTimeout(timer.current);
    };
  }, []);

  const toggleMute = () => {
    if (performance.now() - (playback.gestureAt || -1e9) < 600) return;
    playback.setMuted?.(!playback.muted);
  };

  const at = finished ? BARS : Math.min(BARS - 1, Math.floor(prog * BARS));

  return (
    <aside
      ref={rootRef}
      className={`as ${open ? "is-open" : ""} ${started && !finished ? "is-live" : ""}`}
      aria-label={`${name}, assistant`}
    >
      <div className="as-meta">
        {started && !finished && (
          <span className="as-live" aria-hidden="true" />
        )}
        <span className="as-name">
          {name}
          {current >= 0
            ? ` ${String(current + 1).padStart(2, "0")}/${String(lines.length).padStart(2, "0")}`
            : ""}
        </span>
        <span className="as-dim">{owner}'s assistant</span>
        {!finished && (
          <button
            type="button"
            className="as-btn"
            onClick={toggleMute}
            aria-label={muted ? "Turn Nova sound on" : "Mute Nova"}
            aria-pressed={muted}
          >
            <SpeakerIcon muted={muted} />
          </button>
        )}
      </div>

      <p className="as-text">
        <span className="as-sr" aria-live="polite">
          {current >= 0 ? lines[current] : ""}
        </span>
        <span aria-hidden="true">
          {current < 0 ? (
            <span className="as-w is-up">Nova is joining...</span>
          ) : (
            <span key={current} className="as-line">
              {words.map((w, i) => (
                <span
                  key={`${current}-${i}`}
                  className={`as-w ${i < wordIdx ? "is-said" : i === wordIdx ? "is-now" : "is-up"}`}
                >
                  {w}{" "}
                </span>
              ))}
            </span>
          )}
        </span>
      </p>

      {needsSound && !finished && (
        <button type="button" className="as-sound">
          <SpeakerIcon muted /> Tap anywhere for sound
        </button>
      )}

      <div className="as-wv" aria-hidden="true">
        {SHAPE.map((h, i) => (
          <i
            key={i}
            className={i < at ? "is-on" : i === at && started ? "is-now" : ""}
            style={{ "--h": `${h}%` }}
          />
        ))}
      </div>
    </aside>
  );
}
