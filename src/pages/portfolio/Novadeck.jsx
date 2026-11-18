// src/pages/portfolio/NovaDeck.jsx
// Nova on the Projects page: a slim glass bar that gives a one-line take on
// whichever card is on top. Tap her face for another comment. Voice is opt-in.
//
// Voice engine order: MP3 in /public/audio/projects  ->  browser en-IN voice
//                     ->  silent (captions only). It never breaks.
//
// Every spoken line is { file, text }. The MP3 file name must match `file`
// (lowercase, .mp3) and live in  public/audio/projects/
// Reads --bg from .pf-page, so light and dark both work.
//
// Play button: shows Play when idle, Pause while she is speaking, and Play
// (resume) when paused. MP3 lines pause and resume; browser-voice lines stop.
//
// Lip sync lives in novaLipSync.js: MP3 clips are analysed once (loudness, vowel
// colour, sibilance) and the mouth follows the track; browser-voice lines use a
// text-to-viseme timeline that re-syncs on every word. The caption highlights the
// word being spoken, and the wink fires on the word "wink".

import React, { useEffect, useMemo, useRef, useState } from "react";
import { PiPlayFill, PiPauseFill, PiSpeakerHigh, PiSpeakerSlash } from "react-icons/pi";
import { NovaPortrait } from "./NovaFaceImage";
import { LipDriver, parseText, analyzeAudio } from "./novaLipSync";
import "./Novadeck.css";

// public/audio/projects/<file>.mp3   (PUBLIC_URL keeps it working in sub-folder deploys)
const PUBLIC =
  typeof process !== "undefined" && process.env && process.env.PUBLIC_URL
    ? process.env.PUBLIC_URL
    : "";
const AUDIO_BASE = `${PUBLIC}/audio/projects`;

const GREETING = {
  file: "greeting",
  text: "Hi, I'm Nova, Manu's assistant. Flip a card and I'll give you the professional take. The wink is free.",
};

const VOICE_ON = {
  file: "voice-on",
  text: "Voice on. I'll narrate the deck.",
};

/* One take per project, keyed by title (same keys as STACKS in Portfolio.jsx). */
const LINES = {
  "URL Shortener Service": {
    file: "url-shortener-service",
    text: "Short links, long-term commitment. Spring Boot and MySQL make sure every redirect lands where it promised.",
  },
  "Inshorts Clone": {
    file: "inshorts-clone",
    text: "News in sixty words or less. I do respect a project that gets straight to the point.",
  },
  "Google Docs Clone": {
    file: "google-docs-clone",
    text: "Real-time editing over Socket.IO. Two cursors, one document, zero arguments. Rare chemistry.",
  },
  "Expense Splitter": {
    file: "expense-splitter",
    text: "Splits the bill so nobody does mental maths at dinner. Django handles the sums, you handle the charm.",
  },
  "Mr Authy": {
    file: "mr-authy",
    text: "JWT guards the door, and a one-time code rescues forgotten passwords. Mr Authy is strict, but fair.",
  },
  "Bharadwaj AI Chatbot": {
    file: "bharadwaj-ai-chatbot",
    text: "A chatbot with his own name on it. Bold. Confidence looks good on a full-stack build.",
  },
  "Cricket Info": {
    file: "cricket-info",
    text: "Angular up front, Spring Boot behind the stumps. Stats served clean, no drama.",
  },
  "Student Details App": {
    file: "student-details-app",
    text: "Unglamorous, essential CRUD done properly. Reliable is underrated, and I notice.",
  },
  "Recipe Management": {
    file: "recipe-management",
    text: "MERN stack, recipe box. Finally, a full-stack project I'd happily taste-test.",
  },
  "Next.js CRUD Notes": {
    file: "nextjs-crud-notes",
    text: "Small, sharp and server-rendered. Notes that load before you finish the thought.",
  },
  "MEAN Task Management": {
    file: "mean-task-management",
    text: "Angular, Node, Mongo. Tasks get organised, and so, quietly, do I.",
  },
  "E-Shop": {
    file: "e-shop",
    text: "React, Sanity and Stripe. It takes your money and somehow makes it feel like a pleasure.",
  },
};

// a project that is not listed above: captions and browser voice only, no MP3
const FALLBACK = {
  file: null,
  text: "A fresh card from the deck. Flip it and see what's under the hood.",
};

/* Deck-level quips for when you tap her face. */
const POOL = [
  {
    file: "quip-1",
    text: "Twelve projects, zero tutorials copied. Allegedly. I checked the commits.",
  },
  {
    file: "quip-2",
    text: "Try the flip. The back of every card is where the engineering lives.",
  },
  {
    file: "quip-3",
    text: "I'd say these are my favourites, but I'm professional. Mostly.",
  },
  {
    file: "quip-4",
    text: "Drag a card far enough and it leaves dramatically. Very good for the ego.",
  },
  {
    file: "quip-5",
    text: "Every stack here is production-minded. Every demo is a little bit showy. Balance.",
  },
  {
    file: "quip-6",
    text: "Hiring someone? This is the part where I look effortlessly persuasive.",
  },
];

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/* Each MP3 is analysed once and remembered. Resolves to null if anything fails,
   in which case the live analyser / text timeline takes over. */
const TRACKS = new Map();
const loadTrack = (file) => {
  if (!TRACKS.has(file)) {
    TRACKS.set(
      file,
      fetch(`${AUDIO_BASE}/${file}.mp3`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("missing"))))
        .then(analyzeAudio)
        .catch(() => null)
    );
  }
  return TRACKS.get(file);
};
const pad = (x) => String(x + 1).padStart(2, "0");
const reduced = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Browser voice (used only when an MP3 is missing): prefer a natural Indian
   English female voice, then any en-IN voice, then Hindi-India, then English. */
const pickVoice = () => {
  const vs = (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
  const female = /(neerja|heera|veena|priya|raveena|lekha|kalpana|swara|aditi|female)/i;
  const natural = /(natural|online|neural)/i;
  const inVoices = vs.filter((v) => /en[-_]IN/i.test(v.lang));

  return (
    inVoices.find((v) => female.test(v.name) && natural.test(v.name)) ||
    inVoices.find((v) => female.test(v.name)) ||
    inVoices.find((v) => /google/i.test(v.name)) ||
    inVoices[0] ||
    vs.find((v) => /hi[-_]IN/i.test(v.lang) && female.test(v.name)) ||
    vs.find((v) => /^en/i.test(v.lang)) ||
    null
  );
};

/* ---------- moves her picture for one frame: bob and tilt on the 118 BPM beat, turn toward the cursor ---------- */
const poseHead = (el, { time, k = 1, look = 0, calm = false }) => {
  if (!el) return;
  const { sin, abs, exp, floor, PI } = Math;
  const b = (time * 118) / 60;
  const kk = calm ? 0 : k;
  const bounce = abs(sin(PI * b)) * kk;
  const pulse = exp(-(b - floor(b)) * 6) * kk;
  const dx = calm ? 0 : sin(PI * b * 0.5) * 2 * kk + look * 2.5;
  const dy = calm ? 0 : -(bounce * 1.8 + pulse * 1.2);
  const roll = calm ? 0 : sin(PI * b) * 2.2 * kk + look * 2.5;
  el.style.transform = `translate(${dx.toFixed(2)}%, ${dy.toFixed(2)}%) rotate(${roll.toFixed(2)}deg)`;
};

/* ---------- Nova's face: your illustration as a round portrait, lips follow her voice ---------- */
const NovaFace = ({ sig, winkRef }) => {
  const box = useRef(null);
  const head = useRef(null);
  const pose = useRef({ jaw: 0, shape: 0, fric: 0, tongue: 0 }); // read by the portrait

  useEffect(() => {
    const calm = reduced();
    let raf = 0;
    let lvl = 0;
    let look = 0;
    let lookS = 0;
    let root = null;
    let bars = null;
    let barsOn = false;
    const barSm = new Float32Array(5);

    const onMove = (e) => {
      look = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = (now) => {
      raf = requestAnimationFrame(loop);

      const s0 = sig.current;
      const p = pose.current;
      let live = null;
      if (s0.on && !calm) {
        live = s0.driver.update(now); // jaw / shape / teeth / tongue + the word she is on
        p.jaw = live.jaw;
        p.shape = live.shape;
        p.fric = live.fric;
        p.tongue = live.tongue;
      } else {
        p.jaw = p.shape = p.fric = p.tongue = 0;
      }
      lvl += ((live ? live.level : 0) - lvl) * 0.3;

      const face = box.current && box.current.parentElement;
      if (face) {
        face.style.setProperty("--lvl", lvl.toFixed(3));
        if (!root) {
          root = face.closest(".nv-pf");
          bars = root ? root.querySelectorAll(".nv-pf-live i") : null;
        }
      }
      if (root && live) root.style.setProperty("--nv-p", live.progress.toFixed(3));

      // equaliser bars show the real spectrum of what she is saying
      if (bars && bars.length && !calm) {
        let any = false;
        for (let k = 0; k < bars.length; k++) {
          const t = live ? live.bars[k % 5] : 0;
          barSm[k] += (t - barSm[k]) * (t > barSm[k] ? 0.5 : 0.18);
          if (barSm[k] > 0.01) any = true;
          if (live || barsOn) bars[k].style.transform = `scaleY(${(0.2 + 0.8 * barSm[k]).toFixed(3)})`;
        }
        if (live) barsOn = true;
        else if (barsOn && !any) {
          for (let k = 0; k < bars.length; k++) bars[k].style.transform = "";
          barsOn = false;
        }
      }

      lookS += (look - lookS) * 0.06;
      poseHead(head.current, {
        time: now / 1000,
        k: s0.on ? 1 : 0.35, // she dances more while she talks
        look: lookS,
        calm,
      });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      if (bars) for (let k = 0; k < bars.length; k++) bars[k].style.transform = "";
    };
    // eslint-disable-next-line
  }, []);

  return (
    <div
      ref={box}
      className="nv-pf-cv"
      style={{ display: "block", width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}
    >
      <div ref={head} style={{ width: "100%", height: "100%", transformOrigin: "50% 85%", willChange: "transform" }}>
        <NovaPortrait poseRef={pose} winkRef={winkRef} zoom={0.96} />
      </div>
    </div>
  );
};

/* ---------- the bar ---------- */
const NovaDeck = ({ title, index = 0, total = 0 }) => {
  const [line, setLine] = useState(GREETING);
  const [voiceOn, setVoiceOn] = useState(() => {
    try {
      return localStorage.getItem("pf-nova-voice") === "1";
    } catch {
      return false;
    }
  });
  // what the play button shows: "idle" (Play), "playing" (Pause), "paused" (Play = resume)
  const [status, setStatus] = useState("idle");

  // on: is she speaking right now?  driver: turns audio / text into a mouth pose
  const sig = useRef(null);
  if (!sig.current) sig.current = { on: false, driver: new LipDriver() };
  const [activeWord, setActiveWord] = useState(-1); // the word she is on, for the caption
  const winkRef = useRef(0);
  const winkDone = useRef(false);
  const wink = () => { if (!winkDone.current) { winkDone.current = true; winkRef.current = performance.now(); } };
  const audioContextRef = useRef(null);
  const sourceNodes = useRef(new WeakMap());
  const audioRef = useRef(null); // the MP3 that is currently loaded, if any
  const utterRef = useRef(null); // the browser-voice utterance that is current, if any
  const mounted = useRef(true);
  const first = useRef(true);
  const quip = useRef(0);
  const voiceRef = useRef(voiceOn);
  voiceRef.current = voiceOn;

  /* One place that updates both the mouth animation and the button. */
  const mark = (st) => {
    sig.current.on = st === "playing";
    if (mounted.current) {
      setStatus(st);
      if (st === "idle") setActiveWord(-1);
    }
  };

  /* Stop whatever is playing, MP3 or browser voice, and reset the button. */
  const hush = () => {
    winkDone.current = false;
    winkRef.current = 0;
    sig.current.driver.reset();
    const a = audioRef.current;
    audioRef.current = null;
    utterRef.current = null; // late events from the old utterance are now ignored
    if (a) {
      try {
        a.pause();
      } catch (e) {
        /* ignore */
      }
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    mark("idle");
  };

  /* Browser voice, used when there is no MP3 for the line. */
  const speak = (text) => {
    const ss = window.speechSynthesis;
    if (!ss || typeof window.SpeechSynthesisUtterance === "undefined") {
      mark("idle");
      return;
    }
    ss.cancel();
    const u = new window.SpeechSynthesisUtterance(text);
    utterRef.current = u;
    u.lang = "en-IN";
    const v = pickVoice();
    if (v) u.voice = v;
    u.rate = 0.98;
    u.pitch = 1.08;
    u.onstart = () => {
      if (utterRef.current === u) {
        sig.current.driver.playSpeech(text, u.rate); // text -> mouth shapes, timed to the voice
        mark("playing");
      }
    };
    u.onboundary = (event) => {
      // every word the voice reaches re-syncs the mouth and the caption
      if (utterRef.current === u) sig.current.driver.boundary(event.charIndex);
    };
    const done = () => {
      if (utterRef.current === u) {
        utterRef.current = null;
        mark("idle");
      }
    };
    u.onend = () => { if (text === GREETING.text) wink(); done(); }; // safety net
    u.onerror = done;
    ss.speak(u);
  };

  /* Say a line: MP3 first, browser voice if the file is missing. */
  const say = (item) => {
    hush();
    if (!item) return;
    if (!item.file) {
      speak(item.text);
      return;
    }

    const a = new Audio(`${AUDIO_BASE}/${item.file}.mp3`);
    // Live analyser: only a stand-in for the first moments, until the offline analysis is ready.
    let analyser = null;
    let latency = 0;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!audioContextRef.current) audioContextRef.current = new AC();
        const ctx = audioContextRef.current;
        const source = ctx.createMediaElementSource(a);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.3;
        source.connect(analyser);
        analyser.connect(ctx.destination);
        latency = ctx.outputLatency || ctx.baseLatency || 0;
        ctx.resume().catch(() => {});
      }
    } catch (e) {
      analyser = null; // playback and the text timeline still work
    }
    a.preload = "auto";
    audioRef.current = a;
    sig.current.driver.playAudio(a, item.text, { analyser, latency });
    // exact lip sync: analyse the whole clip, then follow it frame by frame
    loadTrack(item.file).then((track) => {
      if (track && audioRef.current === a) sig.current.driver.setTrack(a, track);
    });

    let fell = false;
    const fallback = () => {
      if (fell || audioRef.current !== a) return;
      fell = true;
      audioRef.current = null;
      speak(item.text);
    };

    a.addEventListener("error", fallback);
    a.addEventListener("play", () => {
      if (audioRef.current === a) mark("playing");
    });
    a.addEventListener("pause", () => {
      // "pause" also fires right before "ended", so ignore that one
      if (audioRef.current === a && !a.ended) mark("paused");
    });
    a.addEventListener("ended", () => {
      if (item.file === GREETING.file) wink(); // safety net if the word never fired
      if (audioRef.current === a) {
        audioRef.current = null;
        mark("idle");
      }
    });

    const p = a.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (audioRef.current !== a) return;
        if (err && err.name === "AbortError") return; // paused or replaced while loading
        if (err && err.name === "NotAllowedError") {
          // autoplay blocked: stay quiet until the visitor taps Play
          audioRef.current = null;
          mark("idle");
        } else {
          fallback();
        }
      });
    }
  };

  // a new card on top: she has something to say about it
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const item = LINES[title] || FALLBACK;
    setLine(item);
    if (voiceRef.current) say(item);
    else hush(); // do not keep reading out the card that just left
    // eslint-disable-next-line
  }, [title]);

  useEffect(() => {
    mounted.current = true;
    const ss = window.speechSynthesis;
    const onVoices = () => ss.getVoices();
    if (ss) {
      ss.getVoices();
      if (ss.addEventListener) ss.addEventListener("voiceschanged", onVoices);
    }
    return () => {
      mounted.current = false;
      if (ss && ss.removeEventListener) ss.removeEventListener("voiceschanged", onVoices);
      hush();
      if (audioContextRef.current) audioContextRef.current.close().catch(() => {});
    };
    // eslint-disable-next-line
  }, []);

  /* Play / Pause / Resume, one button. */
  const togglePlay = () => {
    if (status === "playing") {
      if (audioRef.current) audioRef.current.pause(); // MP3: pause, resume later
      else hush(); // browser voice: stop
      return;
    }
    if (status === "paused" && audioRef.current) {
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
      localStorage.setItem("pf-nova-voice", on ? "1" : "0");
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

  // the caption, split into the same words the lip sync uses
  const words = useMemo(() => parseText(line.text), [line.text]);
  const wordsRef = useRef(words);
  wordsRef.current = words;
  const lineRef = useRef(line);
  lineRef.current = line;
  sig.current.driver.onWord = (i) => {
    setActiveWord(i);
    const w = wordsRef.current[i];
    // the wink lands on the word "wink" itself
    if (w && lineRef.current.text === GREETING.text && /^wink/i.test(w.text)) wink();
  };

  const playLabel =
    status === "playing" ? "Pause Nova" : status === "paused" ? "Resume Nova" : "Hear this line";

  return (
    <div
      className={`nv-pf is-${status}${voiceOn ? " has-voice" : ""}`}
      role="region"
      aria-label="Nova, Manu's assistant"
    >
      <div className="nv-pf-orb">
        <span className="nv-pf-ring" aria-hidden="true" />
        <button
          type="button"
          className="nv-pf-face"
          data-tone="dark"
          onClick={another}
          aria-label="Hear another comment from Nova"
          title="Tap for another comment"
        >
          <NovaFace sig={sig} winkRef={winkRef} />
        </button>
      </div>

      <div className="nv-pf-body">
        <div className="nv-pf-name">
          <b>Nova</b>
          <small>Manu&rsquo;s assistant</small>
          {total ? (
            <span className="nv-pf-count" aria-label={`Card ${index + 1} of ${total}`}>
              {pad(index)}
              <i>/</i>
              {String(total).padStart(2, "0")}
            </span>
          ) : null}
          <span className="nv-pf-live" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
        </div>
        <p className={`nv-pf-line${activeWord >= 0 ? " is-reading" : ""}`} key={line.text} aria-live="polite">
          {words.map((w, i) => (
            <React.Fragment key={i}>
              <span className={`nv-w${i < activeWord ? " is-said" : i === activeWord ? " is-now" : ""}`}>{w.text}</span>
              {i < words.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </p>
        <div className="nv-pf-light-rail" aria-hidden="true"><span /></div>
      </div>

      <div className="nv-pf-btns">
        <button
          type="button"
          className={`nv-pf-b nv-pf-play${status === "playing" ? " is-on" : ""}`}
          onClick={togglePlay}
          aria-label={playLabel}
          title={playLabel}
        >
          {status === "playing" ? <PiPauseFill aria-hidden="true" /> : <PiPlayFill aria-hidden="true" />}
        </button>
        <button
          type="button"
          className={`nv-pf-b nv-pf-voice${voiceOn ? " is-on" : ""}`}
          onClick={toggleVoice}
          aria-pressed={voiceOn}
          aria-label={voiceOn ? "Turn Nova's voice off" : "Turn Nova's voice on"}
          title={voiceOn ? "Voice on" : "Voice off"}
        >
          {voiceOn ? <PiSpeakerHigh aria-hidden="true" /> : <PiSpeakerSlash aria-hidden="true" />}
          <span className="nv-pf-b-t" aria-hidden="true">{voiceOn ? "Voice on" : "Voice off"}</span>
        </button>
      </div>
    </div>
  );
};

export default NovaDeck;