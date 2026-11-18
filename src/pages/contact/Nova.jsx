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
import { createPortal } from "react-dom";
import "./Nova.css";
import {
  getNovaVideo,
  novaClip,
  unlockNovaVideo,
  makeFacePainter,
} from "./novaVideo";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const LINES = [
  "Hi! I'm Nova, Manu's personal assistant.",
  "Thanks! Your message landed safely.",
  "I'm informing Manu about it right now. He'll reply to the email you gave me.",
  "Until then, relax. I've got this.",
];

const STEPS = ["Message sent", "Informing Manu", "In his inbox"];
const EQ = [0.7, 1, 0.55, 0.9, 0.6];
const RAYS = 16;
const SLATE_MS = 4600;
const BEAT_MS = 2800;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const unlockNovaAudio = () => unlockNovaVideo();

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const detectLite = () => {
  try {
    const n = navigator;
    const c = n.connection;
    return !!(
      (n.hardwareConcurrency && n.hardwareConcurrency <= 4) ||
      (n.deviceMemory && n.deviceMemory <= 4) ||
      (c && c.saveData)
    );
  } catch (e) {
    return false;
  }
};

const makeId = () => {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 8; i++) s += c[Math.floor(Math.random() * c.length)];
  return `NV-${s.slice(0, 4)}-${s.slice(4)}`;
};

// film timecode HH:MM:SS:FF at 24 fps, starting at 01:00:00:00 like a real reel
const timecode = (sec) => {
  const t = Math.floor(sec);
  const f = Math.floor((sec - t) * 24);
  const p = (n) => String(n).padStart(2, "0");
  const total = t + 3600;
  return `${p(Math.floor(total / 3600))}:${p(Math.floor(total / 60) % 60)}:${p(total % 60)}:${p(f)}`;
};

// thin threads of light that rise like data in transit (fixed values, so every render is the same)
const THREADS = Array.from({ length: RAYS }, (_, i) => ({
  x: (i * 29 + 7) % 100,
  h: 14 + ((i * 11) % 22),
  d: 9 + ((i * 5) % 9),
  t: -((i * 3.7) % 14),
  w: i % 4 === 0 ? 2 : 1,
}));

export const Nova = ({ onClose, name, message, topic }) => {
  const rootRef = useRef(null);
  const cvRef = useRef(null);
  const ghostRef = useRef(null);
  const holderRef = useRef(null);
  const closeBtn = useRef(null);
  const tcRef = useRef(null);
  const leaveAt = useRef(0);
  const closeTimer = useRef(null);
  const mutedRef = useRef(false);
  const soundBlocked = useRef(false); // the browser refused sound: playing muted until the first tap
  const sync = useRef({ i: -1, kind: "video", t0: 0, ms: 0, ended: false });
  const vis = useRef({ t0: 0, stop: 0 });
  const [reduced] = useState(prefersReduced);
  const [lite0] = useState(detectLite);
  const [pass] = useState(() => {
    const d = new Date();
    const h = d.getHours();
    return {
      id: makeId(),
      time: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      tod: h >= 19 || h < 6 ? "NIGHT" : "DAY",
    };
  });
  const [muted, setMuted] = useState(false);
  const [needsSound, setNeedsSound] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [wordIdx, setWordIdx] = useState(-1);
  const [stage, setStage] = useState(0);
  const [beat, setBeat] = useState(false);
  // slate -> show -> done
  const [phase, setPhase] = useState(() =>
    prefersReduced() ? "done" : "slate",
  );
  const [leaving, setLeaving] = useState(false);

  const slug = `INT. MANU'S INBOX - ${pass.tod}`;
  const action = "A message has just arrived.";

  const toggleMute = () => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (!next && soundBlocked.current) {
      soundBlocked.current = false;
      setNeedsSound(false);
    }
    getNovaVideo().muted = next || soundBlocked.current;
  };

  const close = () => {
    getNovaVideo().pause();
    if (leaveAt.current) return;
    leaveAt.current = performance.now();
    setLeaving(true);
    closeTimer.current = setTimeout(onClose, 950);
  };

  const onDown = (e) => {
    if (e.target && e.target.closest && e.target.closest(".nova-mute")) return;

    if (soundBlocked.current && !mutedRef.current) {
      getNovaVideo().muted = false;
      soundBlocked.current = false;
      setNeedsSound(false);
    }
  };

  useEffect(() => {
    if (reduced) return undefined;
    const video = getNovaVideo();
    const holder = holderRef.current;
    holder.appendChild(video);
    video.volume = 1;
    video.loop = false;

    const painter = makeFacePainter({
      video,
      canvas: cvRef.current,
      ghost: ghostRef.current,
      res: lite0 ? 380 : 520,
    });
    let alive = true;

    const playClip = (url) =>
      new Promise((resolve) => {
        let settled = false;
        let guard = 0;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(guard);
          video.removeEventListener("ended", finish);
          video.removeEventListener("error", finish);
          resolve();
        };
        video.addEventListener("ended", finish);
        video.addEventListener("error", finish);
        guard = setTimeout(finish, 90000);

        painter.swap();
        video.muted = soundBlocked.current ? true : mutedRef.current;
        video.src = url;
        video.load();
        const p = video.play();
        if (p && p.catch) {
          p.catch((err) => {
            if (!alive || settled || (err && err.name === "AbortError")) return;
            if (!video.muted) {
              video.muted = true;
              soundBlocked.current = true;
              setNeedsSound(true);
              const q = video.play();
              if (q && q.catch) q.catch(finish);
            } else {
              finish();
            }
          });
        }
      });

    (async () => {
      await sleep(SLATE_MS);
      if (!alive) return;
      vis.current.t0 = performance.now();
      setPhase("show");
      await sleep(1700);
      for (let i = 0; i < LINES.length; i++) {
        if (!alive) return;
        const url = await novaClip(i);
        if (!alive) return;
        sync.current = {
          i,
          kind: url ? "video" : "timer",
          t0: performance.now(),
          ms: LINES[i].length * 62 + 700,
          ended: false,
        };
        setCurrent(i);
        if (url) await playClip(url);
        else await sleep(sync.current.ms);
        if (!alive) return;
        sync.current.ended = true;
        if (i < STEPS.length) setStage(i + 1);

        if (i === 2) {
          setBeat(true);
          try {
            if (navigator.vibrate) navigator.vibrate([20, 40, 40]);
          } catch (e) {}
          await sleep(BEAT_MS);
          if (!alive) return;
          setBeat(false);
        }
        if (i === LINES.length - 1) await sleep(900);
      }
      if (!alive) return;
      vis.current.stop = performance.now();
      setPhase("done");
    })();

    return () => {
      alive = false;
      painter.dispose();
      video.pause();
      try {
        holder.removeChild(video);
      } catch (e) {}
    };
  }, [reduced, lite0]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (lite0) root.dataset.q = "lite";
    if (reduced) {
      root.style.setProperty("--p", "1");
      return undefined;
    }
    const video = getNovaVideo();
    let raf = 0;
    let lastW = -2;
    let lastTc = "";
    let amp = 0;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let wp = -1;
    let wa = -1;
    let wx = 9;
    let wy = 9;
    let frames = 0;
    let slow = 0;
    let prev = 0;

    const onMove = (e) => {
      tx = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      ty = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const s = sync.current;
      let frac = 0;
      let w = -1;
      let talking = false;

      if (s.i >= 0) {
        const n = LINES[s.i].split(" ").length;
        if (s.ended) {
          frac = 1;
        } else if (s.kind === "video") {
          const d = video.duration;
          frac = d > 0 && isFinite(d) ? clamp(video.currentTime / d) : 0;
          talking = !video.paused && !video.ended && video.readyState > 2;
        } else {
          frac = clamp((now - s.t0) / s.ms);
          talking = true;
        }
        w = s.ended
          ? n
          : frac > 0
            ? Math.min(n - 1, Math.floor(clamp((frac - 0.03) / 0.9) * n))
            : -1;
      }
      if (w !== lastW) {
        lastW = w;
        setWordIdx(w);
      }

      const p = s.i < 0 ? 0 : Math.min(1, (s.i + frac) / LINES.length);
      if (Math.abs(p - wp) > 0.0015) {
        wp = p;
        root.style.setProperty("--p", p.toFixed(4));
      }

      if (tcRef.current) {
        const t0 = vis.current.t0;
        const end = vis.current.stop || now;
        const str = timecode(t0 ? (end - t0) / 1000 : 0);
        if (str !== lastTc) {
          lastTc = str;
          tcRef.current.textContent = str;
        }
      }

      const t = now / 1000;
      const target = talking
        ? clamp(
            0.25 +
              0.75 * Math.abs(Math.sin(t * 11.3) * Math.cos(t * 4.7)) +
              0.15 * Math.sin(t * 27),
          )
        : 0;
      amp += (target - amp) * 0.3;
      if (Math.abs(amp - wa) > 0.012) {
        wa = amp;
        root.style.setProperty("--amp", amp.toFixed(2));
      }

      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      if (Math.abs(mx - wx) > 0.004 || Math.abs(my - wy) > 0.004) {
        wx = mx;
        wy = my;
        root.style.setProperty("--mx", mx.toFixed(3));
        root.style.setProperty("--my", my.toFixed(3));
      }

      if (root.dataset.q !== "lite" && root.dataset.phase === "show" && prev) {
        frames += 1;
        if (frames > 30) {
          if (now - prev > 34) slow += 1;
          if (frames === 150) {
            if (slow > 40) root.dataset.q = "lite";
            frames = 0;
            slow = 0;
          }
        }
      }
      prev = now;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced, lite0]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("nova-on");
    if (closeBtn.current) closeBtn.current.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      document.body.classList.remove("nova-on");
      clearTimeout(closeTimer.current);
    };
  }, []);

  const words = current >= 0 ? LINES[current].split(" ") : [];
  const inFilm = phase === "show";
  const typeMs = 40;
  const slugDelay = 0.9;
  const actDelay = slugDelay + (slug.length * typeMs) / 1000 + 0.35;

  return createPortal(
    <div
      ref={rootRef}
      className={`nova${leaving ? " is-leaving" : ""}`}
      data-phase={phase}
      data-beat={beat ? "1" : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Message sent. Nova, Manu's assistant, confirms it."
      onPointerDown={onDown}
    >
      {/* the atmosphere: all CSS, so it runs on the GPU and costs the main thread nothing */}
      <div className="nova-bg" aria-hidden="true" />
      <div className="nova-beam" aria-hidden="true" />
      <div className="nova-shaft" aria-hidden="true" />
      <div className="nova-mark" aria-hidden="true">
        <span>Nova</span>
      </div>
      <div className="nova-rays" aria-hidden="true">
        {THREADS.map((r, i) => (
          <i
            key={i}
            className="ray"
            style={{
              "--x": `${r.x}%`,
              "--h": `${r.h}vmin`,
              "--w": `${r.w}px`,
              "--d": `${r.d}s`,
              "--t": `${r.t}s`,
            }}
          />
        ))}
      </div>

      {/* her face: the video, painted with its background removed */}
      <div className="nova-fig" aria-hidden="true">
        <div className="nova-par">
          <div className="nova-head">
            <canvas ref={cvRef} className="nova-cv" />
            <canvas
              ref={ghostRef}
              className="nova-cv nova-ghost"
              style={{ opacity: 0 }}
            />
          </div>
        </div>
      </div>
      <div ref={holderRef} className="nova-src" aria-hidden="true" />
      <div className="nova-floor" aria-hidden="true" />

      {/* the title card that lands after the third line */}
      {beat && (
        <>
          <div className="nova-flash" aria-hidden="true" />
          <div className="nova-streak" aria-hidden="true" />
          <div className="nova-title" aria-hidden="true">
            <span className="t-glow" />
            <span className="t-word">Delivered.</span>
            <span className="t-rule" />
            <span className="t-sub">Safe in Manu&rsquo;s inbox</span>
          </div>
        </>
      )}

      {/* film look */}
      <div className="nova-grade" aria-hidden="true" />
      <div className="nova-vig" aria-hidden="true" />
      <div className="nova-grain" aria-hidden="true" />

      {/* viewfinder corners */}
      <i className="nova-vf vf-tl" aria-hidden="true" />
      <i className="nova-vf vf-tr" aria-hidden="true" />
      <i className="nova-vf vf-bl" aria-hidden="true" />
      <i className="nova-vf vf-br" aria-hidden="true" />

      {/* subtitles */}
      <p className="nova-sub">
        {reduced ? (
          LINES.join(" ")
        ) : (
          <>
            <span className="nova-sr" aria-live="polite">
              {inFilm && current >= 0 ? LINES[current] : ""}
            </span>
            <span aria-hidden="true">
              {current >= 0 && (
                <span key={current} className="nova-line">
                  <span className="nova-cap">
                    {String(current + 1).padStart(2, "0")} /{" "}
                    {String(LINES.length).padStart(2, "0")}
                  </span>
                  {words.map((w, i) => (
                    <span
                      key={`${current}-${i}`}
                      className={`nova-w ${i < wordIdx ? "is-said" : i === wordIdx ? "is-now" : "is-up"}`}
                    >
                      {w}{" "}
                    </span>
                  ))}
                </span>
              )}
            </span>
          </>
        )}
      </p>

      {needsSound && phase !== "done" && (
        <button type="button" className="nova-sound">
          Tap anywhere for sound
        </button>
      )}

      {/* the delivery receipt: a ticket that settles in after her last line */}
      <div className="nova-done">
        <div className="done-top">
          <svg className="done-check" viewBox="0 0 48 48" aria-hidden="true">
            <rect x="4" y="4" width="40" height="40" rx="12" />
            <path d="M15 25l7 7 12-14" />
          </svg>
          <div className="done-txt">
            <b>Delivered to Manu</b>
            <span>
              {pass.time} &middot; {pass.id}
            </span>
          </div>
        </div>
        {(name || topic) && (
          <dl className="done-meta">
            <div>
              <dt>From</dt>
              <dd>{name || "You"}</dd>
            </div>
            <div>
              <dt>Channel</dt>
              <dd>{topic || "Direct line"}</dd>
            </div>
          </dl>
        )}
        {message && <blockquote className="done-quote">{message}</blockquote>}
        <div className="done-foot">
          <button
            type="button"
            className="nova-btn"
            onClick={close}
            tabIndex={phase === "done" ? 0 : -1}
          >
            <span>Thanks, Nova</span>
          </button>
        </div>
      </div>

      {/* the letterbox: black bars that part like a curtain. All the controls live in them */}
      <div className="nova-bar nova-bar-top" aria-hidden="true" />
      <div className="nova-bar nova-bar-bot" aria-hidden="true" />

      <div className="nova-inbox" aria-hidden="true">
        <svg viewBox="0 0 64 48">
          <rect x="3" y="3" width="58" height="42" rx="9" />
          <path d="M6 10l26 21L58 10" />
        </svg>
        <b>Manu&rsquo;s inbox</b>
        <span key={stage >= 3 ? 3 : stage} className="ib-status">
          {stage < 1
            ? "Receiving\u2026"
            : stage === 1
              ? "Message sent"
              : stage === 2
                ? "Informing Manu"
                : "1 new message"}
        </span>
        {stage >= 3 && <em className="ib-badge">1</em>}
      </div>

      <div className="nova-hud">
        <span className="hud-rec">
          <i aria-hidden="true" />
          {phase === "done" ? "CUT" : "REC"}
        </span>
        <span className="hud-tc" ref={tcRef}>
          01:00:00:00
        </span>
        <span className="hud-cam">Nova</span>
        <span className="nova-eq" aria-hidden="true">
          {EQ.map((k, i) => (
            <i key={i} style={{ "--k": k }} />
          ))}
        </span>
      </div>

      <button
        type="button"
        className="nova-x"
        ref={closeBtn}
        onClick={close}
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <button
        type="button"
        className="nova-x nova-mute"
        onClick={toggleMute}
        aria-label={muted ? "Unmute Nova" : "Mute Nova"}
        aria-pressed={muted}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          {muted ? (
            <path d="M17 9l5 6M22 9l-5 6" />
          ) : (
            <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
          )}
        </svg>
      </button>

      <div className="nova-foot">
        <div className="nova-scrub" aria-hidden="true">
          <i />
        </div>
        <ol className="nova-chap" aria-label="Delivery progress">
          {STEPS.map((label, i) => (
            <li
              key={label}
              className={stage > i ? "is-done" : stage === i ? "is-now" : ""}
              style={{ left: `${(i + 1) * 25}%` }}
            >
              {label}
            </li>
          ))}
        </ol>
      </div>

      {/* the slate: Manu's inbox, centred on black. An envelope draws itself, a slugline types itself */}
      {phase === "slate" && !reduced && (
        <div className="nova-slate" aria-hidden="true">
          <svg className="slate-mail" viewBox="0 0 64 48">
            <rect x="2" y="2" width="60" height="44" rx="9" pathLength="1" />
            <path d="M5 9l27 22L59 9" pathLength="1" />
          </svg>
          <p
            className="nova-slug"
            style={{
              "--n": slug.length,
              "--ms": `${typeMs}ms`,
              "--d": `${slugDelay}s`,
            }}
          >
            <span>{slug}</span>
          </p>
          <i className="slate-rule" />
          <p
            className="nova-act"
            style={{
              "--n": action.length,
              "--ms": `${typeMs}ms`,
              "--d": `${actDelay}s`,
            }}
          >
            <span>{action}</span>
          </p>
          {name && <p className="slate-from">from {name}</p>}
        </div>
      )}
    </div>,
    document.body,
  );
};
