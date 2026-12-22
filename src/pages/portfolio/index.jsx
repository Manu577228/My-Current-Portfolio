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

import { useEffect, useMemo, useRef, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container } from "react-bootstrap";
import {
  PiArrowUUpLeft,
  PiArrowUpRight,
  PiClockCounterClockwise,
  PiFlipHorizontal,
  PiPlay,
  PiShuffle,
  PiSpeakerHigh,
  PiSpeakerSlash,
  PiStack,
} from "react-icons/pi";
import { dataportfolio, meta } from "../../content_option";
import NovaDeck from "./Novadeck";
import StackRush from "./StackRush";
import { PORTFOLIO_DECK } from "./portfolioDeckData";
import { GooGlyph, TechIcon } from "../../components/liquid";
import { PiCode, PiLinkSimple, PiCrosshair, PiGameController, PiSquaresFour } from "react-icons/pi";

const STACKS = {
  "URL Shortener Service": ["React", "Spring Boot", "MySQL"],
  "Inshorts Clone": ["React", "Node.js", "Express", "MongoDB"],
  "Google Docs Clone": ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
  "Expense Splitter": ["React", "Django", "SQLite"],
  "Mr Authy": ["React", "Spring Boot", "MySQL"],
  "Bharadwaj AI Chatbot": ["React", "Django-Stack", "SQLite"],
  "Cricket Info": ["Angular", "Spring Boot", "MySQL"],
  "Student Details App": ["React", "Spring Boot", "MySQL"],
  "Recipe Management": ["React", "Node.js", "Express", "MongoDB"],
  "Next.js CRUD Notes": ["Next.js", "MongoDB"],
  "MEAN Task Management": ["Angular", "Node.js", "Express", "MongoDB"],
  "E-Shop": ["React", "Sanity.io", "Content Lake"],
};

const LAYERS = [
  {
    name: "The screen",
    short: "Screen",
    plain: "What you see and poke",
    empty: "Web page",
  },
  {
    name: "The engine",
    short: "Engine",
    plain: "Does the heavy lifting, quietly",
    empty: "Custom server",
  },
  {
    name: "The storage",
    short: "Storage",
    plain: "Remembers so you don't have to",
    empty: "Not listed",
  },
];
const SAYS = [
  "A brave human taps a button.",
  "The engine wakes up, sighs, and gets to work.",
  "The result is filed away safely, so it survives tomorrow.",
  "The answer sprints back to your screen. Ta-da.",
];
const IDLE = "Hit the button. Nothing explodes. Probably.";

const POS = [0, 50, 100, 0];
const NODE = [0, 1, 2, 0];
const STEP_MS = 1500;
const THROW = 90;
const SCREEN = new Set(["React", "Angular", "Next.js"]);
const STORE = new Set([
  "MySQL",
  "SQLite",
  "PostgreSQL",
  "MongoDB",
  "Content Lake",
]);
const layerOf = (t) => (SCREEN.has(t) ? 0 : STORE.has(t) ? 2 : 1);
const names = (p, i) => (p.layers[i].length ? p.layers[i] : [LAYERS[i].empty]);
const pad = (x) => String(x + 1).padStart(2, "0");

const ICONS = [
  <>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </>,
  <>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
  </>,
  <>
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
  </>,
];

const Sound = (() => {
  let ctx = null;
  let muted = false;
  try {
    muted = localStorage.getItem("pf-muted") === "1";
  } catch {}
  const blip = (f, d = 0.12, v = 0.1, type = "sine", to = 0, delay = 0) => {
    if (muted) return;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  };
  return {
    muted: () => muted,
    setMuted(m) {
      muted = m;
      try {
        localStorage.setItem("pf-muted", m ? "1" : "0");
      } catch {}
    },
    pick() {
      blip(520, 0.2, 0.09, "triangle");
      blip(780, 0.26, 0.06);
    },
    tick(n) {
      blip(560 + n * 60, 0.09, 0.07, "triangle");
    },

    whoop() {
      blip(330, 0.2, 0.12, "triangle", 880);
      blip(520, 0.3, 0.12, "triangle", 1320, 0.17);
    },

    flip() {
      blip(300, 0.14, 0.09, "triangle", 760);
      blip(900, 0.12, 0.05, "sine", 0, 0.12);
    },
  };
})();

const repoFromLink = (url = "") => {
  const m = url.match(/github\.com\/([^/]+)\/([^/?#]+)/i);
  return m ? `${m[1]}/${m[2].replace(/\.git$/i, "")}` : null;
};

const ago = (iso) => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  if (days < 1) return "today";
  if (days < 2) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? "s" : ""} ago`;
};

const useUpdated = (repo) => {
  const [res, setRes] = useState({ repo: null, pushed: null });
  useEffect(() => {
    if (!repo) return undefined;
    const key = `fx-gh:${repo}`;
    try {
      const c = JSON.parse(localStorage.getItem(key));
      if (c && Date.now() - c.t < 216e5 && c.data.pushed) {
        setRes({ repo, pushed: c.data.pushed });
        return undefined;
      }
    } catch {}
    let alive = true;
    fetch(`https://api.github.com/repos/${repo}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        try {
          localStorage.setItem(
            key,
            JSON.stringify({
              t: Date.now(),
              data: {
                language: j.language,
                stars: j.stargazers_count,
                forks: j.forks_count,
                pushed: j.pushed_at,
              },
            }),
          );
        } catch {}
        if (alive) setRes({ repo, pushed: j.pushed_at });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [repo]);
  return res.repo === repo ? res.pushed : null;
};

const Icon = ({ i }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {ICONS[i]}
  </svg>
);

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

const Shot = ({ src, fill = false }) => {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <>
      {fill && (
        <img
          className="pf-bg"
          src={src}
          alt=""
          aria-hidden="true"
          draggable="false"
          referrerPolicy="no-referrer"
        />
      )}
      <img
        className="pf-fg"
        src={src}
        alt=""
        draggable="false"
        referrerPolicy="no-referrer"
        onError={() => setOk(false)}
      />
    </>
  );
};

export const Portfolio = () => {
  const projects = useMemo(
    () =>
      dataportfolio.map((item, id) => {
        const layers = LAYERS.map(() => []);
        (item.stack || STACKS[item.title] || []).forEach((t) =>
          layers[layerOf(t)].push(t),
        );
        return { ...item, id, layers, tech: layers.flat() };
      }),
    [],
  );
  const n = projects.length;

  const [cur, setCur] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [step, setStep] = useState(-1);
  const [drag, setDrag] = useState({ x: 0, on: false });
  const [muted, setMuted] = useState(Sound.muted());
  const timers = useRef([]);
  const pt = useRef({ x: 0, max: 0 });

  const p = projects[cur];
  const pushed = useUpdated(repoFromLink(p && p.link));

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = () => {
    clear();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(3);
      return;
    }
    SAYS.forEach((_, s) => {
      timers.current.push(
        setTimeout(() => {
          setStep(s);
          Sound.tick(s * 3);
        }, s * STEP_MS),
      );
    });
    timers.current.push(
      setTimeout(() => setStep(-1), SAYS.length * STEP_MS + 1200),
    );
  };

  useEffect(() => () => clear(), []);

  const goTo = (i) => {
    if (n < 2 || i === cur) return;
    Sound.whoop();
    clear();
    setStep(-1);
    setFlipped(false);
    setCur(i);
  };

  const deal = (dir = 1) => goTo((cur + dir + n) % n);

  const back = () => {
    if (n < 2) return;
    Sound.pick();
    clear();
    setStep(-1);
    setFlipped(false);
    setCur((cur + n - 1) % n);
  };

  const shuffle = () => {
    if (n < 2) return;
    let i = cur;
    while (i === cur) i = Math.floor(Math.random() * n);
    goTo(i);
  };

  const flip = () => {
    const f = !flipped;
    setFlipped(f);
    clear();
    setStep(-1);
    Sound.flip();
    if (f) timers.current.push(setTimeout(run, 800));
  };

  const showNode = (i) => {
    clear();
    setStep(i);
    Sound.tick(i * 3);
  };

  const toggleSound = () => {
    const m = !muted;
    Sound.setMuted(m);
    setMuted(m);
    if (!m) Sound.pick();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      )
        return;
      if (e.key === "ArrowRight") deal(1);
      else if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const down = (e) => {
    if (e.target.closest("button, a")) return;
    pt.current = { x: e.clientX, max: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    setDrag({ x: 0, on: true });
  };

  const move = (e) => {
    if (drag.on) {
      const dx = e.clientX - pt.current.x;
      pt.current.max = Math.max(pt.current.max, Math.abs(dx));
      setDrag({ x: dx, on: true });
      return;
    }
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--mx", (px * 100).toFixed(1));
  };

  const up = () => {
    if (!drag.on) return;
    const dx = drag.x;
    setDrag({ x: 0, on: false });
    if (Math.abs(dx) > THROW) deal(dx > 0 ? -1 : 1);
    else if (pt.current.max < 6) flip();
  };

  const untilt = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50");
  };

  const spot = (e) => {
    e.currentTarget.style.setProperty("--sx", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY}px`);
  };

  if (!p) return null;

  const total = String(n).padStart(2, "0");
  const techCount = new Set(projects.flatMap((q) => q.tech)).size;
  const linkCount = projects.filter((q) => q.link).length;

  return (
    <HelmetProvider>
      <Helmet>
        <meta charSet="utf-8" />
        <title> Things I&rsquo;ve built | {meta.title} </title>
        <meta name="description" content={meta.description} />
      </Helmet>

      <div className="pf-page" onPointerMove={spot}>
        <Container className="About-header pf-wrap">
          <div className="pd-topbar">
            <div className="pd-brand">
              <span className="pd-mark" aria-hidden="true">PD</span>
              <span className="pd-brand-copy">
                <b>Project Deck</b>
                <small>{PORTFOLIO_DECK.code}</small>
              </span>
            </div>
            <span className="pd-topbar-note">{PORTFOLIO_DECK.edition}</span>
          </div>

          <header className="pf-head">
            <p className="pf-eyebrow">Selected work</p>
            <h1>Things I&rsquo;ve built. <GooGlyph tone="violet" className="liquid-hero-icon"><PiStack /></GooGlyph></h1>
            <p className="pf-lede">
              {n} full-stack builds, each with a screen, an engine and a place
              to keep the data. Swipe the reel, or tap a card to flip it and see
              what&rsquo;s under the hood.
            </p>
            <div className="pf-tools">
              <span className="pf-pill">
                <PiStack aria-hidden="true" />
                {n} cards in the deck
              </span>
              <button type="button" className="pf-pill" onClick={toggleSound}>
                {muted ? (
                  <PiSpeakerSlash aria-hidden="true" />
                ) : (
                  <PiSpeakerHigh aria-hidden="true" />
                )}
                {muted ? "Sound off" : "Sound on"}
              </button>
            </div>
          </header>

          <NovaDeck title={p.title} index={cur} total={n} />

          <section className="pd-deck" aria-label="Project dashboard">
            <article className="pd-widget pd-widget--lead">
              <span className="pd-k"><GooGlyph tone="lime"><PiStack /></GooGlyph>{PORTFOLIO_DECK.indexCode}</span>
              <strong>
                {pad(cur)} <i>/</i> {total}
              </strong>
              <small>{PORTFOLIO_DECK.deckNote}</small>
            </article>
            <article className="pd-widget">
              <span className="pd-k"><GooGlyph tone="violet"><PiCode /></GooGlyph>{PORTFOLIO_DECK.stackLabel}</span>
              <strong>{String(techCount).padStart(2, "0")}</strong>
              <small>{PORTFOLIO_DECK.stackNote}</small>
            </article>
            <article className="pd-widget">
              <span className="pd-k"><GooGlyph tone="blue"><PiLinkSimple /></GooGlyph>{PORTFOLIO_DECK.linksLabel}</span>
              <strong>{String(linkCount).padStart(2, "0")}</strong>
              <small>{PORTFOLIO_DECK.linksNote}</small>
            </article>
            <article className="pd-widget">
              <span className="pd-k"><GooGlyph tone="peach"><PiCrosshair /></GooGlyph>{PORTFOLIO_DECK.focusLabel}</span>
              <strong className="pd-focus-value">
                {p.tech.slice(0, 3).join(" · ") || "Full stack"}
              </strong>
              <small>{PORTFOLIO_DECK.focusNote}</small>
            </article>
          </section>

          <div
            className="pf-rail"
            style={{ "--p": (cur + 1) / n }}
            aria-hidden="true"
          >
            <span>
              {pad(cur)} / {total}
            </span>
            <b>
              <i />
            </b>
          </div>

          <div className="pf-reel">
            <p className="pf-big" aria-hidden="true" key={`n${cur}`}>
              {pad(cur)}
            </p>

            <div
              className="pf-stage"
              role="group"
              aria-roledescription="carousel"
              aria-label="My builds"
            >
              {projects.map((q, i) => {
                let o = (((i - cur) % n) + n) % n;
                if (o > n / 2) o -= n;
                const top = o === 0;
                const ao = Math.abs(o);
                const hidden = ao > 3;
                const flippedHere = top && flipped;
                return (
                  <div
                    key={q.id}
                    className={`pf-card${top ? " is-top" : ""}${hidden ? " is-hidden" : ""}${flippedHere ? " is-flipped" : ""}${top && drag.on ? " is-drag" : ""}`}
                    style={{
                      "--o": o,
                      "--ao": Math.min(ao, 4),
                      "--drag": top ? drag.x : 0,
                      zIndex: 20 - ao,
                    }}
                    role={top ? "group" : undefined}
                    aria-label={
                      top ? `Card ${cur + 1} of ${n}: ${q.title}` : undefined
                    }
                    aria-hidden={top ? undefined : true}
                    onPointerDown={top ? down : undefined}
                    onPointerMove={top ? move : undefined}
                    onPointerUp={top ? up : undefined}
                    onPointerCancel={top ? up : undefined}
                    onPointerLeave={top ? untilt : undefined}
                    onClick={top || hidden ? undefined : () => goTo(i)}
                  >
                    <div className="pf-tilt">
                      <div className="pf-faces">
                        <div className="pf-face" aria-hidden={flippedHere}>
                          <div className="pf-bar">
                            <span className="pf-dots" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                            <h3>{q.title}</h3>
                            <span className="pf-no">No. {pad(i)}</span>
                          </div>
                          <div className="pf-shot">
                            <Shot src={q.img} fill />
                          </div>
                          <ul className="pf-stats">
                            {LAYERS.map((L, k) => (
                              <li key={L.short}>
                                <span className="pf-ico">
                                  <Icon i={k} />
                                </span>
                                <small>{L.short}</small>
                                <b>{names(q, k).join(", ")}</b>
                              </li>
                            ))}
                          </ul>
                          <span className="pf-glint" aria-hidden="true" />
                        </div>

                        {top && (
                          <div
                            className="pf-face pf-back"
                            aria-hidden={!flipped}
                          >
                            <h3>Under the hood</h3>
                            <p className="pf-sub">{q.title}</p>
                            <div
                              className={`pf-trk${step >= 0 ? " is-run" : ""}`}
                              style={{ "--p": POS[Math.max(step, 0)] }}
                            >
                              <div className="pf-vr">
                                <i />
                              </div>
                              {LAYERS.map((L, k) => (
                                <button
                                  type="button"
                                  key={L.name}
                                  tabIndex={flipped ? 0 : -1}
                                  className={`pf-row${step >= 0 && NODE[step] === k ? " is-on" : ""}`}
                                  onClick={() => showNode(k)}
                                >
                                  <span className="pf-ico">
                                    <Icon i={k} />
                                  </span>
                                  <span>
                                    <b>{L.name}</b>
                                    <em>{names(q, k).join(", ")}</em>
                                    <small>{L.plain}</small>
                                  </span>
                                </button>
                              ))}
                            </div>
                            <p className="pf-say" aria-live="polite">
                              {step >= 0 ? SAYS[step] : IDLE}
                            </p>
                            <div className="pf-backbtns">
                              <button
                                type="button"
                                tabIndex={flipped ? 0 : -1}
                                onClick={run}
                              >
                                <PiPlay aria-hidden="true" />
                                Watch it work
                              </button>
                              <button
                                type="button"
                                tabIndex={flipped ? 0 : -1}
                                onClick={flip}
                              >
                                <PiArrowUUpLeft aria-hidden="true" />
                                Flip back
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pf-ctrl">
              <button
                type="button"
                className="pf-nav"
                onClick={back}
                aria-label="Previous card"
              >
                <Arrow dir={-1} />
              </button>
              <button type="button" className="pf-btn solid" onClick={flip}>
                <PiFlipHorizontal aria-hidden="true" />
                {flipped ? "Flip it back" : "Show me the guts"}
              </button>
              <button
                type="button"
                className="pf-nav"
                onClick={() => deal(1)}
                aria-label="Next card"
              >
                <Arrow dir={1} />
              </button>
              <button type="button" className="pf-btn" onClick={shuffle}>
                <PiShuffle aria-hidden="true" />
                Shuffle
              </button>
            </div>
            <p className="pf-hint">
              Drag the reel, tap a card. It&rsquo;s very flippable.
            </p>
          </div>

          <section className="pf-plate" aria-label={`About ${p.title}`}>
            <div className="pf-plate-no" aria-hidden="true">
              <b key={`pn${p.id}`}>{pad(cur)}</b>
              <small>of {total}</small>
            </div>
            <div className="pf-plate-copy">
              <h2 key={`t${p.id}`}>{p.title}</h2>
              <p className="pf-desc" key={`d${p.id}`}>
                {p.description}
              </p>
            </div>
            <div className="pf-plate-side">
              {p.tech.length > 0 && (
                <ul className="pf-chips" aria-label="Built with">
                  {p.layers.flatMap((group, k) =>
                    group.map((t) => (
                      <li key={t} className={`l${k}`} title={LAYERS[k].short}>
                        <TechIcon name={t} />{t}
                      </li>
                    )),
                  )}
                </ul>
              )}
              <div className="pf-actions">
                <a
                  className="pf-go"
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View project
                  <PiArrowUpRight aria-hidden="true" />
                </a>
                {pushed && (
                  <span className="pf-fresh">
                    <PiClockCounterClockwise aria-hidden="true" />
                    Updated {ago(pushed)}
                  </span>
                )}
              </div>
            </div>
          </section>

          <section className="pf-lineup" aria-label="All projects">
            <div className="pd-section-head">
              <span>{PORTFOLIO_DECK.lineupCode}</span>
              <h4><GooGlyph tone="blue"><PiSquaresFour /></GooGlyph>{PORTFOLIO_DECK.lineupTitle}</h4>
              <p>{PORTFOLIO_DECK.lineupNote}</p>
            </div>
            <ul>
              {projects.map((q, i) => (
                <li key={q.id}>
                  <button
                    type="button"
                    className={`pf-mini${i === cur ? " is-on" : ""}`}
                    aria-current={i === cur}
                    aria-label={q.title}
                    onClick={() => goTo(i)}
                  >
                    <span className="t">
                      <Shot src={q.img} />
                    </span>
                    <small>{q.title}</small>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <div className="pd-section-head pd-play-head">
            <span>{PORTFOLIO_DECK.playCode}</span>
            <h4><GooGlyph tone="lime"><PiGameController /></GooGlyph>{PORTFOLIO_DECK.playTitle}</h4>
            <p>{PORTFOLIO_DECK.playNote}</p>
          </div>
          <StackRush project={p} index={cur} total={n} onNext={() => deal(1)} />
        </Container>
      </div>
    </HelmetProvider>
  );
};
