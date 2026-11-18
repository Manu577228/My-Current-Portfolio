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
import "./Loader.css";
import Assistant from "./Assistant";
import BrightFace, {
  preloadClips,
  unlockNova,
  disposeNova,
} from "./BrightFace";
import EnterGate from "./EnterGate";

const DURATION = 22000;
const FINALE = 3800;
const ENTER_DELAY = 6000;
const MIN_VIEW = 1500;
const EXIT_MS = 900;
const MAX_WAIT = 100000;

const HOLD_AT = 0.8;
const CREEP = 0.055;
const FADE_AT = 0.855;

const STATUS = [
  "initialising",
  "calibrating motion",
  "rendering identity",
  "access granted, tap to enter",
];
const LOGS = [
  "mount /dev/portfolio",
  "load motion capture",
  "resolve react typescript spring-boot django",
  "light up the stage",
  "sync to 118 bpm",
  "compile identity mesh",
  "verify checksum 0x9f3a21",
  "open session as guest",
];

const CURTAIN_HOLD = 700;
const CURTAIN_FADE = 900;
function dropCurtain() {
  const c = document.createElement("div");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText =
    "position:fixed;inset:0;z-index:2147483000;background:#000;opacity:1;pointer-events:none;transition:opacity " +
    CURTAIN_FADE +
    "ms ease";
  document.body.appendChild(c);
  setTimeout(() => {
    c.style.opacity = "0";
  }, CURTAIN_HOLD);
  setTimeout(
    () => {
      if (c.parentNode) c.parentNode.removeChild(c);
    },
    CURTAIN_HOLD + CURTAIN_FADE + 150,
  );
}

const TITLES = ["One developer", "Every layer of the stack", "No limits"];
const SCENES = [
  "01 / 03 · Access",
  "02 / 03 · The stack",
  "03 / 03 · The reveal",
];
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const Loader = ({
  duration = DURATION,
  finale = FINALE,
  name = "Manu Bharadwaj",
  onEnter,
  enterDelay = ENTER_DELAY,
}) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [leaving, setLeaving] = useState(false);
  const [started, setStarted] = useState(false);
  const [gateGone, setGateGone] = useState(false);
  const [inFinale, setInFinale] = useState(false);
  const [scene, setScene] = useState(-1);
  const digitRefs = useRef([]);
  const entered = useRef(false);
  const exitTimer = useRef(null);
  const pRef = useRef(0);
  const ampRef = useRef({
    clipIndex: -1,
    videoEnded: -1,
    finished: false,
    amp: 0,
  });

  useEffect(() => {
    preloadClips();
  }, []);

  useEffect(() => {
    const timers = [];
    const onClick = (e) => {
      const id = Date.now() + Math.random();
      setRipples((r) => [...r, { id, x: e.clientX, y: e.clientY }]);
      timers.push(
        setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 1200),
      );
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(
    () => () => {
      console.info(
        "[Loader] unmounted, Nova finished =",
        ampRef.current.finished,
      );
      clearTimeout(exitTimer.current);
      disposeNova();
    },
    [],
  );

  const handleEnter = () => {
    ampRef.current.gestureAt = performance.now();
    unlockNova();
    setStarted(true);
  };

  const skip = () => {
    if (entered.current) return;
    entered.current = true;
    const a = ampRef.current;
    a.skipped = true;
    a.finished = true;
    a.clipIndex = -1;
    a.needsSound = false;
    setLeaving(true);
    console.info("[Loader] skipped by visitor, opening site now");
    exitTimer.current = setTimeout(() => {
      dropCurtain();
      onEnter?.();
    }, EXIT_MS);
  };

  useEffect(() => {
    if (!started) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") skip();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [started]);

  useEffect(() => {
    if (!started) return undefined;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const shared = ampRef.current;
    const start = performance.now();
    let prev = start;
    let vt = 0;
    let finaleAt = 0;
    let finaleFrom = HOLD_AT;
    let raf;
    let lastN = -1;
    let lastStage = -1;
    let lastScene = -1;

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - prev, 100);
      prev = now;

      let p;
      let vis;
      if (reduce) {
        p = 1;
        vis = 1;
      } else if (!finaleAt) {
        vt += dt;
        if (!shared.finished && now - start > duration + MAX_WAIT)
          shared.finished = true;
        p =
          vt < duration
            ? ease(vt / duration) * HOLD_AT
            : HOLD_AT + CREEP * (1 - Math.exp(-(vt - duration) / 5000));
        vis = p;

        if (shared.finished) {
          finaleAt = now;
          finaleFrom = p;
          setInFinale(true);
        }
      } else {
        const f = clamp((now - finaleAt) / finale);
        p = finaleFrom + (1 - finaleFrom) * f;
        vis = FADE_AT + (1 - FADE_AT) * f;
      }

      pRef.current = vis;
      if (shared.clipIndex >= 0 && shared.clipIndex !== lastScene) {
        lastScene = shared.clipIndex;
        setScene(lastScene);
      }
      const n = Math.round(p * 100);
      if (n !== lastN) {
        lastN = n;
        setProgress(n);
        const s = String(n).padStart(3, "0");
        digitRefs.current.forEach((el, i) => {
          if (el) el.style.transform = `translateY(${-Number(s[i]) * 10}%)`;
        });
      }
      const st = n < 35 ? 0 : n < 75 ? 1 : n < 100 ? 2 : 3;
      if (st !== lastStage) {
        lastStage = st;
        setStage(st);
      }
      if (n >= 100 && !finaleAt) finaleAt = now;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, finale, started]);

  const ready = stage === 3;
  const titleIdx = inFinale ? -1 : scene;

  useEffect(() => {
    if (!ready) return undefined;
    let holdStart = 0;

    const go = () => {
      if (entered.current) return;
      entered.current = true;
      setLeaving(true);
      console.info("[Loader] Nova finished, name shown, opening site now");
      exitTimer.current = setTimeout(() => {
        dropCurtain();
        onEnter?.();
      }, EXIT_MS);
    };
    const poll = setInterval(() => {
      const now = performance.now();
      if (!holdStart && ampRef.current.finished) holdStart = now;
      if (holdStart && now - holdStart >= enterDelay) go();
    }, 150);
    const onUser = () => {
      const now = performance.now();
      if (now - (ampRef.current.gestureAt || -1e9) < 600) return;
      if (holdStart && now - holdStart >= MIN_VIEW) go();
    };
    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " ") onUser();
    };
    document.addEventListener("click", onUser);
    document.addEventListener("keydown", onKey);
    return () => {
      clearInterval(poll);
      document.removeEventListener("click", onUser);
      document.removeEventListener("keydown", onKey);
    };
  }, [ready, enterDelay]);

  const idx = Math.min(
    LOGS.length - 1,
    Math.floor((progress / 100) * LOGS.length),
  );

  return (
    <div
      className={`loader-container ld ${ready ? "is-ready" : ""} ${leaving ? "is-leaving" : ""}`}
      aria-label={`Loading ${name}`}
      data-scene={scene >= 0 ? scene : undefined}
    >
      {started && (
        <BrightFace
          pRef={pRef}
          ampRef={ampRef.current}
          name={name}
          scene={scene}
        />
      )}

      {started && (
        <>
          <div className="ld-vig" aria-hidden="true" />
          {!inFinale && scene >= 0 && (
            <div key={scene} className="ld-cut" aria-hidden="true" />
          )}
          <div className="ld-flare" aria-hidden="true" />
          <div className="ld-grain" aria-hidden="true" />
          <div className="ld-letter is-top" aria-hidden="true" />
          <div className="ld-letter is-bottom" aria-hidden="true" />
          <div className="ld-frame" aria-hidden="true" />
          <div className="ld-hud" aria-hidden="true">
            <span className="ld-hud-l">
              <i className="ld-rec" />
              Portfolio · Full-stack engineer
            </span>
            <span className="ld-hud-r">
              {inFinale ? "Identity" : SCENES[scene] || "Booting"}
            </span>
          </div>
          {!inFinale && titleIdx >= 0 && (
            <p key={titleIdx} className="ld-title" aria-hidden="true">
              {TITLES[titleIdx]}
            </p>
          )}
        </>
      )}

      {started && (
        <footer
          className="ld-console"
          role="status"
          aria-label="Loading progress"
        >
          {gateGone && !ready && !leaving && (
            <button
              type="button"
              className="ld-skip"
              onClick={skip}
              aria-label="Skip the intro and go to the home screen"
            >
              Skip intro
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 5 7 7-7 7" />
                <path d="m13 5 7 7-7 7" />
              </svg>
            </button>
          )}

          <div
            className="counter"
            role="img"
            aria-label={`${progress} percent`}
          >
            <div className="odo" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span className="odo-col" key={i}>
                  <span
                    className="odo-strip"
                    ref={(el) => (digitRefs.current[i] = el)}
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                      <b key={d}>{d}</b>
                    ))}
                  </span>
                </span>
              ))}
            </div>
            <small>%</small>
          </div>

          <div className="ld-mid">
            <p className="ld-ticker">
              <span className="ld-dim">{ready ? "[ ok ]" : "[ .. ]"}</span>
              <span className={ready ? "" : "ld-active"}>
                {ready ? "open session as guest" : LOGS[idx]}
              </span>
            </p>
            <div className="ld-bar" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </div>
            <span key={stage} className="ld-status">
              {STATUS[stage]}
            </span>
          </div>
        </footer>
      )}

      {!gateGone && (
        <EnterGate onEnter={handleEnter} onDone={() => setGateGone(true)} />
      )}

      {started && (
        <Assistant
          startDelay={1000}
          owner={name.split(" ")[0]}
          ampRef={ampRef.current}
        />
      )}

      {ripples.map((r) => (
        <span
          key={r.id}
          className="ld-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </div>
  );
};

export default Loader;
