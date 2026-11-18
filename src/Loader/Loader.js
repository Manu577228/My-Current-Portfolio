import React, { useEffect, useRef, useState } from "react";
import "./Loader.css";
import Assistant from "./Assistant";
import BrightFace, { preloadClips, unlockNova, disposeNova } from "./BrightFace";
import EnterGate from "./EnterGate";

/*
  TIMING (all in ms). The loader is driven by Nova's script, not by a fixed clock:

    1. RUN      the counter climbs to ~80% over DURATION, then creeps slowly toward 85%
                and WAITS there until Nova has finished her last line.
    2. FINALE   once she is done: the face fades to black, a moment of darkness, then the name
                is built from particles (FINALE is the total length of this whole sequence).
    3. HOLD     the finished name stays on screen for ENTER_DELAY.
    4. LEAVE    the whole screen fades out (EXIT_MS), then onEnter() opens the site.

  SKIP: the "Skip intro" button (or the Escape key) stops Nova immediately and goes straight to
  step 4, so the visitor lands on the home screen.
*/
const DURATION = 22000; // minimum length of the main run (Nova starts about 1.6s in)
const FINALE = 3800; // face fade + short darkness + particle name (kept short on purpose)
const ENTER_DELAY = 6000; // how long the finished name stays before the site opens by itself
const MIN_VIEW = 1500; // a tap or key press cannot skip the name before it has been visible this long
const EXIT_MS = 900; // everything fades to black (keep in step with .is-leaving in Loader.css)
const MAX_WAIT = 100000; // safety net: never wait on Nova forever if a video fails to report back

const HOLD_AT = 0.8; // where the main run ends
const CREEP = 0.055; // how far it may drift past HOLD_AT while waiting (stays under 0.86)
const FADE_AT = 0.855; // visual timeline: where the face starts to fade (same number as BrightFace.jsx)

const STATUS = ["initialising", "calibrating motion", "rendering identity", "access granted, tap to enter"];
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
// After the loader fades to black, a plain black curtain stays on screen on its own (it is not
// part of React, so it survives the loader being removed). It covers whatever the page behind
// shows while the home screen mounts, then fades away. Raise CURTAIN_HOLD if anything still flashes.
const CURTAIN_HOLD = 700; // ms the screen stays black after the loader is gone
const CURTAIN_FADE = 900; // ms the black takes to fade into the home screen
function dropCurtain() {
  const c = document.createElement("div");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:#000;opacity:1;pointer-events:none;transition:opacity " + CURTAIN_FADE + "ms ease";
  document.body.appendChild(c);
  setTimeout(() => { c.style.opacity = "0"; }, CURTAIN_HOLD);
  setTimeout(() => { if (c.parentNode) c.parentNode.removeChild(c); }, CURTAIN_HOLD + CURTAIN_FADE + 150);
}

// trailer title cards, shown one after another while Nova speaks
const TITLES = ["One developer", "Every layer of the stack", "No limits"];
const SCENES = ["01 / 03 · Access", "02 / 03 · The stack", "03 / 03 · The reveal"];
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
  const [started, setStarted] = useState(false); // false = gate screen, nothing plays yet
  const [gateGone, setGateGone] = useState(false);
  const [inFinale, setInFinale] = useState(false);
  const [scene, setScene] = useState(-1); // which Nova line is on: 0, 1, 2
  const digitRefs = useRef([]);
  const entered = useRef(false);
  const exitTimer = useRef(null);
  const pRef = useRef(0);
  const ampRef = useRef({ clipIndex: -1, videoEnded: -1, finished: false, amp: 0 });

  // download Nova's clips while the gate screen is showing
  useEffect(() => { preloadClips(); }, []);

  // ripple on every click
  useEffect(() => {
    const timers = [];
    const onClick = (e) => {
      const id = Date.now() + Math.random();
      setRipples((r) => [...r, { id, x: e.clientX, y: e.clientY }]);
      timers.push(setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 1200));
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
    };
  }, []);

  // on unmount: stop all sound and free the videos
  useEffect(() => () => {
    console.info('[Loader] unmounted, Nova finished =', ampRef.current.finished);
    clearTimeout(exitTimer.current);
    disposeNova();
  }, []);

  // the click on "Enter Portfolio" is the user gesture that lets Nova's video play with sound
  const handleEnter = () => {
    ampRef.current.gestureAt = performance.now();
    unlockNova();
    setStarted(true);
  };

  // SKIP: stop Nova, skip the name, fade out and open the site right away
  const skip = () => {
    if (entered.current) return;
    entered.current = true;
    const a = ampRef.current;
    a.skipped = true;
    a.finished = true;
    a.clipIndex = -1;
    a.needsSound = false;
    setLeaving(true);
    console.info('[Loader] skipped by visitor, opening site now');
    exitTimer.current = setTimeout(() => { dropCurtain(); onEnter?.(); }, EXIT_MS);
  };

  useEffect(() => {
    if (!started) return undefined;
    const onKey = (e) => { if (e.key === "Escape") skip(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started]);

  // counter + stages (waits for the Enter Portfolio click)
  useEffect(() => {
    if (!started) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
        if (!shared.finished && now - start > duration + MAX_WAIT) shared.finished = true;
        p = vt < duration
          ? ease(vt / duration) * HOLD_AT
          : HOLD_AT + CREEP * (1 - Math.exp(-(vt - duration) / 5000));
        vis = p;
        // Nova is done: start the finale straight away, no more waiting for the clock
        if (shared.finished) {
          finaleAt = now;
          finaleFrom = p;
          setInFinale(true);
        }
      } else {
        const f = clamp((now - finaleAt) / finale);
        p = finaleFrom + (1 - finaleFrom) * f; // the counter
        vis = FADE_AT + (1 - FADE_AT) * f; // what the face and the particles follow
      }

      pRef.current = vis;
      if (shared.clipIndex >= 0 && shared.clipIndex !== lastScene) { lastScene = shared.clipIndex; setScene(lastScene); }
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
  const titleIdx = inFinale ? -1 : scene; // one title card per scene

  // The name is on screen. The site opens by itself after ENTER_DELAY, or sooner on a tap / key press.
  useEffect(() => {
    if (!ready) return undefined;
    let holdStart = 0;

    const go = () => {
      if (entered.current) return;
      entered.current = true;
      setLeaving(true);
      console.info('[Loader] Nova finished, name shown, opening site now');
      exitTimer.current = setTimeout(() => { dropCurtain(); onEnter?.(); }, EXIT_MS);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, enterDelay]);

  const idx = Math.min(LOGS.length - 1, Math.floor((progress / 100) * LOGS.length));

  return (
    <div
      className={`loader-container ld ${ready ? "is-ready" : ""} ${leaving ? "is-leaving" : ""}`}
      aria-label={`Loading ${name}`}
      data-scene={scene >= 0 ? scene : undefined}
    >
      {started && <BrightFace pRef={pRef} ampRef={ampRef.current} name={name} scene={scene} />}

      {started && <>
        <div className="ld-vig" aria-hidden="true" />
        {!inFinale && scene >= 0 && <div key={scene} className="ld-cut" aria-hidden="true" />}
        <div className="ld-flare" aria-hidden="true" />
        <div className="ld-grain" aria-hidden="true" />
        <div className="ld-letter is-top" aria-hidden="true" />
        <div className="ld-letter is-bottom" aria-hidden="true" />
        <div className="ld-frame" aria-hidden="true" />
        <div className="ld-hud" aria-hidden="true">
          <span className="ld-hud-l"><i className="ld-rec" />Portfolio · Full-stack engineer</span>
          <span className="ld-hud-r">{inFinale ? "Identity" : SCENES[scene] || "Booting"}</span>
        </div>
        {!inFinale && titleIdx >= 0 &&
          <p key={titleIdx} className="ld-title" aria-hidden="true">{TITLES[titleIdx]}</p>}
      </>}

      {started && <footer className="ld-console" role="status" aria-label="Loading progress">
        {gateGone && !ready && !leaving &&
          <button type="button" className="ld-skip" onClick={skip} aria-label="Skip the intro and go to the home screen">
            Skip intro
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
              strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 5 7 7-7 7" /><path d="m13 5 7 7-7 7" />
            </svg>
          </button>}

        <div className="counter" role="img" aria-label={`${progress} percent`}>
          <div className="odo" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span className="odo-col" key={i}>
                <span className="odo-strip" ref={(el) => (digitRefs.current[i] = el)}>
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
            <span className={ready ? "" : "ld-active"}>{ready ? "open session as guest" : LOGS[idx]}</span>
          </p>
          <div className="ld-bar" aria-hidden="true">
            <i style={{ width: `${progress}%` }} />
          </div>
          <span key={stage} className="ld-status">{STATUS[stage]}</span>
        </div>
      </footer>}

      {!gateGone && <EnterGate onEnter={handleEnter} onDone={() => setGateGone(true)} />}

      {started && <Assistant startDelay={1000} owner={name.split(" ")[0]} ampRef={ampRef.current} />}

      {ripples.map((r) => (
        <span key={r.id} className="ld-ripple" style={{ left: r.x, top: r.y }} />
      ))}
    </div>
  );
};

export default Loader;
