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

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PiPlayFill, PiPauseFill, PiX, PiCaretDown } from "react-icons/pi";
import { chapters } from "./Narration";
import { Nova } from "./Nova";
import {
  voice,
  closeMouth,
  createAnalyserReader,
  pushFrame,
  sampleDelayed,
  sampleCues,
  sentenceCues,
  wordCues,
} from "./voiceMotion";
import { analyzeAudio, buildTimeAt, partOffsets } from "./narrationSync";
import "./narrator.css";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const splitSentences = (t) =>
  (t.match(/[^.!?]+[.!?]*["”’)]*\s*/g) || [t])
    .map((s) => s.trim())
    .filter(Boolean);

const pickVoice = () => {
  const vs =
    (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
  const inVoices = vs.filter((v) => /en[-_]IN/i.test(v.lang));
  const female =
    /(neerja|heera|veena|priya|raveena|lekha|kalpana|swara|aditi|female)/i;
  return inVoices.find((v) => female.test(v.name)) || inVoices[0] || null;
};

const reduced = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ScriptSheet = () => {
  const [open, setOpen] = useState(() =>
    window.location.href.includes("narration=script"),
  );
  if (!open) return null;
  return (
    <div className="nv-sheet" role="dialog" aria-label="Narration script">
      <div className="nv-sheet-in">
        <div className="nv-sheet-head">
          <h4>Narration script</h4>
          <button onClick={() => setOpen(false)} aria-label="Close">
            <PiX />
          </button>
        </div>
        <p className="nv-sheet-note">
          Generate one MP3 per block with an Indian female voice, then save it
          in <b>public/audio/about/</b> with the file name shown.
        </p>
        {chapters.map((c, i) => (
          <div className="nv-sheet-block" key={c.id}>
            <div className="nv-sheet-row">
              <b>{c.file.split("/").pop()}</b>
              <button
                onClick={() =>
                  navigator.clipboard && navigator.clipboard.writeText(c.text)
                }
              >
                Copy text
              </button>
            </div>
            <textarea readOnly value={c.text} rows={i === 1 ? 8 : 4} />
          </div>
        ))}
      </div>
    </div>
  );
};

export const Narrator = ({ rootRef }) => {
  const [idx, setIdx] = useState(0);
  const [status, setStatus] = useState("idle");
  const [caption, setCaption] = useState("");
  const [engine, setEngine] = useState("");
  const [seen, setSeen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const dockRef = useRef(null);
  const R = useRef({
    gen: 0,
    idx: 0,
    status: "idle",
    mode: "",
    running: false,
    raf: 0,
    audio: null,
    ctx: null,
    analyser: null,
    data: null,
    reader: null,
    cues: [],
    cueAt: 0,
    uStart: 0,
    boundary: false,
    base: 0,
    total: 1,
    sLen: 1,
    mpc: 62,
    p: 0,
    lvl: 0,
    vis: 0,
    spot: -1,
    wk: -1,
    cap: -1,
    items: [],
    cum: [],
    sents: [],
    sentCum: [],
    chars: [],
    tm: null,
    userAt: 0,
    t0: 0,
    dur: 1,
    tPause: 0,
    tail: 0,
    color: "#fff",
    frame: 0,
  });

  const root = () => rootRef.current;

  const clearSpot = useCallback(() => {
    const el = root();
    if (!el) return;
    el.querySelectorAll(".speaking").forEach((n) =>
      n.classList.remove("speaking"),
    );
    el.querySelectorAll(".said, .now").forEach((n) =>
      n.classList.remove("said", "now"),
    );
    R.current.wk = -1;
    el.classList.remove("narrating");
    el.style.setProperty("--lvl", 0);
    R.current.chars.forEach((c) => {
      c.style.setProperty("--near", 0);
      c.classList.remove("hot");
    });
    R.current.chars = [];
  }, []);

  const stopAll = useCallback(() => {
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
    r.reader = null;
    r.tm = null;
    r.cues = [];
    r.boundary = false;
    r.uStart = 0;
    r.vis = 0;
    closeMouth();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    clearSpot();
  }, [clearSpot]);

  const loop = useCallback((t) => {
    const r = R.current;
    if (!r.running) return;
    const ch = chapters[r.idx];
    const paused = r.status === "paused";
    let lvl = 0;

    if (!paused) {
      if (r.mode === "audio" && r.audio) {
        if (r.audio.duration) r.p = r.audio.currentTime / r.audio.duration;
        if (r.reader) {
          const f = r.reader();
          pushFrame(t / 1000, f);
          const c = r.ctx;
          const latency = c ? (c.outputLatency || 0) + (c.baseLatency || 0) : 0;
          sampleDelayed(t / 1000, latency);
          lvl = clamp(f.o * 1.05, 0, 1);
        } else {
          lvl = 0.3 + 0.25 * Math.sin(t / 130) * Math.sin(t / 410);
          voice.open = clamp(lvl, 0, 1);
          voice.wide = voice.round = voice.sib = 0;
          voice.live = true;
        }
      } else if (r.mode === "speech") {
        const now = performance.now() / 1000;
        const sinceBoundary = now - r.cueAt;
        if (r.boundary) {
          sampleCues(r.cues, sinceBoundary);
        } else if (r.uStart) {
          sampleCues(r.cues, now - r.uStart);
          const elapsed = (now - r.uStart) * 1000;
          r.p = clamp((r.base + Math.min(elapsed / r.mpc, r.sLen)) / r.total);
        }
        lvl = clamp(voice.open * 1.05, 0, 1);
      } else if (r.mode === "timer") {
        r.p = (performance.now() - r.t0) / r.dur;
        sampleCues(r.cues, (performance.now() - r.t0) / 1000);
        lvl = clamp(voice.open, 0, 1);
        if (r.p >= 1) {
          r.p = 1;
          finish(r.idx, r.gen);
          return;
        }
      }
    } else {
      voice.open = voice.wide = voice.round = voice.sib = 0;
    }
    r.p = clamp(r.p);
    lvl = clamp(lvl, 0, 1.2);
    r.vis += (lvl - r.vis) * (lvl > r.vis ? 0.38 : 0.22);

    const el = root();
    if (el) el.style.setProperty("--lvl", r.vis.toFixed(3));

    if (r.items.length) {
      const tm = r.mode === "audio" && r.audio ? r.tm : null;
      let tt = 0;
      let i;
      let at = 0;
      if (tm) {
        const c = r.ctx;
        const lat = c ? (c.outputLatency || 0) + (c.baseLatency || 0) : 0;
        tt = r.audio.currentTime - lat + 0.03;
        i = -1;
        for (let k = 0; k < tm.itemT.length; k++) {
          if (tt >= tm.itemT[k] - 0.04) i = k;
          else break;
        }
        if (ch.exact) {
          const last = tm.itemT.length - 1;
          if (i === last && tt > tm.lastEnd + 0.12) i = -1;
        } else if (i < 0) {
          i = 0;
        }
      } else {
        const total = (r.cum[r.cum.length - 1] || 1) + r.tail;
        at = r.p * total;
        i = r.cum.findIndex((c) => c > at);
        if (i < 0) i = r.items.length - 1;
      }

      if (i !== r.spot) {
        if (r.items[r.spot]) {
          r.items[r.spot]
            .querySelectorAll(".said, .now")
            .forEach((n) => n.classList.remove("said", "now"));
        }
        r.spot = i;
        r.wk = -1;
        r.items.forEach((n, k) => n.classList.toggle("speaking", k === i));
        if (i >= 0 && ch.follow && Date.now() - r.userAt > 4000) {
          // The skill grid can show several narrated tiles at once. Only
          // scroll when the current tile falls outside the usable viewport.
          const item = r.items[i];
          const rect = item.getBoundingClientRect();
          const dockTop = dockRef.current?.getBoundingClientRect().top ?? window.innerHeight;
          if (ch.id !== "skills" || rect.top < 96 || rect.bottom > dockTop - 16) {
            item.scrollIntoView({
              behavior: reduced() ? "auto" : "smooth",
              block: "center",
            });
          }
        }
      }

      if (ch.words && i >= 0) {
        const item = r.items[i];
        const words =
          item._rw || (item._rw = [...item.querySelectorAll(".rw")]);
        let k;
        if (tm && tm.wordT[i]) {
          const wt = tm.wordT[i];
          k = 0;
          for (let j = 0; j < wt.length; j++) {
            if (tt >= wt[j] - 0.02) k = j;
            else break;
          }
        } else {
          const from = i ? r.cum[i - 1] : ch.lead || 0;
          const span = Math.max(1, r.cum[i] - from);
          k = Math.min(
            words.length - 1,
            Math.floor(clamp((at - from) / span) * words.length),
          );
        }
        if (k !== r.wk) {
          r.wk = k;
          words.forEach((w, j) => {
            w.classList.toggle("said", j < k);
            w.classList.toggle("now", j === k);
          });
        }
      }
    }

    if (r.idx === 0 && r.chars.length && !paused) {
      r.chars.forEach((c, i) => {
        const n = clamp(
          ((Math.sin(t / 260 - i * 0.55) + 1) / 2) * (0.3 + r.vis * 1.3),
        );
        c.style.setProperty("--near", n.toFixed(3));
        c.classList.toggle("hot", n > 0.72);
      });
    }

    const len = r.sentCum[r.sentCum.length - 1] || 1;
    let ci = r.sentCum.findIndex((c) => c > r.p * len);
    if (ci < 0) ci = r.sents.length - 1;
    if (ci !== r.cap) {
      r.cap = ci;
      setCaption(r.sents[ci] || "");
    }

    const dock = dockRef.current;
    if (dock) {
      dock.style.setProperty(
        "--prog",
        ((r.idx + r.p) / chapters.length).toFixed(4),
      );
      dock.style.setProperty("--lvl", r.vis.toFixed(3));
    }

    r.raf = requestAnimationFrame(loop);
  }, []);

  const finish = useCallback((i, gen) => {
    const r = R.current;
    if (gen !== r.gen) return;
    if (i < chapters.length - 1) {
      setTimeout(() => {
        if (gen === R.current.gen) start(i + 1);
      }, 450);
    } else {
      stopAll();
      r.status = "done";
      setStatus("done");
      setIdx(chapters.length - 1);
      setCaption("Tour finished. Press play to hear it again.");
    }
  }, []);

  const speak = (ch, gen, why) => {
    const r = R.current;
    const ss = window.speechSynthesis;
    if (!ss || typeof window.SpeechSynthesisUtterance === "undefined") {
      r.mode = "timer";
      r.t0 = performance.now();
      r.dur = Math.max(4000, ch.text.length * 62);
      r.cues = sentenceCues(ch.text, r.dur / Math.max(1, ch.text.length));
      setEngine("captions");
      return;
    }
    ss.cancel();
    r.mode = "speech";
    setEngine(why ? `browser voice (${why})` : "browser voice");
    const voice = pickVoice();
    const total = ch.text.length;
    let base = 0;
    const next = (k) => {
      if (gen !== r.gen) return;
      if (k >= r.sents.length) return finish(r.idx, gen);
      const s = r.sents[k];
      const u = new window.SpeechSynthesisUtterance(s);
      u.lang = "en-IN";
      if (voice) u.voice = voice;
      u.rate = 0.96;
      u.pitch = 1.08;

      r.base = base;
      r.total = total;
      r.sLen = s.length;
      r.mpc = 64;
      r.boundary = false;
      r.uStart = 0;
      r.cues = sentenceCues(s, r.mpc);
      u.onstart = () => {
        if (gen === r.gen) r.uStart = performance.now() / 1000;
      };
      u.onboundary = (e) => {
        if (gen !== r.gen) return;
        r.p = clamp((base + e.charIndex) / total);
        r.lvl = 1;
        if (e.name && e.name !== "word") return;

        const rest = s.slice(e.charIndex);
        const len =
          e.charLength || (rest.match(/^[^\s,.;:!?]+/) || [""])[0].length;
        r.boundary = true;
        r.cueAt = performance.now() / 1000;
        r.cues = len
          ? wordCues(
              rest.slice(0, len),
              0,
              Math.max(0.16, (len * r.mpc) / 1000),
            )
          : [];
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
  };

  const attachAnalyser = (a) => {
    const r = R.current;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!r.ctx) r.ctx = new AC();
      const src = r.ctx.createMediaElementSource(a);
      const an = r.ctx.createAnalyser();
      an.fftSize = 128;
      src.connect(an);
      an.connect(r.ctx.destination);
      r.analyser = an;
      r.reader = createAnalyserReader(r.ctx, an);
      if (r.ctx.resume) r.ctx.resume();
    } catch (e) {
      r.analyser = null;
      r.reader = null;
    }
  };

  const start = useCallback(
    (i) => {
      const el = root();
      if (!el) return;
      stopAll();
      const r = R.current;
      const gen = r.gen;
      const ch = chapters[i];

      r.idx = i;
      r.p = 0;
      r.spot = -1;
      r.cap = -1;
      r.vis = 0;
      r.status = "playing";
      r.running = true;
      setIdx(i);
      setStatus("playing");
      setSeen(true);
      el.classList.add("narrating");
      el.classList.add("tour-open");

      r.items = ch.spot ? [...el.querySelectorAll(ch.spot)] : [];
      const pad = typeof ch.pad === "number" ? ch.pad : 20;
      let acc = ch.lead || 0;
      r.cum = r.items.map((n) => (acc += (n.textContent || "").length + pad));
      r.tail = ch.tail || 0;

      if (ch.exact && r.items.length) {
        const PAUSE = 4;
        const txt = ch.text;
        const wt = (off) =>
          off + PAUSE * (txt.slice(0, off).match(/[,.;:!?]/g) || []).length;
        const starts = [];
        let from = ch.lead || 0;
        r.items.forEach((n) => {
          const nm = (n.textContent || "").trim();
          const at = txt.indexOf(nm, from);
          const pos = at < 0 ? from : at;
          starts.push(pos);
          from = pos + nm.length;
        });
        r.cum = r.items.map((_, k) =>
          k < r.items.length - 1
            ? wt(starts[k + 1])
            : wt(starts[k] + (r.items[k].textContent || "").length + 1),
        );
        r.tail = wt(txt.length) - r.cum[r.cum.length - 1];
      }
      r.sents = splitSentences(ch.text);
      acc = 0;
      r.sentCum = r.sents.map((s) => (acc += s.length + 1));
      r.chars = i === 0 ? [...el.querySelectorAll(".hero-char")] : [];

      const target = ch.scroll && el.querySelector(ch.scroll);
      if (target && !ch.follow) {
        target.scrollIntoView({
          behavior: reduced() ? "auto" : "smooth",
          block: "center",
        });
      }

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

        console.warn("[Narrator] could not play", a.src, "->", why);
        try {
          a.pause();
        } catch (e) {}
        R.current.audio = null;
        R.current.tm = null;
        R.current.analyser = null;
        R.current.reader = null;
        speak(ch, gen, why);
      };
      a.addEventListener("error", fallback);
      a.addEventListener("ended", () => finish(i, gen));
      a.src = ch.file;
      r.audio = a;
      r.tm = null;
      if (r.items.length) {
        analyzeAudio(ch.file).then((an) => {
          if (!an || gen !== R.current.gen || R.current.idx !== i) return;
          const timeAt = buildTimeAt(ch.text, an);
          const parts =
            ch.parts ||
            R.current.items.map((n) =>
              (n.textContent || "").replace(/\s+/g, " ").trim(),
            );
          const offs = partOffsets(ch.text, parts, ch.lead || 0);
          const itemT = offs.map((o) => timeAt(o));
          const wordT = R.current.items.map((n, k) => {
            if (!ch.words) return null;
            let pos = offs[k];
            return [...n.querySelectorAll(".rw")].map((w) => {
              const at = ch.text.indexOf(w.textContent, pos);
              if (at >= 0) pos = at + w.textContent.length;
              return timeAt(at >= 0 ? at : pos);
            });
          });
          const lastK = parts.length - 1;
          R.current.tm = {
            itemT,
            wordT,
            lastEnd: timeAt(offs[lastK] + parts[lastK].length),
          };
        });
      }
      r.mode = "audio";
      setEngine("Nova");
      attachAnalyser(a);
      const pr = a.play();
      if (pr && pr.catch) pr.catch(fallback);

      r.raf = requestAnimationFrame(loop);
    },
    [loop, stopAll, finish],
  );

  const pause = () => {
    const r = R.current;
    r.status = "paused";
    setStatus("paused");
    r.tPause = performance.now();
    if (r.audio) r.audio.pause();
    if (window.speechSynthesis && r.mode === "speech")
      window.speechSynthesis.pause();
  };

  const resume = () => {
    const r = R.current;
    r.status = "playing";
    setStatus("playing");
    const gap = performance.now() - r.tPause;
    r.t0 += gap;
    r.cueAt += gap / 1000;
    if (r.uStart) r.uStart += gap / 1000;
    if (r.audio) r.audio.play().catch(() => {});
    if (window.speechSynthesis && r.mode === "speech")
      window.speechSynthesis.resume();
  };

  const toggle = () => {
    const s = R.current.status;
    if (s === "idle") return start(0);
    if (s === "done") return start(0);
    if (s === "playing") return pause();
    return resume();
  };

  const close = () => {
    stopAll();
    if (root()) root().classList.remove("tour-open");
    R.current.status = "idle";
    setStatus("idle");
    setCaption("");
    setSeen(false);
    setCollapsed(false);
    setIdx(0);
  };

  useEffect(() => {
    if (window.speechSynthesis) window.speechSynthesis.getVoices();
    const stamp = () => (R.current.userAt = Date.now());
    const onHide = () => {
      if (document.hidden && R.current.status === "playing") pause();
    };
    window.addEventListener("wheel", stamp, { passive: true });
    window.addEventListener("touchmove", stamp, { passive: true });
    window.addEventListener("keydown", stamp);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("wheel", stamp);
      window.removeEventListener("touchmove", stamp);
      window.removeEventListener("keydown", stamp);
      document.removeEventListener("visibilitychange", onHide);
      stopAll();
      if (rootRef.current) rootRef.current.classList.remove("tour-open");
      const c = R.current.ctx;
      if (c && c.close) c.close().catch(() => {});
    };
  }, []);

  const label =
    status === "playing"
      ? "Pause the tour"
      : status === "paused"
        ? "Resume the tour"
        : "Play the tour";

  return (
    <>
      <div
        className={`nv-dock ${seen ? "open" : ""} ${collapsed ? "min" : ""} ${status}`}
        ref={dockRef}
        role="region"
        aria-label="Voice tour"
      >
        <div
          className="nv-face"
          aria-hidden={collapsed ? undefined : "true"}
          role={collapsed ? "button" : undefined}
          tabIndex={collapsed ? 0 : undefined}
          aria-label={collapsed ? "Expand Nova" : undefined}
          onClick={collapsed ? () => setCollapsed(false) : undefined}
          onKeyDown={
            collapsed
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCollapsed(false);
                  }
                }
              : undefined
          }
        >
          <Nova rootRef={rootRef} />
        </div>

        <div className="nv-body">
          <div className="nv-title">
            <span className="nv-t">
              {status === "idle" ? "Hear the story" : chapters[idx].label}
            </span>
            {seen && (
              <span
                className="nv-count"
                aria-label={`Chapter ${idx + 1} of ${chapters.length}`}
              >
                {String(idx + 1).padStart(2, "0")}
                <i>/</i>
                {String(chapters.length).padStart(2, "0")}
              </span>
            )}
            {!seen && (
              <small>Voice tour &middot; {chapters.length} chapters</small>
            )}
            {seen && engine && <small>{engine}</small>}
            <span className="nv-live" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <p className="nv-cap" key={caption} aria-live="off">
            {caption || "Nova will walk you through this page, out loud."}
          </p>
          <div className="nv-chapters" role="group" aria-label="Chapters">
            {chapters.map((c, i) => (
              <button
                key={c.id}
                className={`${i === idx && status !== "idle" ? "on" : ""} ${
                  seen && i < idx ? "done" : ""
                }`}
                onClick={() => start(i)}
              >
                <em>{String(i + 1).padStart(2, "0")}</em>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="nv-actions">
          <button className="nv-play" onClick={toggle} aria-label={label}>
            {status === "playing" ? <PiPauseFill /> : <PiPlayFill />}
          </button>
          {seen && (
            <button
              className="nv-close"
              onClick={close}
              aria-label="Close the tour"
            >
              <PiX />
            </button>
          )}
        </div>

        {seen && (
          <button
            className="nv-collapse"
            onClick={() => setCollapsed(true)}
            aria-label="Collapse Nova"
          >
            <PiCaretDown />
          </button>
        )}
      </div>
      <ScriptSheet />
    </>
  );
};
