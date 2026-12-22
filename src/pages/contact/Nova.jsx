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
import { GooGlyph } from "../../components/liquid";
import {
  PiPulse, PiArrowRight, PiCheckCircle, PiCheck, PiCpu, PiEnvelopeSimple,
  PiFingerprint, PiIdentificationCard, PiTrayArrowDown, PiLightning, PiPackage,
  PiPaperPlaneTilt, PiRobot, PiSparkle, PiUser, PiWaveform,
} from "react-icons/pi";
import {
  getNovaVideo,
  novaClip,
  unlockNovaVideo,
  makeFacePainter,
} from "./novaVideo";

/*
 *  NOVA // UPLINK
 *  The full-screen Nova that appears after a message is delivered.
 *  A technical transmission HUD instead of a film scene:
 *    boot log -> live uplink (face in a targeting reticle, system log,
 *    payload panel, route tracker) -> DELIVERED glitch card -> receipt.
 *  Video playback, sound unlock, captions and close/mute logic are unchanged.
 */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// These four lines must match what the four nova-sent videos say.
const LINES = [
  "Hi! I'm Nova, Manu's personal assistant.",
  "Thanks! Your message landed safely.",
  "I'm informing Manu about it right now. He'll reply to the email you gave me.",
  "Until then, relax. I've got this.",
];

const STEPS = ["Message sent", "Informing Manu", "In his inbox"];
const NODES = ["You", "Sent", "Nova", "Inbox"];
const NODE_ICONS = [PiUser, PiPaperPlaneTilt, PiRobot, PiTrayArrowDown];
const EQ = [0.55, 0.9, 0.7, 1, 0.6, 0.85, 0.5, 0.95, 0.65];
const SLATE_MS = 4600;
const BEAT_MS = 2800;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pad2 = (n) => String(n).padStart(2, "0");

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

// a real checksum (djb2) of what was sent, shown as the payload fingerprint
const checksum = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).toUpperCase().padStart(8, "0");
};

const byteLength = (s) => {
  try {
    return new TextEncoder().encode(s).length;
  } catch (e) {
    return s.length;
  }
};

// falling hex columns. Fixed values, so every render is identical.
const lcg = (seed) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const RAIN = Array.from({ length: 14 }, (_, i) => {
  const r = lcg(i * 977 + 13);
  const rows = Array.from({ length: 34 }, () =>
    Math.floor(r() * 65536)
      .toString(16)
      .toUpperCase()
      .padStart(4, "0"),
  ).join("\n");
  return {
    x: (i * 100) / 14 + 1.5,
    d: 28 + ((i * 7) % 19),
    t: -((i * 5.3) % 24),
    text: `${rows}\n${rows}`,
  };
});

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
  const born = useRef(0);
  const sync = useRef({ i: -1, kind: "video", t0: 0, ms: 0, ended: false });
  const vis = useRef({ t0: 0, stop: 0 });
  const [reduced] = useState(prefersReduced);
  const [lite0] = useState(detectLite);
  const [pass] = useState(() => {
    const d = new Date();
    return {
      id: makeId(),
      time: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
  });
  const [info] = useState(() => {
    const body = message || "";
    return {
      bytes: body ? byteLength(body) : null,
      chk: checksum(`${name || ""}|${topic || ""}|${body}`),
    };
  });
  const [muted, setMuted] = useState(false);
  const [needsSound, setNeedsSound] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [wordIdx, setWordIdx] = useState(-1);
  const [stage, setStage] = useState(() => (prefersReduced() ? 3 : 0));
  const [beat, setBeat] = useState(false);
  // boot -> live -> done  (data-phase: slate | show | done)
  const [phase, setPhase] = useState(() =>
    prefersReduced() ? "done" : "slate",
  );
  const [leaving, setLeaving] = useState(false);

  const size = info.bytes != null ? `${info.bytes} B` : "ok";
  const LOG = [
    { t: "link.open", v: "ok" },
    { t: "payload.seal", v: size },
    { t: "dispatch.send", v: "200 OK" },
    { t: "route.nova-core", v: "relay" },
    { t: "inbox.manu", v: "+1 new" },
  ];
  const BOOT = [
    "NOVA.UPLINK  v1.0",
    "> opening channel ....... ok",
    `> sealing payload ....... ${size}`,
    `> checksum .............. ${info.chk}`,
    `> sender ................ ${(name || "you").slice(0, 14)}`,
    "> handing over to Nova",
  ];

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
    closeTimer.current = setTimeout(onClose, 800);
  };

  const onDown = (e) => {
    if (e.target && e.target.closest && e.target.closest(".nova-mute")) return;

    if (soundBlocked.current && !mutedRef.current) {
      getNovaVideo().muted = false;
      soundBlocked.current = false;
      setNeedsSound(false);
    }
  };

  /* playback: boot log, then the four clips one after another */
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
      await sleep(1500);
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

  /* per-frame bridge: progress, voice level, pointer parallax, uptime, captions */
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
    if (!born.current) born.current = performance.now();

    const onMove = (e) => {
      tx = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      ty = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (video.readyState >= 2 && video.videoWidth && !root.dataset.videoReady) {
        root.dataset.videoReady = "1";
      }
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
        const end = vis.current.stop || now;
        const sec = Math.max(0, (end - born.current) / 1000);
        const str = `T+${pad2(Math.floor(sec / 60))}:${pad2(Math.floor(sec) % 60)}.${Math.floor((sec * 10) % 10)}`;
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

      // a slow device drops the heavy effects by itself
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
  const live = phase === "show";
  const status = phase === "slate" ? "Boot" : phase === "show" ? "Live" : "Done";

  return createPortal(
    <div
      ref={rootRef}
      className={`nova nova-spatial${leaving ? " is-leaving" : ""}`}
      data-phase={phase}
      data-beat={beat ? "1" : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Message sent. Nova, Manu's assistant, confirms it."
      onPointerDown={onDown}
    >
      {/* atmosphere: pure CSS, so it costs the main thread nothing */}
      <div className="nova-bg" aria-hidden="true" />
      <div className="nova-wm" aria-hidden="true">
        <span>NOVA</span>
      </div>
      <div className="nova-rain" aria-hidden="true">
        {RAIN.map((c, i) => (
          <pre
            key={i}
            className="rain"
            style={{ "--x": `${c.x}%`, "--d": `${c.d}s`, "--t": `${c.t}s` }}
          >
            {c.text}
          </pre>
        ))}
      </div>
      <div className="nova-sweep" aria-hidden="true" />
      {!reduced && (
        <div className="nova-liquid-wipe" key={phase} aria-hidden="true">
          <div className="nova-liquid-sheet">
            <i /><i /><i /><i /><i /><i />
          </div>
        </div>
      )}

      {/* the live uplink */}
      <div className="nova-ui">
        <aside className="nova-log" aria-hidden="true">
          <p className="pn-h">
            <GooGlyph tone="violet"><PiPulse /></GooGlyph> System log
          </p>
          <ul>
            {LOG.slice(0, 2 + stage).map((l, i) => (
              <li key={l.t}>
                <span className="lg-i">{pad2(i + 1)}</span>
                <span className="lg-t">{l.t}</span>
                <i className="lg-d" />
                <span className="lg-v">{l.v}</span>
              </li>
            ))}
            <li className="lg-cur">
              <span className="lg-i">&gt;</span>
              <span className="lg-caret" />
            </li>
          </ul>
        </aside>

        <div className="nova-fig" aria-hidden="true">
          <i className="fig-ring r1" />
          <i className="fig-ring r2" />
          <i className="fig-core" />
          <div className="nova-face-stage">
            <img className="nova-still" src={`${process.env.PUBLIC_URL || ""}/images/nova-face.png`} alt="" />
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
          <i className="fig-lines" />
          <i className="fig-scan" />
          <i className="fig-br br-tl" />
          <i className="fig-br br-tr" />
          <i className="fig-br br-bl" />
          <i className="fig-br br-br" />
          <span className="fig-tag tg-tl"><PiRobot aria-hidden="true" /> NOVA-01</span>
          <span className="fig-tag tg-br">
            <PiWaveform aria-hidden="true" /> {live ? "Transmitting" : phase === "done" ? "Standby" : "Online"}
          </span>
        </div>

        <aside className="nova-pay" aria-hidden="true">
          <p className="pn-h">
            <GooGlyph tone="blue"><PiPackage /></GooGlyph> Payload
          </p>
          <dl>
            <div>
              <dt><PiIdentificationCard aria-hidden="true" /> From</dt>
              <dd>{name || "you"}</dd>
            </div>
            <div>
              <dt><PiEnvelopeSimple aria-hidden="true" /> Channel</dt>
              <dd>{topic || "direct"}</dd>
            </div>
            <div>
              <dt><PiPackage aria-hidden="true" /> Size</dt>
              <dd>{info.bytes != null ? `${info.bytes} B` : "n/a"}</dd>
            </div>
            <div>
              <dt><PiFingerprint aria-hidden="true" /> Chk</dt>
              <dd>{info.chk}</dd>
            </div>
          </dl>
          <span className="nova-eq" aria-hidden="true">
            {EQ.map((k, i) => (
              <i key={i} style={{ "--k": k }} />
            ))}
          </span>
        </aside>

        <p className="nova-sub">
          {reduced ? (
            LINES.join(" ")
          ) : (
            <>
              <span className="nova-sr" aria-live="polite">
                {live && current >= 0 ? LINES[current] : ""}
              </span>
              <span aria-hidden="true">
                {current >= 0 && (
                  <span key={current} className="nova-line">
                    <span className="nova-cap">
                      NOVA {pad2(current + 1)}/{pad2(LINES.length)}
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

        <footer className="nova-foot">
          <ol className="nova-route" aria-label="Delivery progress">
            {NODES.map((label, i) => { const Icon = NODE_ICONS[i]; return (
              <li
                key={label}
                className={stage > i ? "is-done" : stage === i ? "is-now" : ""}
                title={i > 0 ? STEPS[i - 1] : "Your browser"}
              >
                <i aria-hidden="true">
                  <GooGlyph tone={["blue", "violet", "peach", "lime"][i]} className="liquid-inline">
                    {stage > i ? <PiCheck /> : <Icon />}
                  </GooGlyph>
                </i>
                <span>{label}</span>
              </li>
            ); })}
          </ol>
        </footer>
      </div>
      <div ref={holderRef} className="nova-src" aria-hidden="true" />

      {/* DELIVERED: the glitch card that lands after the third line */}
      {beat && (
        <>
          <div className="nova-flash" aria-hidden="true" />
          <div className="nova-title" aria-hidden="true">
            <div className="nova-delivered-icon">
              <GooGlyph tone="lime"><PiCheckCircle /></GooGlyph>
            </div>
            <span className="t-word" data-text="DELIVERED">
              DELIVERED
            </span>
            <span className="t-rule" />
            <span className="t-sub">payload accepted &middot; inbox +1</span>
          </div>
        </>
      )}

      <div className="nova-vig" aria-hidden="true" />
      <div className="nova-prog" aria-hidden="true" />

      {/* the receipt: a transmission manifest that settles in after her last line */}
      <section className="nova-done" aria-label="Delivery receipt">
        <i className="dn-c c1" aria-hidden="true" />
        <i className="dn-c c2" aria-hidden="true" />
        <div className="done-top">
          <GooGlyph tone="lime" className="nova-receipt-icon">
          <svg className="done-check" viewBox="0 0 48 48" aria-hidden="true">
            <rect x="4" y="4" width="40" height="40" rx="10" />
            <path d="M15 25l7 7 12-14" />
          </svg>
          </GooGlyph>
          <div className="done-txt">
            <b>Delivered to Manu</b>
            <span>
              {pass.time} &middot; {pass.id}
            </span>
          </div>
          <em className="done-stamp">OK</em>
        </div>
        <dl className="done-meta">
          <div>
            <dt><PiIdentificationCard aria-hidden="true" /> From</dt>
            <dd>{name || "You"}</dd>
          </div>
          <div>
            <dt><PiEnvelopeSimple aria-hidden="true" /> Channel</dt>
            <dd>{topic || "Direct line"}</dd>
          </div>
          <div>
            <dt><PiFingerprint aria-hidden="true" /> Chk</dt>
            <dd>{info.chk}</dd>
          </div>
        </dl>
        {message && <blockquote className="done-quote">{message}</blockquote>}
        <div className="done-foot">
          <button
            type="button"
            className="nova-btn"
            onClick={close}
            tabIndex={phase === "done" ? 0 : -1}
          >
            <span>Close channel</span><PiArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      {needsSound && phase !== "done" && (
        <button type="button" className="nova-sound">
          <PiWaveform aria-hidden="true" /> Tap anywhere for sound
        </button>
      )}

      {/* top bar: identity, status, uptime and the controls */}
      <header className="nova-top">
        <span className="top-brand">
          <GooGlyph tone="lime"><PiRobot /></GooGlyph>
          Nova // Uplink
        </span>
        <span className="top-ch" aria-hidden="true">
          CH {pass.id}
        </span>
        <span className="top-sp" />
        <span className="top-st" aria-hidden="true">
          {status}
        </span>
        <span className="top-tc" ref={tcRef} aria-hidden="true">
          T+00:00.0
        </span>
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
      </header>

      {/* boot log: types itself while the first clip loads */}
      {phase === "slate" && !reduced && (
        <div className="nova-boot" aria-hidden="true">
          <div className="boot-box">
            <div className="nova-boot-emblem">
              <GooGlyph tone="lime"><PiLightning /></GooGlyph>
              <i className="boot-ring" />
              <GooGlyph tone="blue" className="nova-boot-satellite"><PiCpu /></GooGlyph>
              <GooGlyph tone="peach" className="nova-boot-spark"><PiSparkle /></GooGlyph>
            </div>
            {BOOT.map((line, i) => (
              <span
                key={i}
                className={`boot-l${i === 0 ? " is-head" : ""}`}
                style={{
                  "--n": line.length,
                  "--ms": `${line.length * 22}ms`,
                  "--d": `${0.35 + i * 0.62}s`,
                }}
              >
                {line}
              </span>
            ))}
            <i className="boot-bar" />
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
};
