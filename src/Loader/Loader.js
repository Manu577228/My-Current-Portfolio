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

const SCENE_NAMES = ["Access", "The stack", "The reveal"];
const NODES = ["Boot", "Stack", "Identity", "Ready"];
const EQ = [0.55, 0.9, 0.7, 1, 0.6, 0.85, 0.5, 0.95, 0.65];
const pad2 = (n) => String(n).padStart(2, "0");
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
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
  const rootRef = useRef(null);
  const tcRef = useRef(null);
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
    let lastAmp = -1;
    let lastTc = "";

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const root = rootRef.current;
      if (root) {
        const av = shared.amp || 0;
        if (Math.abs(av - lastAmp) > 0.012) {
          lastAmp = av;
          root.style.setProperty("--amp", av.toFixed(2));
        }
        if (tcRef.current) {
          const sec = Math.max(0, (now - start) / 1000);
          const str = `T+${pad2(Math.floor(sec / 60))}:${pad2(Math.floor(sec) % 60)}.${Math.floor((sec * 10) % 10)}`;
          if (str !== lastTc) {
            lastTc = str;
            tcRef.current.textContent = str;
          }
        }
      }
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
  const shown = ready ? LOGS.length : idx + 1;
  const logFrom = Math.max(0, shown - 6);
  const logLines = LOGS.slice(logFrom, shown);
  const routeNow = ready ? 3 : inFinale ? 2 : Math.max(0, scene);
  const pill = ready
    ? "Ready"
    : inFinale
      ? "Identity"
      : SCENE_NAMES[scene] || "Booting";

  return (
    <div
      ref={rootRef}
      className={`loader-container ld ${ready ? "is-ready" : ""} ${leaving ? "is-leaving" : ""}`}
      aria-label={`Loading ${name}`}
    >
      {started && (
        <BrightFace
          pRef={pRef}
          ampRef={ampRef.current}
          name={name}
          status={inFinale ? "Verified" : "Transmitting"}
        />
      )}

      {started && (
        <>
          <div className="ld-bg" aria-hidden="true" />
          <div className="ld-sweep" aria-hidden="true" />
          <div className="ld-vig" aria-hidden="true" />

          <aside className="ld-log" aria-hidden="true">
            <p className="pn-h">
              <i /> System log
            </p>
            <ul>
              {logLines.map((l, i) => {
                const n = logFrom + i;
                const last = n === shown - 1 && !ready;
                return (
                  <li key={n}>
                    <span className="lg-i">{pad2(n + 1)}</span>
                    <span className="lg-t">{l}</span>
                    <i className="lg-d" />
                    <span className="lg-v">{last ? ".." : "ok"}</span>
                  </li>
                );
              })}
              <li className="lg-cur">
                <span className="lg-i">&gt;</span>
                <span className="lg-caret" />
              </li>
            </ul>
          </aside>

          <aside className="ld-pay" aria-hidden="true">
            <p className="pn-h">
              <i /> Identity
            </p>
            <div className="counter">
              <div className="odo">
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
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{name}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>Full-stack engineer</dd>
              </div>
              <div>
                <dt>Session</dt>
                <dd>guest</dd>
              </div>
              <div>
                <dt>Chk</dt>
                <dd>0x9F3A21</dd>
              </div>
            </dl>
            <span className="ld-eq" aria-hidden="true">
              {EQ.map((k, i) => (
                <i key={i} style={{ "--k": k }} />
              ))}
            </span>
          </aside>

          <header className="ld-top">
            <span className="top-brand">
              <i aria-hidden="true" />
              Portfolio // Boot
            </span>
            <span className="top-ch" aria-hidden="true">
              CH NV-0001
            </span>
            <span className="top-sp" />
            <span className="top-pc" aria-hidden="true">
              {progress}%
            </span>
            <span className="top-st" aria-hidden="true">
              {pill}
            </span>
            <span className="top-tc" ref={tcRef} aria-hidden="true">
              T+00:00.0
            </span>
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
          </header>

          <footer
            className="ld-foot"
            role="status"
            aria-label={`Loading progress ${progress} percent`}
          >
            <span key={stage} className="ld-status">
              {STATUS[stage]}
            </span>
            <ol className="ld-route" aria-hidden="true">
              {NODES.map((label, i) => (
                <li
                  key={label}
                  className={
                    routeNow > i ? "is-done" : routeNow === i ? "is-now" : ""
                  }
                >
                  <i />
                  <span>{label}</span>
                </li>
              ))}
            </ol>
          </footer>
          <div
            className="ld-prog"
            aria-hidden="true"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </>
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
