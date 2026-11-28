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
import { PiPlayFill, PiPauseFill, PiX, PiCaretDown } from "react-icons/pi";
import NovaTalkingFace from "./NovaTalkingFace";
import { NAME, AUDIO_SRC, lines } from "./NovaIntro";
import "./Homenova.css";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const splitSentences = (t) =>
  (t.match(/[^.!?]+[.!?]*["”’)]*\s*/g) || [t])
    .map((s) => s.trim())
    .filter(Boolean);

const reduced = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pickVoice = () => {
  const vs =
    (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
  const inVoices = vs.filter((v) => /en[-_]IN/i.test(v.lang));
  const female =
    /(neerja|heera|veena|priya|raveena|lekha|kalpana|swara|aditi|female)/i;
  return inVoices.find((v) => female.test(v.name)) || inVoices[0] || null;
};

const poseHead = (el, { time, k = 1, look = 0, calm = false }) => {
  if (!el) return;
  const { sin, abs, exp, floor, PI } = Math;
  const b = (time * 118) / 60;
  const kk = calm ? 0 : k;
  const bounce = abs(sin(PI * b)) * kk;
  const pulse = exp(-(b - floor(b)) * 6) * kk;
  const dx = calm ? 0 : sin(PI * b * 0.5) * 2 * kk + look * 2.5;
  const dy = calm ? 0 : -(bounce * 1.8 + pulse * 1.2);
  const roll = calm ? 0 : sin(PI * b) * 1.2 * kk + look * 1.5;
  el.style.transform = `translate(${dx.toFixed(2)}%, ${dy.toFixed(2)}%) rotate(${roll.toFixed(2)}deg)`;
};

const NovaFace = ({ sig }) => {
  const head = useRef(null);
  const amp = useRef(0);

  useEffect(() => {
    const calm = reduced();
    let raf = 0;
    let lvl = 0;
    let look = 0;
    let lookS = 0;

    const onMove = (e) => {
      look = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = (now) => {
      raf = requestAnimationFrame(loop);

      const s0 = sig.current;
      const target = s0.on ? s0.lvl : 0;

      const rate = target > lvl ? 0.5 : 0.16;
      lvl += (clamp(target, 0, 1.2) - lvl) * rate;

      amp.current = Math.pow(clamp(lvl, 0, 1), 0.7) * 1.0;
      lookS += (look - lookS) * 0.06;
      poseHead(head.current, {
        time: now / 1000,
        k: s0.on ? 0.6 : 0.12,
        look: lookS,
        calm,
      });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="nh-face-cv">
      <div
        ref={head}
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "50% 85%",
          willChange: "transform",
        }}
      >
        <NovaTalkingFace ampRef={amp} zoom={1} />
      </div>
    </div>
  );
};

const HomeNova = () => {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle");
  const [caption, setCaption] = useState("");
  const [engine, setEngine] = useState("");
  // collapsed: the card shrinks to just Nova's face, bottom right
  const [collapsed, setCollapsed] = useState(false);
  const [host, setHost] = useState(null);
  const miniRef = useRef(null);

  const dockRef = useRef(null);
  const stageRef = useRef(null);
  const [theme, setTheme] = useState({});
  const sig = useRef({ lvl: 0, on: false });
  const R = useRef({
    gen: 0,
    running: false,
    raf: 0,
    mode: "",
    status: "idle",
    frame: 0,
    audio: null,
    ctx: null,
    analyser: null,
    data: null,
    p: 0,
    lvl: 0,
    vis: 0,
    cap: -1,
    sents: [],
    sentCum: [],
    t0: 0,
    dur: 1,
    tPause: 0,
  });

  const setDock = (prog, lvl) => {
    [dockRef.current, stageRef.current, miniRef.current].forEach((d) => {
      if (!d) return;
      d.style.setProperty("--prog", prog.toFixed(4));
      d.style.setProperty("--lvl", lvl.toFixed(3));
    });
  };

  function stopAll() {
    const r = R.current;
    r.gen += 1;
    r.running = false;
    cancelAnimationFrame(r.raf);
    if (r.audio) {
      try {
        r.audio.pause();
        r.audio.removeAttribute("src");
        r.audio.load();
      } catch (e) {}
      r.audio = null;
    }
    r.analyser = null;
    r.data = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    sig.current.on = false;
    sig.current.lvl = 0;
  }

  function finish(gen) {
    const r = R.current;
    if (gen !== r.gen) return;
    stopAll();
    r.status = "done";
    setStatus("done");
    setCaption("That is me. Press play to hear it again. I do not mind.");
    setDock(1, 0);
  }

  function loop(t) {
    const r = R.current;
    if (!r.running) return;
    const paused = r.status === "paused";
    let lvl = 0;

    if (!paused) {
      if (r.mode === "audio" && r.audio) {
        if (r.audio.duration) r.p = r.audio.currentTime / r.audio.duration;
        if (r.analyser) {
          r.analyser.getByteTimeDomainData(r.data);
          let energy = 0;
          for (let k = 0; k < r.data.length; k++) {
            const sample = (r.data[k] - 128) / 128;
            energy += sample * sample;
          }
          const rms = Math.sqrt(energy / r.data.length);

          lvl = rms < 0.012 ? 0 : clamp((rms - 0.012) * 11, 0, 1);
        } else {
          lvl = 0;
        }
      } else if (r.mode === "speech") {
        lvl = Math.max(r.lvl * 0.9, 0.25 + 0.45 * Math.abs(Math.sin(t / 105)));
        r.lvl *= 0.9;
      } else if (r.mode === "timer") {
        r.p = (performance.now() - r.t0) / r.dur;
        lvl = 0;
        if (r.p >= 1) {
          finish(r.gen);
          return;
        }
      }
    }
    r.p = clamp(r.p);
    lvl = clamp(lvl, 0, 1.2);
    r.vis += (lvl - r.vis) * (lvl > r.vis ? 0.42 : 0.34);
    sig.current.lvl = r.vis;

    const len = r.sentCum[r.sentCum.length - 1] || 1;
    let ci = r.sentCum.findIndex((c) => c > r.p * len);
    if (ci < 0) ci = r.sents.length - 1;
    if (ci !== r.cap) {
      r.cap = ci;
      setCaption(r.sents[ci] || "");
    }

    setDock(r.p, r.vis);

    if (++r.frame % 20 === 0 && document.querySelector(".hx-intro")) {
      stopAll();
      r.status = "idle";
      setStatus("idle");
      setOpen(false);
      setCaption("");
      setDock(0, 0);
      return;
    }

    r.raf = requestAnimationFrame(loop);
  }

  function speak(gen, why) {
    const r = R.current;
    const ss = window.speechSynthesis;
    const text = r.sents.join(" ");
    if (!ss || typeof window.SpeechSynthesisUtterance === "undefined") {
      r.mode = "timer";
      r.t0 = performance.now();
      r.dur = Math.max(4000, text.length * 62);
      setEngine("captions");
      return;
    }
    ss.cancel();
    r.mode = "speech";
    setEngine(why ? `browser voice (${why})` : "browser voice");
    const voice = pickVoice();
    const total = text.length;
    let base = 0;
    const next = (k) => {
      if (gen !== r.gen) return;
      if (k >= r.sents.length) return finish(gen);
      const s = r.sents[k];
      const u = new window.SpeechSynthesisUtterance(s);
      u.lang = "en-IN";
      if (voice) u.voice = voice;
      u.rate = 0.96;
      u.pitch = 1.08;
      u.onboundary = (e) => {
        if (gen !== r.gen) return;
        r.p = clamp((base + e.charIndex) / total);
        r.lvl = 1;
      };
      u.onend = () => {
        base += s.length + 1;
        r.p = clamp(base / total);
        next(k + 1);
      };
      u.onerror = (e) => {
        if (e.error === "interrupted" || e.error === "canceled") return;
        next(k + 1);
      };
      ss.speak(u);
    };
    next(0);
  }

  function attachAnalyser(a) {
    const r = R.current;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!r.ctx) r.ctx = new AC();
      const src = r.ctx.createMediaElementSource(a);
      const an = r.ctx.createAnalyser();
      an.fftSize = 1024;
      an.smoothingTimeConstant = 0.35;
      src.connect(an);
      an.connect(r.ctx.destination);
      r.analyser = an;
      r.data = new Uint8Array(an.fftSize);
      if (r.ctx.resume) r.ctx.resume().catch(() => {});
    } catch (e) {
      r.analyser = null;
    }
  }

  function start() {
    stopAll();
    const r = R.current;
    const gen = r.gen;

    r.p = 0;
    r.cap = -1;
    r.vis = 0;
    r.frame = 0;
    r.status = "playing";
    r.running = true;
    r.sents = splitSentences(lines.join(" "));
    let acc = 0;
    r.sentCum = r.sents.map((s) => (acc += s.length + 1));

    if (dockRef.current) {
      const cs = getComputedStyle(dockRef.current);
      const t = {};
      [
        "--ink",
        "--paper",
        "--shelf",
        "--shelf-rgb",
        "--t08",
        "--t12",
        "--t28",
        "--t55",
        "--ease",
        "--display",
        "--body",
      ].forEach((n) => {
        const v = cs.getPropertyValue(n).trim();
        if (v) t[n] = v;
      });
      setTheme(t);
    }
    sig.current.on = true;
    setOpen(true);
    setStatus("playing");
    setCaption(r.sents[0] || "");
    setDock(0, 0);

    const a = new Audio();
    a.preload = "auto";
    a.crossOrigin = "anonymous";
    let fell = false;
    const fallback = (ev) => {
      if (fell || gen !== R.current.gen) return;
      fell = true;
      const why =
        ev && ev.name
          ? ev.name
          : a.error
            ? `audio error ${a.error.code}`
            : "audio failed";
      try {
        a.pause();
      } catch (e) {}
      R.current.audio = null;
      R.current.analyser = null;
      speak(gen, why);
    };
    a.addEventListener("error", fallback);
    a.addEventListener("ended", () => finish(gen));
    a.src = AUDIO_SRC;
    r.audio = a;
    r.mode = "audio";
    setEngine("Nova");
    attachAnalyser(a);
    const pr = a.play();
    if (pr && pr.catch) pr.catch(fallback);

    r.raf = requestAnimationFrame(loop);
  }

  function pause() {
    const r = R.current;
    r.status = "paused";
    setStatus("paused");
    r.tPause = performance.now();
    if (r.audio) r.audio.pause();
    if (window.speechSynthesis && r.mode === "speech")
      window.speechSynthesis.pause();
  }

  function resume() {
    const r = R.current;
    r.status = "playing";
    setStatus("playing");
    r.t0 += performance.now() - r.tPause;
    if (r.audio) r.audio.play().catch(() => {});
    if (window.speechSynthesis && r.mode === "speech")
      window.speechSynthesis.resume();
  }

  function toggle() {
    const s = R.current.status;
    if (s === "playing") return pause();
    if (s === "paused") return resume();
    return start();
  }

  function close() {
    setCollapsed(false);
    stopAll();
    R.current.status = "idle";
    setStatus("idle");
    setOpen(false);
    setCaption("");
    setDock(0, 0);
  }

  useEffect(() => {
    // Ancestors of the card use backdrop-filter and containers, which trap
    // position:fixed. The collapsed bubble is rendered into .hx-root instead.
    const d = dockRef.current;
    setHost((d && d.closest(".hx-root")) || document.body);
  }, []);

  useEffect(() => {
    if (window.speechSynthesis) window.speechSynthesis.getVoices();
    const onHide = () => {
      if (document.hidden && R.current.status === "playing") pause();
    };
    const onKey = (e) => {
      if (e.key === "Escape" && R.current.status !== "idle") close();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("keydown", onKey);
      stopAll();
      const c = R.current.ctx;
      if (c && c.close) c.close().catch(() => {});
    };
  }, []);

  const label =
    status === "playing"
      ? "Pause Nova"
      : status === "paused"
        ? "Resume Nova"
        : status === "done"
          ? "Hear Nova again"
          : "Play Nova's introduction";

  const playIcon = status === "playing" ? <PiPauseFill /> : <PiPlayFill />;

  return (
    <>
      {}
      <div
        className={`nh${open && !collapsed ? " expanded" : ""}${
          open && collapsed ? " min" : ""
        } ${status}`}
        ref={dockRef}
        data-engine={engine}
        role="region"
        aria-label={`Nova, ${NAME}'s assistant`}
      >
        <div className="nh-card">
          {!open && (
            <button
              type="button"
              className="nh-cover"
              onClick={start}
              aria-label="Meet Nova, Manu's assistant. Plays a short voice introduction."
            />
          )}
          <div className="nh-face" aria-hidden="true">
            <NovaFace sig={sig} />
          </div>
          <div className="nh-title">Meet Nova</div>
          <div className="nh-actions">
            <span className="nh-play" aria-hidden="true">
              <PiPlayFill />
            </span>
          </div>
        </div>
        {}
        {open && !collapsed && (
          <div
            className={`ns ${status}`}
            ref={stageRef}
            role="region"
            aria-label="Nova introduces Manu"
          >
            <div className="ns-card">
              <div className="ns-figure" aria-hidden="true">
                <span className="ns-aura" />
                <span className="ns-plate" />
                <div className="ns-face">
                  <NovaFace sig={sig} />
                </div>
              </div>
              <div className="ns-content">
                <div className="ns-speech">
                  <div className="ns-bars" aria-hidden="true">
                    {[0.5, 0.8, 1, 0.7, 0.95, 0.6, 0.85, 0.55, 0.75].map(
                      (m, i) => (
                        <i key={i} style={{ "--m": m }} />
                      ),
                    )}
                  </div>
                  <p className="ns-cap" key={caption} aria-live="polite">
                    {caption || "Meet Nova"}
                  </p>
                </div>
                <div className="ns-line" aria-hidden="true">
                  <i />
                </div>
              </div>
              <div className="ns-actions">
                <button
                  type="button"
                  className="ns-play"
                  onClick={toggle}
                  aria-label={label}
                  data-autofocus
                >
                  {playIcon}
                </button>
                <button
                  type="button"
                  className="ns-x"
                  onClick={close}
                  aria-label="Close Nova"
                >
                  <PiX />
                </button>
              </div>
              <button
                type="button"
                className="ns-collapse"
                onClick={() => setCollapsed(true)}
                aria-label="Collapse Nova"
              >
                <PiCaretDown />
              </button>
            </div>
          </div>
        )}
      </div>
      {open && collapsed && host
        ? createPortal(
            <button
              type="button"
              className={`nh-mini ${status}`}
              ref={miniRef}
              onClick={() => setCollapsed(false)}
              aria-label="Expand Nova"
              title="Tap to expand"
            >
              <span className="nh-mini-face" aria-hidden="true">
                <NovaFace sig={sig} />
              </span>
            </button>,
            host,
          )
        : null}
    </>
  );
};

export default HomeNova;
