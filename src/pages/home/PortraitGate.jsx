import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { PiShuffle, PiSkipForward, PiSpeakerHigh } from "react-icons/pi";
import "./puzzle.css";

/* ------------------------------------------------------------------
   PortraitGate
   Hides the portrait behind a sliding-tile puzzle. When the board is
   solved, the portrait flies to the centre of the screen, plays
   public/audio/welcome.mp3 to introduce himself, then flies back
   and `children` (your TiltPortrait) takes over.
   ------------------------------------------------------------------ */

const STORAGE_KEY = "hx-portrait-unlocked";
// Set to false if you want every visitor to solve it on every page load.
const REMEMBER_FOR_SESSION = true;

// File location: public/audio/welcome.mp3
const AUDIO_SRC = "/audio/welcome.mp3";
const EASE = "cubic-bezier(.2, .8, .2, 1)";

const DEFAULT_MODE = "easy"; // what visitors see first

const MODES = {
  easy: { n: 2, label: "Easy", hint: "2 × 2", shuffle: 7 },
  medium: { n: 3, label: "Medium", hint: "3 × 3", shuffle: 90 },
  hard: { n: 4, label: "Hard", hint: "4 × 4", shuffle: 240 },
};

const isSolved = (tiles) => tiles.every((t, i) => t === i);

/* Shuffle by playing random legal moves backwards from the solved
   board, so every puzzle is guaranteed to be solvable. */
const makeBoard = (n, steps) => {
  const total = n * n;
  let tiles;
  do {
    tiles = Array.from({ length: total }, (_, i) => i);
    let blank = total - 1;
    let prev = -1;
    for (let s = 0; s < steps; s++) {
      const r = Math.floor(blank / n);
      const c = blank % n;
      const opts = [];
      if (r > 0) opts.push(blank - n);
      if (r < n - 1) opts.push(blank + n);
      if (c > 0) opts.push(blank - 1);
      if (c < n - 1) opts.push(blank + 1);
      const choices = opts.filter((o) => o !== prev);
      const next = choices[Math.floor(Math.random() * choices.length)];
      [tiles[blank], tiles[next]] = [tiles[next], tiles[blank]];
      prev = blank;
      blank = next;
    }
  } while (isSolved(tiles));
  return tiles;
};

const readUnlocked = () => {
  if (!REMEMBER_FOR_SESSION) return false;
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

const fmt = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const LockIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="hx-pz-lock">
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d={open ? "M8.5 11V8a3.5 3.5 0 0 1 6.8-1.2" : "M8.5 11V8a3.5 3.5 0 0 1 7 0v3"} />
  </svg>
);

/* ------------------------------------------------------------------
   IntroStage
   The portrait flies from the solved board to the centre of the
   screen, the welcome audio plays, then it flies back home.
   (Class names use the `hx-intro` prefix so they never clash with
   the Role Drum's `hx-stage` in Home.css.)
   ------------------------------------------------------------------ */
const IntroStage = ({ src, ratio, anchorRef, audioRef, name, tagline, onDone }) => {
  const cardRef = useRef(null);
  const backRef = useRef(null);
  const barRef = useRef(null);
  const readyRef = useRef(false);
  const closing = useRef(false);
  const readyAt = useRef(0);
  const errTimer = useRef(0);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  // The overlay lives in <body>, so copy the page's resolved colours onto it.
  const [theme] = useState(() => {
    const cs = getComputedStyle(anchorRef.current);
    return {
      "--ink": cs.getPropertyValue("--ink").trim() || "#f4f4f4",
      "--paper": cs.getPropertyValue("--paper").trim() || "#0a0a0a",
      "--shelf": cs.getPropertyValue("--shelf").trim() || "#ff5a7a",
    };
  });

  const calm =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const delta = (from, to) => ({
    dx: from.left + from.width / 2 - (to.left + to.width / 2),
    dy: from.top + from.height / 2 - (to.top + to.height / 2),
    s: to.width ? from.width / to.width : 1,
  });

  /* Fly in: from the board's rectangle to the centre. */
  useLayoutEffect(() => {
    const el = cardRef.current;
    const from = anchorRef.current.getBoundingClientRect();
    const { dx, dy, s } = delta(from, el.getBoundingClientRect());

    const fly = el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${s})` },
        { transform: "translate(0, 0) scale(1)" },
      ],
      { duration: calm ? 1 : 900, easing: EASE, fill: "both" }
    );
    backRef.current.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: calm ? 1 : 600,
      fill: "both",
    });
    fly.finished
      .then(() => {
        readyRef.current = true;
        readyAt.current = performance.now();
        setReady(true);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Fly back home, then hand over to the real portrait. */
  const finish = useCallback((why = "skip") => {
    if (closing.current || !readyRef.current || !cardRef.current) return;
    // Only the visitor (Skip, Esc) or the real end of the audio closes the stage.
    // Anything automatic has to wait until the portrait has been on screen a moment,
    // so the intro can never flash open and shut.
    const byVisitor = why === "skip" || why === "escape";
    if (!byVisitor && performance.now() - readyAt.current < 1500) return;
    // eslint-disable-next-line no-console
    console.info("[Intro] closing:", why);
    closing.current = true;
    clearTimeout(errTimer.current);

    const a = audioRef.current;
    if (a) a.pause();
    setPlaying(false);

    const el = cardRef.current;
    const { dx, dy, s } = delta(
      anchorRef.current.getBoundingClientRect(),
      el.getBoundingClientRect()
    );
    const back = el.animate(
      [
        { transform: "translate(0, 0) scale(1)" },
        { transform: `translate(${dx}px, ${dy}px) scale(${s})` },
      ],
      { duration: calm ? 1 : 800, easing: EASE, fill: "both" }
    );
    backRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: calm ? 1 : 700,
      fill: "both",
    });
    back.finished.then(onDone).catch(onDone);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onDone]);

  /* The only place audio becomes audible.
     On phones a failed play() must NEVER close the stage: it just shows the
     "Tap to hear me" button, and that tap is a real gesture so it works. */
  const start = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    setFailed(false);
    if (a.error) {
      try { a.load(); } catch (e) { /* ignore */ }
    }
    try { a.currentTime = 0; } catch (e) { /* metadata not ready yet */ }
    a.muted = false;
    a.volume = 1;

    const attempt = (retry) => {
      const p = a.play();
      if (p && p.then) {
        p.then(() => setBlocked(false)).catch((err) => {
          // "interrupted by pause/load" happens on mobile when the silent
          // unlock play is still settling: try once more, then ask for a tap.
          if (err && err.name === "AbortError" && retry) {
            setTimeout(() => attempt(false), 250);
            return;
          }
          setBlocked(true);
        });
      }
    };
    attempt(true);
  }, [audioRef]);

  /* Once the portrait has landed in the centre, start talking.
     The stage never closes because of an error or a play() that was refused:
     it shows "Tap to hear me" instead. It only closes when the audio has really
     been heard to the end, or when the visitor skips. */
  useEffect(() => {
    if (!ready) return undefined;
    const a = audioRef.current;
    if (!a) {
      // no audio element at all: keep the card up long enough to read it
      const t = setTimeout(() => finish("no-audio"), 6000);
      return () => clearTimeout(t);
    }
    const touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onPlaying = () => {
      clearTimeout(errTimer.current);
      setBlocked(false);
      setFailed(false);
    };
    const onEnd = () => {
      const d = a.duration || 0;
      const heard = a.currentTime || 0;
      if (d > 0 && heard > 1.5 && heard >= d - 0.8) {
        setTimeout(() => finish("ended"), 900); // a short beat after the last word
      } else {
        // "ended" without really playing: do not close, let the visitor retry
        // eslint-disable-next-line no-console
        console.warn("[Intro] audio ended before it really played", { heard, d });
        setBlocked(true);
      }
    };
    const onErr = () => {
      // eslint-disable-next-line no-console
      console.warn("[Intro] audio error", a.error && a.error.code);
      setBlocked(true);
      setFailed(true);
      // Desktop: a missing file should not hang the stage forever, but give it time.
      // Phones: stay open, an audio error there is often temporary and a tap retries.
      if (!touch) {
        clearTimeout(errTimer.current);
        errTimer.current = setTimeout(() => finish("audio-error"), 6000);
      }
    };
    const onTime = () => {
      if (barRef.current && a.duration) {
        barRef.current.style.transform = `scaleX(${Math.min(1, a.currentTime / a.duration)})`;
      }
    };
    a.addEventListener("play", onPlay);
    a.addEventListener("playing", onPlaying);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onEnd);
    a.addEventListener("error", onErr);
    a.addEventListener("timeupdate", onTime);
    start();
    return () => {
      clearTimeout(errTimer.current);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("playing", onPlaying);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onEnd);
      a.removeEventListener("error", onErr);
      a.removeEventListener("timeupdate", onTime);
    };
  }, [ready, audioRef, finish, start]);

  /* Esc skips; page scroll is locked while the portrait is on stage. */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && finish("escape");
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [finish]);

  return createPortal(
    <div
      className={`hx-intro${ready ? " is-ready" : ""}${playing ? " is-playing" : ""}`}
      style={theme}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction"
      onPointerDown={(e) => {
        if (blocked && !(e.target.closest && e.target.closest(".hx-intro-btn"))) start();
      }}
    >
      <div className="hx-intro-back" ref={backRef} />
      <div className="hx-intro-inner">
        <div className="hx-intro-card" ref={cardRef} style={{ "--ratio": ratio }}>
          <span className="hx-intro-ring" aria-hidden="true" />
          <img src={src} alt="" />
        </div>

        <div className="hx-intro-cap">
          <p className="hx-intro-hello">Hi, I’m {name}</p>
          {tagline && <p className="hx-intro-role">{tagline}</p>}

          <div className="hx-intro-bars" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
          <div className="hx-intro-line" aria-hidden="true">
            <i ref={barRef} />
          </div>

          {failed && (
            <p className="hx-intro-note">The audio could not load. Tap the button to retry, or skip.</p>
          )}

          <div className="hx-intro-actions">
            {blocked && (
              <button type="button" className="hx-intro-btn is-solid" onClick={start}>
                <PiSpeakerHigh aria-hidden="true" />
                Tap to hear me
              </button>
            )}
            <button type="button" className="hx-intro-btn" onClick={() => finish("skip")} autoFocus>
              <PiSkipForward aria-hidden="true" />
              Skip
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

/* ------------------------------------------------------------------ */

const PortraitGate = ({ src, children, name = "", tagline = "" }) => {
  const [unlocked, setUnlocked] = useState(readUnlocked);
  const [mode, setMode] = useState(DEFAULT_MODE);
  const [tiles, setTiles] = useState(() =>
    makeBoard(MODES[DEFAULT_MODE].n, MODES[DEFAULT_MODE].shuffle)
  );
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState("playing"); // "playing" | "won"
  const [phase, setPhase] = useState("solve"); // "solve" | "intro"
  const [ratio, setRatio] = useState(0.8); // width / height of the photo
  const boardRef = useRef(null);
  const audioRef = useRef(null);
  const primed = useRef(false);
  const landed = useRef(false);

  const { n } = MODES[mode];
  const total = n * n;
  const blankId = total - 1;

  // Match the board's shape to the photo so slices never distort.
  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.onload = () => setRatio(img.naturalWidth / img.naturalHeight || 1);
    img.onerror = () => setRatio(1);
    img.src = src;
  }, [src]);

  // Load the welcome audio up front so it is ready when the puzzle is solved.
  // The guard pauses any audible playback that starts before the intro.
  useEffect(() => {
    if (unlocked) return;
    const a = new Audio(AUDIO_SRC);
    a.preload = "auto";
    const guard = () => {
      if (!landed.current && !a.muted && a.volume > 0) a.pause();
    };
    a.addEventListener("play", guard);
    audioRef.current = a;
    return () => {
      a.removeEventListener("play", guard);
      a.pause();
      audioRef.current = null;
    };
  }, [unlocked]);

  // Browsers (Safari especially) only allow audio after a tap. The first
  // tile move is a tap, so use it to silently unlock the audio element.
  // It never un-mutes: only the intro's start() makes sound.
  const prime = () => {
    const a = audioRef.current;
    if (!a || primed.current) return;
    primed.current = true;
    a.muted = true;
    a.volume = 0;
    const p = a.play();
    if (p && p.then) {
      p.then(() => {
        if (!landed.current) {
          a.pause();
          a.currentTime = 0;
        }
      }).catch(() => {
        primed.current = false; // not allowed yet: the next tap tries again
      });
    }
  };

  // Unlock the audio on the visitor's very first touch anywhere on the page, not only on a
  // tile, so phones have the audio ready well before the puzzle is solved.
  useEffect(() => {
    if (unlocked) return undefined;
    const on = () => prime();
    const evs = ["pointerdown", "touchend", "click"];
    evs.forEach((ev) => document.addEventListener(ev, on, { capture: true, passive: true }));
    return () => evs.forEach((ev) => document.removeEventListener(ev, on, { capture: true }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);

  // Timer starts on the first move.
  useEffect(() => {
    if (!started || status !== "playing") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [started, status]);

  // After the win animation, bring the portrait on stage.
  useEffect(() => {
    if (status !== "won") return;
    const id = setTimeout(() => {
      if (REMEMBER_FOR_SESSION) {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* storage can be blocked; that is fine */
        }
      }
      landed.current = true;
      setPhase("intro");
    }, 2000);
    return () => clearTimeout(id);
  }, [status]);

  const reset = useCallback((m) => {
    setTiles(makeBoard(MODES[m].n, MODES[m].shuffle));
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setStatus("playing");
  }, []);

  const chooseMode = (m) => {
    if (m === mode || status === "won") return;
    setMode(m);
    reset(m);
  };

  /* Click a tile: slides it, and every tile between it and the gap,
     as long as they share a row or column with the gap. */
  const moveAt = (pos) => {
    if (status !== "playing") return;
    const b = tiles.indexOf(blankId);
    if (pos === b) return;
    const sameRow = Math.floor(pos / n) === Math.floor(b / n);
    const sameCol = pos % n === b % n;
    if (!sameRow && !sameCol) return;

    prime();

    const dir = sameRow ? (pos > b ? 1 : -1) : pos > b ? n : -n;
    const next = tiles.slice();
    for (let i = b; i !== pos; i += dir) next[i] = next[i + dir];
    next[pos] = blankId;

    setTiles(next);
    setMoves((m) => m + 1);
    setStarted(true);
    if (isSolved(next)) setStatus("won");
  };

  const onKeyDown = (e) => {
    const b = tiles.indexOf(blankId);
    const r = Math.floor(b / n);
    const c = b % n;
    let target = -1;
    // Arrow keys move the tile *into* the gap from that side.
    if (e.key === "ArrowUp" && r < n - 1) target = b + n;
    if (e.key === "ArrowDown" && r > 0) target = b - n;
    if (e.key === "ArrowLeft" && c < n - 1) target = b + 1;
    if (e.key === "ArrowRight" && c > 0) target = b - 1;
    if (target < 0) return;
    e.preventDefault();
    moveAt(target);
  };

  const finishIntro = useCallback(() => setUnlocked(true), []);

  if (unlocked) {
    // Came here by solving the puzzle: show the portrait instantly.
    return landed.current ? <div className="hx-landed">{children}</div> : children;
  }

  const won = status === "won";
  const away = phase === "intro";
  const blankPos = tiles.indexOf(blankId);
  const correct = tiles.filter((t, i) => t === i && t !== blankId).length;

  return (
    <div className="hx-art hx-rise is-puzzle" style={{ "--n": 2, "--ratio": ratio }}>
      <div className={`hx-pz${won ? " is-won" : ""}${away ? " is-away" : ""}`}>
        <div className="hx-pz-top">
          <span className="hx-pz-status" aria-live="polite">
            <LockIcon open={won} />
            {won ? "Unlocked" : "Portrait locked"}
          </span>

          <div className="hx-pz-modes" role="radiogroup" aria-label="Difficulty">
            {Object.entries(MODES).map(([key, m]) => (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={mode === key}
                className={mode === key ? "is-on" : ""}
                onClick={() => chooseMode(key)}
              >
                {m.label}
                <small>{m.hint}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="hx-pz-board">
          <div
            className="hx-pz-grid"
            ref={boardRef}
            tabIndex={0}
            role="group"
            aria-label={`Sliding puzzle, ${n} by ${n}. Use the arrow keys or tap tiles to slide them.`}
            onKeyDown={onKeyDown}
            style={{ "--n": n }}
          >
            {Array.from({ length: total - 1 }, (_, id) => {
              const pos = tiles.indexOf(id);
              const x = pos % n;
              const y = Math.floor(pos / n);
              const homeX = id % n;
              const homeY = Math.floor(id / n);
              const inLine =
                !won &&
                (Math.floor(pos / n) === Math.floor(blankPos / n) ||
                  pos % n === blankPos % n);
              const placed = pos === id;
              return (
                <button
                  key={id}
                  type="button"
                  tabIndex={-1}
                  className={`hx-pz-tile${inLine ? " is-movable" : ""}${placed ? " is-placed" : ""}`}
                  style={{ "--x": x, "--y": y }}
                  onClick={() => moveAt(pos)}
                  aria-label={`Tile ${id + 1}${placed ? ", in place" : ""}`}
                >
                  <span className="hx-pz-in">
                    <span
                      className="hx-pz-img"
                      style={{
                        backgroundImage: `url("${src}")`,
                        backgroundSize: `${n * 100}% ${n * 100}%`,
                        backgroundPosition: `${(homeX / (n - 1)) * 100}% ${(homeY / (n - 1)) * 100}%`,
                      }}
                    />
                    <span className={`hx-pz-num${id % 2 ? "" : " is-outline"}`}>{id + 1}</span>
                    <i className="hx-pz-dot" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hx-pz-foot">
          <span className="hx-pz-stat">
            <em>Moves</em> {moves}
          </span>
          <span className="hx-pz-stat">
            <em>Time</em> {fmt(seconds)}
          </span>
          <span className="hx-pz-stat">
            <em>In place</em> {correct}/{total - 1}
          </span>
          <div className="hx-pz-actions">
            <button
              type="button"
              className="hx-pz-shuffle"
              onClick={() => reset(mode)}
              disabled={won}
            >
              <PiShuffle aria-hidden="true" />
              Reshuffle
            </button>
          </div>
        </div>

        <p className="hx-pz-tip">
          Slide the tiles back into order, 1 to {total - 1}, to reveal the photo. Tap a tile, or
          focus the board and use the arrow keys.
        </p>
      </div>

      {away && (
        <IntroStage
          src={src}
          ratio={ratio}
          anchorRef={boardRef}
          audioRef={audioRef}
          name={name}
          tagline={tagline}
          onDone={finishIntro}
        />
      )}
    </div>
  );
};

export default PortraitGate;