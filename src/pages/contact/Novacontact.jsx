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
import {
  PiPlayFill,
  PiPauseFill,
  PiSpeakerHigh,
  PiSpeakerSlash,
  PiCaretDown,
} from "react-icons/pi";
import { poseHead } from "./novaPose";
import { ContactNovaPortrait } from "./ContactNovaPortrait";
import "./Novacontact.css";
import {
  attachNovaLipAudio,
  smoothNovaMouth,
  makeMouthState,
  CLOSED_MOUTH,
} from "./novaLipAudio";

const MOUTH_DEBUG =
  typeof window !== "undefined" &&
  /[?&]novadebug\b/.test(window.location.search);

const wordTimeline = (words) => {
  const w = words.map(
    (x) =>
      x.replace(/[^\w']/g, "").length + 1.5 + (/[.,;:!?]$/.test(x) ? 3.5 : 0),
  );
  const total = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  return w.map((x) => (acc += x) / total);
};

const PUBLIC =
  typeof process !== "undefined" && process.env && process.env.PUBLIC_URL
    ? process.env.PUBLIC_URL
    : "";
const AUDIO_BASE = `${PUBLIC}/audio/contact`;

const GREETING = {
  file: "contact-greeting",
  text: "Well, hello there. I'm Nova, Manu's assistant, and you've found the right door. Tell me what's on your mind, and I'll make sure it reaches him.",
};

const VOICE_ON = {
  file: "contact-voice-on",
  text: "Voice on. Now we can really talk.",
};

/* What she says when the visitor does something. Keys come from the page. */
const CUES = {
  "topic:Hiring": {
    file: "contact-topic-hiring",
    text: "Hiring? Excellent taste. Manu delivers, and I can say that with a perfectly straight face.",
  },
  "topic:Collaboration": {
    file: "contact-topic-collaboration",
    text: "Collaboration. I do love a good partnership. Tell me the big idea, I'm all ears.",
  },
  "topic:Question": {
    file: "contact-topic-question",
    text: "A question? Go on, curiosity looks good on you. Manu will get you a proper answer.",
  },
  "topic:Just saying hi": {
    file: "contact-topic-hello",
    text: "Just saying hi? Lovely. Hi right back. Though I suspect you came here for a little more than manners.",
  },
  "field:name": {
    file: "contact-field-name",
    text: "Start with your name. I like to know who I'm talking to.",
  },
  "field:email": {
    file: "contact-field-email",
    text: "Your email next, so Manu knows exactly where to reply. No spam, I promise. I have standards.",
  },
  "field:message": {
    file: "contact-field-message",
    text: "Now the good part. Take your time, make it interesting. I'm listening.",
  },
  copy: {
    file: "contact-copy",
    text: "Copied. Smooth move. Now go and send it somewhere good.",
  },
  error: {
    file: "contact-error",
    text: "That didn't go through, and it wasn't your fault. Try once more. I'll be right here.",
  },
  sending: {
    file: "contact-sending",
    text: "Sending it off now. Hold that thought.",
  },
};

/* Deck-level quips for when you tap her face. */
const POOL = [
  {
    file: "contact-quip-1",
    text: "Short, clear and kind goes straight to the top of the pile. Just a little tip from me.",
  },
  {
    file: "contact-quip-2",
    text: "I'm Manu's assistant, which means I'm very good at making sure messages find him.",
  },
  {
    file: "contact-quip-3",
    text: "Tell him what you need and by when. He appreciates clarity. So do I.",
  },
  {
    file: "contact-quip-4",
    text: "Between us, you picked a very good day to get in touch.",
  },
  {
    file: "contact-quip-5",
    text: "Go on, write something worth replying to. I'll be watching. Professionally, of course.",
  },
];

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const reduced = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Nova's face: your illustration as a round portrait, lips open with her voice ---------- */
const NovaFace = ({ sig, levelRef }) => {
  const box = useRef(null);
  const head = useRef(null);
  const amp = useRef(0); // 0..1, jaw opening (also feeds the page's signal line)
  const mouth = useRef(makeMouthState()); // { open, wide, round, sib, bands } for the lips
  const last = useRef(0);

  useEffect(() => {
    const calm = reduced();
    let raf = 0;
    let look = 0;
    let lookS = 0;

    const onMove = (e) => {
      look = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = (now) => {
      raf = requestAnimationFrame(loop);

      const s0 = sig.current;
      const dt = last.current ? (now - last.current) / 1000 : 0.016;
      last.current = now;
      const target =
        s0.on && s0.analyser ? s0.analyser.shape(now) : CLOSED_MOUTH;
      const m = smoothNovaMouth(mouth.current, target, dt);
      amp.current = clamp(m.open, 0, 1);
      if (levelRef) levelRef.current = amp.current; // the page's signal line rides this
      if (box.current && box.current.parentElement) {
        box.current.parentElement.style.setProperty("--lvl", m.open.toFixed(3));
        // her real voice drives the little equaliser, one band per bar
        const bar = box.current.closest(".nv-ct");
        if (bar) {
          for (let i = 0; i < m.bands.length; i++)
            bar.style.setProperty(`--b${i + 1}`, m.bands[i].toFixed(3));
        }
      }

      lookS += (look - lookS) * 0.06;
      poseHead(head.current, {
        time: now / 1000,
        k: s0.on ? 0.25 : 0.1, // a quiet sway, no dancing while she talks
        look: lookS,
        calm,
      });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      if (levelRef) levelRef.current = 0;
    };
    // eslint-disable-next-line
  }, []);

  return (
    <div
      ref={box}
      className="nv-ct-cv"
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        overflow: "hidden",
      }}
    >
      <div
        ref={head}
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "50% 85%",
          willChange: "transform",
        }}
      >
        <ContactNovaPortrait
          ampRef={amp}
          mouthRef={mouth}
          zoom={0.96}
          debug={MOUTH_DEBUG}
        />
      </div>
    </div>
  );
};

/* ---------- the bar ---------- */
const NovaContact = ({ cue, hush: quiet = false, levelRef }) => {
  const [line, setLine] = useState(GREETING);
  const [voiceOn, setVoiceOn] = useState(() => {
    try {
      return localStorage.getItem("ct-nova-voice") === "1";
    } catch {
      return false;
    }
  });
  // what the play button shows: "idle" (Play), "playing" (Pause), "paused" (Play = resume)
  const [status, setStatus] = useState("idle");
  // which word she is on while a line plays (-1 = not playing), so captions follow her voice
  const [wordIdx, setWordIdx] = useState(-1);
  // collapsed: the bar shrinks to just her face, bottom right
  const [collapsed, setCollapsed] = useState(false);
  // The page card has a backdrop-filter, which traps position:fixed children.
  // So the collapsed bubble is rendered into .ct-root, which is free of it.
  const anchor = useRef(null);
  const [host, setHost] = useState(null);
  useEffect(() => {
    const a = anchor.current;
    setHost((a && a.closest(".ct-root")) || document.body);
  }, []);

  const sig = useRef({ lvl: 0, on: false, analyser: null });
  const audioRef = useRef(null);
  const mounted = useRef(true);
  const quip = useRef(0);
  const seen = useRef(new Set()); // field lines are spoken once each
  const lastCue = useRef(0);
  const voiceRef = useRef(voiceOn);
  voiceRef.current = voiceOn;
  const quietRef = useRef(quiet);
  quietRef.current = quiet;

  const mark = (st) => {
    sig.current.on = st === "playing";
    if (mounted.current) setStatus(st);
  };

  // release the audio nodes of the line that just stopped
  const dropAnalyser = () => {
    const an = sig.current.analyser;
    sig.current.analyser = null;
    if (an && an.dispose) an.dispose();
  };

  const hush = () => {
    const a = audioRef.current;
    audioRef.current = null;
    if (a) {
      try {
        a.pause();
      } catch (e) {
        /* ignore */
      }
    }
    dropAnalyser();
    mark("idle");
  };

  /* Say a line: plays your MP3 only. Missing file = silent (caption stays). */
  const say = (item) => {
    hush();
    if (!item || !item.file) return;

    const a = new Audio(`${AUDIO_BASE}/${item.file}.mp3`);
    a.preload = "auto";
    audioRef.current = a;
    sig.current.analyser = attachNovaLipAudio(a);

    const fail = () => {
      if (audioRef.current !== a) return;
      audioRef.current = null;
      dropAnalyser();
      mark("idle");
    };

    a.addEventListener("error", fail);
    a.addEventListener("play", () => {
      if (audioRef.current === a) mark("playing");
    });
    a.addEventListener("pause", () => {
      if (audioRef.current === a && !a.ended) mark("paused");
    });
    a.addEventListener("ended", () => {
      if (audioRef.current === a) {
        audioRef.current = null;
        dropAnalyser();
        mark("idle");
      }
    });

    if (sig.current.analyser) sig.current.analyser.resume();
    const p = a.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (err && err.name === "AbortError") return;
        fail();
      });
    }
  };

  // the page tells her something happened
  useEffect(() => {
    if (!cue || !cue.n || cue.n === lastCue.current) return;
    lastCue.current = cue.n;
    if (quietRef.current) return;

    const item = CUES[cue.key];
    if (!item) return;
    if (cue.key.startsWith("field:")) {
      if (seen.current.has(cue.key)) return; // she has already said her piece for this field
      seen.current.add(cue.key);
    }

    setLine(item);
    if (voiceRef.current) say(item);
    else hush();
    // eslint-disable-next-line
  }, [cue]);

  // the full-screen Nova opened: this bar goes quiet
  useEffect(() => {
    if (quiet) hush();
    // eslint-disable-next-line
  }, [quiet]);

  // if voice was left on, try to greet; the browser may block it until the visitor interacts
  useEffect(() => {
    mounted.current = true;
    const greet = setTimeout(() => {
      if (voiceRef.current && !quietRef.current) say(GREETING);
    }, 900);
    return () => {
      mounted.current = false;
      clearTimeout(greet);
      hush();
    };
    // eslint-disable-next-line
  }, []);

  /* Play / Pause / Resume, one button. */
  const togglePlay = () => {
    if (status === "playing") {
      if (audioRef.current) audioRef.current.pause();
      else hush();
      return;
    }
    if (status === "paused" && audioRef.current) {
      if (sig.current.analyser) sig.current.analyser.resume();
      const p = audioRef.current.play();
      if (p && p.catch) p.catch(() => {});
      return;
    }
    say(line);
  };

  const toggleVoice = () => {
    const on = !voiceOn;
    setVoiceOn(on);
    try {
      localStorage.setItem("ct-nova-voice", on ? "1" : "0");
    } catch {
      /* storage can be blocked; that is fine */
    }
    if (on) say(VOICE_ON);
    else hush();
  };

  const another = () => {
    const item = POOL[quip.current % POOL.length];
    quip.current += 1;
    setLine(item);
    if (voiceRef.current) say(item);
    else hush();
  };

  // captions follow the voice: word by word, from the real playback position
  useEffect(() => {
    if (status === "idle") {
      setWordIdx(-1);
      return undefined;
    }
    const cum = wordTimeline(line.text.split(" "));
    let raf = 0;
    let lastIdx = -2;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const a = audioRef.current;
      if (!a || !(a.duration > 0) || !isFinite(a.duration)) return;
      const frac = clamp((a.currentTime / a.duration - 0.02) / 0.94);
      let idx = cum.findIndex((c) => frac <= c);
      if (idx < 0) idx = cum.length - 1;
      if (idx !== lastIdx) {
        lastIdx = idx;
        setWordIdx(idx);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [status, line]);

  const words = line.text.split(" ");

  const playLabel =
    status === "playing"
      ? "Pause Nova"
      : status === "paused"
        ? "Resume Nova"
        : "Hear this line";

  const bar = (
    <div
      className={`nv-ct is-${status}${voiceOn ? " has-voice" : ""}${
        collapsed ? " is-min" : ""
      }`}
      role="region"
      aria-label="Nova, Manu's assistant"
    >
      <div className="nv-ct-orb">
        <span className="nv-ct-ring" aria-hidden="true" />
        <button
          type="button"
          className="nv-ct-face"
          onClick={collapsed ? () => setCollapsed(false) : another}
          aria-label={
            collapsed ? "Expand Nova" : "Hear another comment from Nova"
          }
          title={collapsed ? "Tap to expand" : "Tap for another comment"}
        >
          <NovaFace sig={sig} levelRef={levelRef} />
        </button>
      </div>

      <div className="nv-ct-body">
        <div className="nv-ct-name">
          <b>Nova</b>
          <small>Manu&rsquo;s assistant</small>
          <span className="nv-ct-live" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
        <p className="nv-ct-line" key={line.text} aria-live="polite">
          <span className="nv-ct-sr">{line.text}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span
                key={i}
                className={`nv-ct-w${
                  wordIdx < 0
                    ? ""
                    : i < wordIdx
                      ? " is-said"
                      : i === wordIdx
                        ? " is-now"
                        : " is-up"
                }`}
              >
                {w}{" "}
              </span>
            ))}
          </span>
        </p>
      </div>

      <div className="nv-ct-btns">
        <button
          type="button"
          className={`nv-ct-b nv-ct-play${status === "playing" ? " is-on" : ""}`}
          onClick={togglePlay}
          aria-label={playLabel}
          title={playLabel}
        >
          {status === "playing" ? (
            <PiPauseFill aria-hidden="true" />
          ) : (
            <PiPlayFill aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className={`nv-ct-b nv-ct-voice${voiceOn ? " is-on" : ""}`}
          onClick={toggleVoice}
          aria-pressed={voiceOn}
          aria-label={
            voiceOn ? "Turn Nova's voice off" : "Turn Nova's voice on"
          }
          title={voiceOn ? "Voice on" : "Voice off"}
        >
          {voiceOn ? (
            <PiSpeakerHigh aria-hidden="true" />
          ) : (
            <PiSpeakerSlash aria-hidden="true" />
          )}
          <span className="nv-ct-b-t" aria-hidden="true">
            {voiceOn ? "Voice on" : "Voice off"}
          </span>
        </button>
      </div>

      <button
        type="button"
        className="nv-ct-b nv-ct-collapse"
        onClick={() => setCollapsed(true)}
        aria-label="Collapse Nova"
        title="Collapse"
      >
        <PiCaretDown aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <>
      <span ref={anchor} hidden aria-hidden="true" />
      {collapsed && host ? createPortal(bar, host) : bar}
    </>
  );
};

export default NovaContact;
