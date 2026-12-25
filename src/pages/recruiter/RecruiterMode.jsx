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

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { GooGlyph, TechIcon } from "../../components/liquid";
import { toggleTheme, useTheme } from "../../components/themetoggle";
import {
  PiArrowCounterClockwise, PiArrowLeft, PiArrowUpRight, PiBriefcase,
  PiBrowsers, PiBuildings, PiChartBar, PiCheck, PiCode, PiCoffee, PiCommand,
  PiCopy, PiCpu, PiCube, PiDownloadSimple, PiEnvelopeSimple, PiFilePdf,
  PiFlowArrow, PiGauge, PiGithubLogo, PiGraduationCap, PiLightning,
  PiLinkedinLogo, PiListChecks, PiLockKey, PiMagnifyingGlass, PiMapPin,
  PiMoon, PiPersonSimple, PiPrinter, PiRocketLaunch, PiShieldCheck,
  PiSparkle, PiSquaresFour, PiStack, PiSun, PiTerminalWindow,
  PiTreeStructure, PiTrophy, PiUsersThree, PiYoutubeLogo,
} from "react-icons/pi";
import { dataportfolio, introdata, meta } from "../../content_option";
import { RESUME_SRC, RESUME_FILENAME } from "../home/panelsData";
import {
  RECRUITER, SIGNAL, STATS, EXPERIENCE, EDUCATION, CERTIFICATIONS, OPEN_SOURCE,
  SKILLS, FEATURED, FRONTEND, STACKS, WHY, FOCUS, CHECK, KINDS, PROOF, PERF,
} from "./recruiterData";
import "./RecruiterMode.css";

const R = RECRUITER;
const fullName = meta.title.split("|")[0].trim();
const KEY = "rm-a11y";
const SIZES = ["", "125%", "150%"];
const SIZE_NAMES = ["Normal", "Large", "Extra large"];

const SECTIONS = [
  { id: "rm-overview", label: "Overview", Icon: PiSquaresFour },
  { id: "rm-hackathons", label: "Hackathons", Icon: PiTrophy },
  { id: "rm-proof", label: "Proof", Icon: PiShieldCheck },
  { id: "rm-perf", label: "Performance", Icon: PiChartBar },
  { id: "rm-exp", label: "Experience", Icon: PiBriefcase },
  { id: "rm-projects", label: "Projects", Icon: PiStack },
  { id: "rm-skills", label: "Skills", Icon: PiCpu },
  { id: "rm-os", label: "Open source", Icon: PiGithubLogo },
  { id: "rm-contact", label: "Contact", Icon: PiEnvelopeSimple },
];


const HACKATHONS = [
  { name: "AgentEscrow", event: "Stellar Hacks: Full Orbit 2026", pitch: "Programmable escrow for AI-agent deliverables on Stellar Testnet. Soroban-enforced SHA-256 artifact matching, settlement, deadline refunds, and independently inspectable transactions.", tags: ["Rust", "Soroban", "Stellar Testnet", "Ollama", "Next.js"], repo: "AgentEscrow", live: "https://web-manu-bharadwajs-projects.vercel.app/", videos: [{ title: "Complete cinematic product demo", id: "1256864989", provider: "vimeo", url: "https://vimeo.com/1256864989" }] },
  { name: "STERILE OS", event: "Twilio Voice AI Hackathon · Track 1", pitch: "A voice-first surgical workflow simulation where Nova proposes actions, authorized humans approve them, and an auditable ledger records the outcome using synthetic data.", tags: ["Twilio Voice & SMS", "ConversationRelay", "Groq AI", "Neon PostgreSQL", "TypeScript"], repo: "Sterile-OS", live: "https://sterile-os.vercel.app/", videos: [{ title: "Extended product walkthrough", id: "1w97xpg0sxp--EZd_NI-i-B44GXzLZcRy", url: "https://drive.google.com/file/d/1w97xpg0sxp--EZd_NI-i-B44GXzLZcRy/view?usp=drive_link" }] },
  { name: "DEAD SIGNAL", event: "Twilio Voice AI Hackathon · Track 2 — Voice-First NPC", pitch: "An interactive sci-fi voice experience where callers speak to NOVA, an AI aboard a failing orbital station. Twilio ConversationRelay connects live telephone calls to a deterministic mission engine with revision-safe state, optional browser pairing and three distinct narrative endings.", tags: ["Twilio Voice", "ConversationRelay", "FastAPI", "Groq AI", "React & Three.js"], repo: "DeadSignal", live: "https://dead-signal-nova.onrender.com", videos: [{ title: "Extended product demo · 4:56", id: "12VTsExLMA9Er8kBHNydhjcz0oc3iTKv9", url: "https://drive.google.com/file/d/12VTsExLMA9Er8kBHNydhjcz0oc3iTKv9/view?usp=drive_link" }] },
  { name: "ContextHeist", event: "Hackathon prototype", pitch: "An evidence-driven AI knowledge challenge that exposes missing operational context and lets authorized humans validate answers.", tags: ["AI", "Knowledge validation", "Evidence"], repo: "ContextHeist", videos: [{ title: "Complete product walkthrough · 2:30", id: "1b_BAnanyuTCjIgtHj6l7CExUF8-uoYrG", url: "https://drive.google.com/file/d/1b_BAnanyuTCjIgtHj6l7CExUF8-uoYrG/view?pli=1" }] },
  { name: "NexusTwin", event: "Atlassian Codegeist 2026", pitch: "A Jira organizational digital twin that models dependency cascades, simulates disruptions and evaluates recovery options before human approval.", tags: ["Atlassian Forge", "Rovo AI", "React & TypeScript", "Graph algorithms"], repo: "NexusTwin", videos: [{ title: "Complete product demo · 4K", id: "9xYdDPa3ROs", provider: "youtube", url: "https://youtu.be/9xYdDPa3ROs?si=OTCDF_bfijDO_agY" }] },
  { name: "Floodveya", event: "GeeksforGeeks × OpenAI Build with Codex Challenge", pitch: "A disaster response and rescue coordination prototype featuring flood-aware routing, resource allocation and reproducible simulation.", tags: ["Graph algorithms", "Simulation", "Disaster response"], repo: "Floodveya", videos: [{ title: "Product full demo", id: "1Or-HNaM6qcOcM99AqurR5W7DsMm9QQcV", url: "https://drive.google.com/file/d/1Or-HNaM6qcOcM99AqurR5W7DsMm9QQcV/view?usp=drive_link" }] },
];

const PROFILES = [
  [R.linkedin, PiLinkedinLogo, "LinkedIn", "#2dd4bf"],
  [R.github, PiGithubLogo, "GitHub", "#f3e6c4"],
  [R.leetcode, PiCode, "LeetCode", "#e0b886"],
  [R.youtube, PiYoutubeLogo, "YouTube", "#c9956a"],
].filter(([h]) => h);

const STAT_UI = [
  [PiTrophy, "#e0b886"], [PiCode, "#14b8a6"], [PiYoutubeLogo, "#c9956a"],
  [PiGauge, "#5eead4"], [PiCube, "#d9b48a"], [PiLightning, "#cf9d6e"],
];
const WHY_UI = [[PiRocketLaunch, "#14b8a6"], [PiGauge, "#5eead4"], [PiCode, "#f3e6c4"]];
const JOB_UI = [
  [PiRocketLaunch, "#14b8a6"], [PiFlowArrow, "#d9b48a"], [PiYoutubeLogo, "#c9956a"],
  [PiBuildings, "#2dd4bf"], [PiUsersThree, "#e0b886"], [PiLockKey, "#f3e6c4"],
];
const SKILL_UI = [
  [PiCode, "#e0b886"], [PiTreeStructure, "#14b8a6"], [PiBrowsers, "#2dd4bf"],
  [PiCpu, "#cf9d6e"], [PiCube, "#d9b48a"], [PiSparkle, "#f3e6c4"],
];
const KIND_COL = { Live: "#14b8a6", Source: "#d9b48a", Profile: "#2dd4bf", "Résumé": "#e0b886" };
const PERF_COL = ["#14b8a6", "#cf9d6e", "#d9b48a", "#5eead4"];
const FE_COL = ["#2dd4bf", "#f3e6c4", "#14b8a6", "#e0b886"];
const LENS_ICON = {
  all: PiSquaresFour, backend: PiTreeStructure, frontend: PiBrowsers,
  fullstack: PiStack, java: PiCoffee, python: PiTerminalWindow,
};
const LENS_EXTRA = { java: ["Java"], python: ["Python"] };

const clip = (s = "", max = 110) => {
  const t = s.replace(/\s+/g, " ").replace(/;/g, ",").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
};
const mq = (q) => typeof window !== "undefined" && window.matchMedia && window.matchMedia(q).matches;
const loadPrefs = () => {
  const base = {
    size: 0, contrast: mq("(prefers-contrast: more)"), readable: false,
    calm: mq("(prefers-reduced-motion: reduce)"),
  };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === "object") {
      // Ignore the old recruiter-only theme preference; use the site theme.
      delete s.light;
      return { ...base, ...s };
    }
  } catch (e) {}
  return base;
};
const has = (p, t) => p.stack.some((s) => s === t || s.startsWith(`${t} `) || s.startsWith(`${t}-`));

const NewTab = () => <span className="rm-sr"> (opens in a new tab)</span>;
const Ext = ({ href, className, children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children}
    <NewTab />
  </a>
);
const MOTION = new Map([
  [PiTrophy, "hop"], [PiCode, "blink"], [PiYoutubeLogo, "pulse"], [PiGauge, "swing"],
  [PiCube, "spin"], [PiLightning, "zap"], [PiRocketLaunch, "lift"], [PiFlowArrow, "slide"],
  [PiBuildings, "rise"], [PiUsersThree, "pulse"], [PiLockKey, "swing"], [PiTreeStructure, "hop"],
  [PiBrowsers, "slide"], [PiCpu, "blink"], [PiSparkle, "spin"], [PiGithubLogo, "hop"],
  [PiLinkedinLogo, "pulse"], [PiEnvelopeSimple, "lift"],
]);
const Ico = ({ I, big }) => (
  <span className={`rm-ico m-${MOTION.get(I) || "float"}${big ? " is-big" : ""}`} aria-hidden="true">
    <I />
  </span>
);
const SecHead = ({ n, id, Icon, title, count, sub }) => (
  <div className="rm-sh">
    {n && <span className="rm-sec-n" aria-hidden="true">{n} /</span>}
    <h2 id={id} className="rm-h">
      <Icon aria-hidden="true" />
      {title}
      {count != null && <small>{count}</small>}
    </h2>
    {sub && <p className="rm-sub">{sub}</p>}
  </div>
);
const Thumb = ({ src }) => {
  const [ok, setOk] = useState(Boolean(src));
  if (!ok) return null;
  return (
    <span className="rm-thumb">
      <img src={src} alt="" loading="lazy" draggable="false" referrerPolicy="no-referrer" onError={() => setOk(false)} />
    </span>
  );
};
const VIZ_COL = ["#5eead4", "#e8c08a", "#c9956a", "#2dd4bf", "#f3e6c4"];
const ProofViz = ({ v, id }) => {
  if (!v) return null;
  const arc = v.type === "arc";
  const sweep = arc ? 75 : 100;
  const rot = arc ? 135 : -90;
  const grad = `url(#vg${id})`;
  let segs = [];
  if (v.type === "split") {
    const total = v.parts.reduce((n, x) => n + x.value, 0);
    let at = 0;
    segs = v.parts.map((x, i) => {
      const full = (x.value / total) * 100;
      const seg = { ...x, start: at, len: Math.max(0.5, full - 2.4), c: VIZ_COL[i % VIZ_COL.length] };
      at += full;
      return seg;
    });
  } else if (v.type === "count") {
    segs = [{ start: 0, len: 100, c: grad }];
  } else if (arc) {
    segs = [{ start: 0, len: Math.min(1, v.value / v.max) * sweep, c: grad }];
  } else {
    segs = [{ start: 0, len: Math.min(100, v.value), c: grad }];
  }
  const label = `${v.display} ${v.label}${v.sub ? `. ${v.sub}` : ""}`;
  return (
    <div className="rm-vizw">
      <div className={`rm-viz is-${v.type}`} role="img" aria-label={label}>
        <span className="rm-viz-s" aria-hidden="true" />
        <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`vg${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5eead4" />
              <stop offset="55%" stopColor="#e8c08a" />
              <stop offset="100%" stopColor="#c9956a" />
            </linearGradient>
          </defs>
          <circle className="rm-viz-t" cx="60" cy="60" r="56" pathLength="100" strokeDasharray="0.45 1.55" />
          <g transform={`rotate(${rot} 60 60)`}>
            <circle className="rm-viz-b" cx="60" cy="60" r="45" pathLength="100" strokeDasharray={`${sweep} 100`} />
            {segs.map((x, i) => (
              <circle
                key={i}
                className="rm-viz-a"
                cx="60" cy="60" r="45" pathLength="100"
                stroke={x.c}
                strokeDashoffset={-x.start}
                style={{ "--len": x.len }}
              />
            ))}
          </g>
          {v.type === "count" && <circle className="rm-viz-o" cx="60" cy="60" r="35" pathLength="100" strokeDasharray="2 3" />}
        </svg>
        <div className="rm-viz-c">
          <b>{v.display}</b>
          <small>{v.label}</small>
        </div>
      </div>
      {v.type === "split" ? (
        <ul className="rm-viz-leg" aria-hidden="true">
          {segs.map((x) => (
            <li key={x.label}><i style={{ background: x.c }} />{x.label}{v.parts.length < 4 ? <b>{x.value}</b> : null}</li>
          ))}
        </ul>
      ) : (
        v.sub && <p className="rm-viz-sub" aria-hidden="true">{v.sub}</p>
      )}
    </div>
  );
};
const Switch = ({ on, onChange, children, hint }) => (
  <button type="button" role="switch" aria-checked={on} className="rm-switch" onClick={() => onChange(!on)}>
    <span className="rm-switch-t"><b>{children}</b><small>{hint}</small></span>
    <span className="rm-switch-s" aria-hidden="true"><i /><em>{on ? "On" : "Off"}</em></span>
  </button>
);

// Keep the evidence readable immediately, without per-frame React renders.
const Count = ({ value }) => <b>{value}</b>;

// Video embeds are independent documents. Mount only on request.
const HackathonVideo = ({ id, name, provider }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="rm-hack-screen">
      {loaded ? (
        <iframe src={provider === "youtube" ? `https://www.youtube.com/embed/${id}` : provider === "vimeo" ? `https://player.vimeo.com/video/${id}` : `https://drive.google.com/file/d/${id}/preview`} title={`${name} — demo video`} allow="autoplay; fullscreen" allowFullScreen />
      ) : (
        <button type="button" className="rm-hack-play" onClick={() => setLoaded(true)} aria-label={`Load ${name} demo video`}>
          <PiYoutubeLogo aria-hidden="true" /> Load video
        </button>
      )}
    </div>
  );
};

const Palette = ({ items, onPick, onClose }) => {
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const input = useRef(null);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((x) => `${x.label} ${x.group} ${x.hint || ""}`.toLowerCase().includes(s)) : items;
  }, [q, items]);
  useEffect(() => { if (input.current) input.current.focus(); }, []);
  useEffect(() => { setAt(0); }, [q]);
  useEffect(() => {
    const el = document.getElementById(`rm-opt-${at}`);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }, [at]);
  const key = (e) => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setAt((n) => Math.min(list.length - 1, n + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAt((n) => Math.max(0, n - 1)); }
    else if (e.key === "Enter" && list[at]) { e.preventDefault(); onPick(list[at]); }
  };
  let last = "";
  return (
    <div className="rm-pal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="rm-pal" role="dialog" aria-modal="true" aria-label="Jump to anything" onKeyDown={key}>
        <div className="rm-pal-in">
          <PiMagnifyingGlass aria-hidden="true" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="rm-pal-list"
            aria-activedescendant={list[at] ? `rm-opt-${at}` : undefined}
            aria-label="Search sections, projects and links"
            placeholder="Search sections, projects, technologies, links"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="button" className="rm-link" onClick={onClose}>Close</button>
        </div>
        <ul id="rm-pal-list" role="listbox" className="rm-pal-l" aria-label="Results">
          {list.length === 0 && <li role="presentation" className="rm-pal-e">Nothing matches “{q}”. Try a technology or a project name.</li>}
          {list.map((x, i) => {
            const head = x.group !== last;
            last = x.group;
            const I = x.Icon;
            return (
              <Fragment key={x.id}>
                {head && <li role="presentation" className="rm-pal-g">{x.group}</li>}
                <li
                  id={`rm-opt-${i}`}
                  role="option"
                  aria-selected={i === at}
                  className={`rm-pal-o${i === at ? " is-on" : ""}`}
                  onMouseMove={() => setAt(i)}
                  onClick={() => onPick(x)}
                >
                  <I aria-hidden="true" />
                  <span>{x.label}</span>
                  {x.hint && <small>{x.hint}</small>}
                </li>
              </Fragment>
            );
          })}
        </ul>
        <p className="rm-pal-f">Arrow keys to move, Enter to open, Esc to close.</p>
      </div>
    </div>
  );
};

export const RecruiterMode = () => {
  const [params] = useSearchParams();
  const fk = (params.get("focus") || "").trim().toLowerCase();
  const startKey = Object.prototype.hasOwnProperty.call(FOCUS, fk) ? fk : "all";
  const [lens, setLens] = useState(startKey);
  const [tech, setTech] = useState("All");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("All");
  const [prefs, setPrefs] = useState(loadPrefs);
  const theme = useTheme();
  const [panel, setPanel] = useState(false);
  const [palette, setPalette] = useState(false);
  const [active, setActive] = useState(SECTIONS[0].id);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const h1 = useRef(null);
  const root = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const progress = root.current?.querySelector(".rm-prog i");
    if (!progress) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = document.documentElement;
      const ratio = Math.max(0, Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)));
      progress.style.setProperty("--p", ratio.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    if (ro && root.current) ro.observe(root.current);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || prefs.calm || mq("(prefers-reduced-motion: reduce)") || typeof IntersectionObserver === "undefined") return undefined;
    const targets = el.querySelectorAll(".rm-top, .rm-dash > .rm-panel, .rm-sec .rm-sh, .rm-sec .rm-panel, .rm-end");
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        io.unobserve(target);
        if (target.dataset.rmSeen) continue;
        target.dataset.rmSeen = "true";
        // Avoid starting a reveal on already-visible content after a fast scroll.
        if (!target.matches(":focus-within")) target.classList.add("rm-reveal");
      }
    }, { rootMargin: "0px 0px 100px 0px", threshold: 0 });
    targets.forEach((target) => { if (!target.dataset.rmSeen && !target.querySelector(".rm-panel")) io.observe(target); });
    return () => io.disconnect();
  }, [prefs.calm, lens, tech, query, kind]);
  useEffect(() => { if (h1.current) h1.current.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    const el = root.current;
    const bar = el && el.querySelector(".rm-top");
    if (!bar) return undefined;
    const measure = () => el.style.setProperty("--toph", `${bar.offsetHeight}px`);
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    return () => ro.disconnect();
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {} }, [prefs]);
  useEffect(() => {
    const html = document.documentElement;
    const before = html.style.fontSize;
    html.style.fontSize = SIZES[prefs.size] || before;
    return () => { html.style.fontSize = before; };
  }, [prefs.size]);
  useEffect(() => {
    if (!copied) return undefined;
    const id = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(id);
  }, [copied]);
  useEffect(() => {
    if (palette) { opener.current = document.activeElement; return; }
    const el = opener.current;
    if (el && el.focus) el.focus({ preventScroll: true });
    opener.current = null;
  }, [palette]);
  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      const typing = t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName || "") || t.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setPalette((v) => !v);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (seen[0]) setActive((current) => current === seen[0].target.id ? current : seen[0].target.id);
    }, { rootMargin: "-18% 0px -66% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const set = (patch, message) => { setPrefs((p) => ({ ...p, ...patch })); setNote(message); };
  const resetPrefs = () => {
    setPrefs({ size: 0, contrast: false, readable: false, calm: false });
    setNote("Accessibility options reset.");
  };
  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefs.calm || mq("(prefers-reduced-motion: reduce)") ? "instant" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
    setActive(id);
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(R.email);
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = R.email;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(t);
    }
    setCopied(true);
    setNote("Email address copied.");
  };

  const projects = useMemo(() => {
    const pins = new Map(FEATURED.map((f, i) => [f.title, { ...f, rank: i }]));
    return dataportfolio
      .map((item, i) => {
        const pin = pins.get(item.title);
        return {
          ...item,
          stack: (pin && pin.stack) || item.stack || STACKS[item.title] || [],
          link: (pin && pin.link) || item.link,
          repo: pin && pin.repo,
          demo: (pin && pin.demo) || item.demo,
          pitch: pin ? pin.pitch : clip(item.description),
          featured: Boolean(pin),
          rank: pin ? pin.rank : FEATURED.length + i,
        };
      })
      .sort((a, b) => a.rank - b.rank);
  }, []);

  const topTechs = useMemo(() => {
    const count = {};
    projects.forEach((p) => p.stack.forEach((t) => { count[t] = (count[t] || 0) + 1; }));
    return Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([t]) => t);
  }, [projects]);

  const f = lens === "all" ? null : FOCUS[lens];
  const lensMatch = (p) => !f || f.techs.length === 0 || p.stack.some((t) => f.techs.includes(t));
  const qn = query.trim().toLowerCase();
  const shown = projects.filter(
    (p) => lensMatch(p) && (tech === "All" || has(p, tech)) && (!qn || `${p.title} ${p.stack.join(" ")}`.toLowerCase().includes(qn)),
  );
  const lit = (() => {
    if (!f && tech === "All") return null;
    const s = new Set(tech === "All" ? [] : [tech]);
    if (f) {
      if (f.techs.length === 0) return null;
      f.techs.forEach((t) => s.add(t));
      (LENS_EXTRA[lens] || []).forEach((t) => s.add(t));
      projects.filter(lensMatch).forEach((p) => p.stack.forEach((t) => s.add(t)));
    }
    return s;
  })();
  const pills = ["All", ...topTechs, ...(tech !== "All" && !topTechs.includes(tech) ? [tech] : [])];
  const proofs = PROOF.filter((p) => kind === "All" || p.kinds.includes(kind));

  const pick = (k) => {
    setLens(k);
    setTech("All");
    setNote(`Showing the ${k === "all" ? "full" : FOCUS[k].label} view.`);
  };
  const openTech = (t) => {
    setTech(t);
    setQuery("");
    setNote(`Showing projects built with ${t}.`);
    jump("rm-projects");
  };

  const items = useMemo(
    () => [
      ...SECTIONS.map((s) => ({ id: s.id, group: "Go to", label: s.label, Icon: s.Icon, sec: s.id })),
      { id: "a-resume", group: "Actions", label: "Download résumé (PDF)", Icon: PiDownloadSimple, act: "resume" },
      R.email && { id: "a-mail", group: "Actions", label: `Email ${R.email}`, Icon: PiEnvelopeSimple, href: `mailto:${R.email}` },
      R.email && { id: "a-copy", group: "Actions", label: "Copy email address", Icon: PiCopy, act: "copy" },
      { id: "a-print", group: "Actions", label: "Print or save as PDF", Icon: PiPrinter, act: "print" },
      ...PROFILES.map(([h, I, label]) => ({ id: `p-${label}`, group: "Profiles", label, Icon: I, href: h, ext: true })),
      ...projects.filter((p) => p.link).map((p) => ({
        id: `j-${p.title}`, group: "Projects", label: p.title, Icon: PiArrowUpRight, href: p.link, ext: true, hint: p.stack.join(", "),
      })),
    ].filter(Boolean),
    [projects],
  );
  const run = (x) => {
    opener.current = null;
    setPalette(false);
    if (x.sec) { jump(x.sec); return; }
    if (x.act === "resume") {
      const a = document.createElement("a");
      a.href = RESUME_SRC;
      a.download = RESUME_FILENAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    if (x.act === "copy") { copyEmail(); return; }
    if (x.act === "print") { window.print(); return; }
    if (x.href) {
      if (x.ext) window.open(x.href, "_blank", "noopener,noreferrer");
      else window.location.href = x.href;
    }
  };

  const techCount = (t) => projects.filter((p) => has(p, t)).length;

  return (
    <HelmetProvider>
      <Helmet>
        <meta charSet="utf-8" />
        <title> Recruiter dashboard | {meta.title}</title>
        <meta name="description" content={`${fullName}, ${R.role}. Résumé, proof, performance results, experience, skills and projects in one dashboard.`} />
      </Helmet>

      <div
        className="rm"
        ref={root}
        data-js="on"
        data-size={prefs.size}
        data-theme={theme}
        data-contrast={prefs.contrast ? "high" : "normal"}
        data-readable={prefs.readable ? "on" : "off"}
        data-calm={prefs.calm ? "on" : "off"}

      >
        <div className="rm-bg" aria-hidden="true" />
        <div className="rm-prog" aria-hidden="true"><i /></div>
        <div className="rm-wrap">
          <nav className="rm-top rm-panel" aria-label="Page tools">
            <span className="rm-brand" aria-hidden="true">MB<span>.</span></span>
            <Link to="/" className="rm-back"><PiArrowLeft aria-hidden="true" />Main site</Link>
            <span className="rm-tag">Recruiter dashboard</span>
            <div className="rm-tools">
              <button type="button" className="rm-link" onClick={() => setPalette(true)} aria-haspopup="dialog">
                <PiMagnifyingGlass aria-hidden="true" />Search
                <kbd aria-hidden="true">Ctrl K</kbd>
              </button>
              <button type="button" className="rm-link" onClick={() => setNote(`${toggleTheme() === "dark" ? "Dark" : "Light"} theme on.`)} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
                {theme === "light" ? <PiMoon aria-hidden="true" /> : <PiSun aria-hidden="true" />}
                {theme === "light" ? "Dark" : "Light"}
              </button>
              <button type="button" className="rm-link" aria-expanded={panel} aria-controls="rm-a11y" onClick={() => setPanel((v) => !v)}>
                <PiPersonSimple aria-hidden="true" />Accessibility
              </button>
              <button type="button" className="rm-link" onClick={() => window.print()}>
                <PiPrinter aria-hidden="true" />Print
              </button>
            </div>
          </nav>

          {panel && (
            <section id="rm-a11y" className="rm-a11y rm-panel" aria-labelledby="rm-a11y-h">
              <h2 id="rm-a11y-h">Accessibility options</h2>
              <p className="rm-a11y-p">Your choices are saved on this device. Your system settings for contrast and reduced motion are respected automatically.</p>
              <div className="rm-a11y-g">
                <div role="group" aria-labelledby="rm-size-l">
                  <p id="rm-size-l" className="rm-a11y-l">Text size</p>
                  <div className="rm-seg">
                    {SIZE_NAMES.map((name, i) => (
                      <button type="button" key={name} aria-pressed={prefs.size === i} onClick={() => set({ size: i }, `Text size set to ${name}.`)}>{name}</button>
                    ))}
                  </div>
                </div>
                <Switch on={prefs.contrast} hint="Black on white with strong borders" onChange={(v) => set({ contrast: v }, `High contrast ${v ? "on" : "off"}.`)}>High contrast</Switch>
                <Switch on={prefs.readable} hint="Plain font, wider letter and line spacing" onChange={(v) => set({ readable: v }, `Readable font and spacing ${v ? "on" : "off"}.`)}>Readable font</Switch>
                <Switch on={prefs.calm} hint="Turns off animation and movement" onChange={(v) => set({ calm: v }, `Calm motion ${v ? "on" : "off"}.`)}>Calm motion</Switch>
              </div>
              <button type="button" className="rm-btn" onClick={resetPrefs}><PiArrowCounterClockwise aria-hidden="true" />Reset all options</button>
            </section>
          )}
          <p className="rm-sr" role="status" aria-live="polite">{note}</p>

          <div className="rm-dash" aria-label="Dashboard overview">
            <article className="rm-panel rm-widget">
              <div className="rm-widget-h"><PiLightning aria-hidden="true" /><span>Status</span><i /></div>
              <b>{SIGNAL.status}</b>
              <small>{SIGNAL.response}</small>
            </article>
            <article className="rm-panel rm-widget">
              <div className="rm-widget-h"><PiSparkle aria-hidden="true" /><span>Works best in</span></div>
              <b>{SIGNAL.focus}</b>
              <small>{SIGNAL.stack}</small>
            </article>
            <article className="rm-panel rm-widget is-wide">
              <div className="rm-widget-h"><PiListChecks aria-hidden="true" /><span>Latest</span></div>
              <ul className="rm-log">
                {SIGNAL.log.map((l) => (
                  <li key={l.time + l.text} data-tone={l.tone}>
                    <b>{l.time}</b><span>{l.text}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rm-panel rm-widget is-wide rm-widget-act">
              <div className="rm-widget-h"><PiCommand aria-hidden="true" /><span>Take action</span></div>
              <div className="rm-row">
                <a className="rm-btn is-solid" href={RESUME_SRC} download={RESUME_FILENAME}><PiDownloadSimple aria-hidden="true" />Résumé</a>
                {R.email && <a className="rm-btn" href={`mailto:${R.email}`}><PiEnvelopeSimple aria-hidden="true" />Email</a>}
                <button type="button" className="rm-btn" onClick={() => setPalette(true)}><PiMagnifyingGlass aria-hidden="true" />Jump to anything</button>
              </div>
            </article>
          </div>

          <div className="rm-shell">
            <nav className="rm-rail" aria-label="Sections">
              <ul>
                {SECTIONS.map((s) => {
                  const n = s.id === "rm-proof" ? PROOF.length : s.id === "rm-projects" ? projects.length : null;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="rm-rail-a"
                        data-tip={s.label}
                        aria-current={active === s.id ? "true" : undefined}
                        onClick={(e) => { e.preventDefault(); jump(s.id); }}
                      >
                        <s.Icon aria-hidden="true" />
                        <span>{s.label}</span>
                        {n != null && <small>{n}</small>}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a className="rm-btn is-solid rm-rail-cta" href={RESUME_SRC} download={RESUME_FILENAME}>
                <PiDownloadSimple aria-hidden="true" /><span className="rm-sr">Résumé (PDF)</span>
              </a>
            </nav>

            <div className="rm-main">
              <section id="rm-overview" tabIndex={-1} aria-labelledby="rm-name" className="rm-sec rm-hero">
                <div className="rm-id rm-panel">
                  {R.openTo && <p className="rm-live"><i aria-hidden="true" />{R.openTo}</p>}
                  <h1 id="rm-name" ref={h1} tabIndex={-1}>{fullName}</h1>
                  <p className="rm-role">
                    <span>{R.role}</span>
                    {R.location && <span className="rm-loc"><PiMapPin aria-hidden="true" />{R.location}</span>}
                  </p>
                  <p className="rm-pitch">{R.pitch || introdata.description}</p>
                  <div className="rm-cta">
                    <a className="rm-btn is-solid is-big" href={RESUME_SRC} download={RESUME_FILENAME}><PiDownloadSimple aria-hidden="true" />Download résumé</a>
                    {R.email && <a className="rm-btn is-big" href={`mailto:${R.email}`}><PiEnvelopeSimple aria-hidden="true" />Email me</a>}
                    <Ext className="rm-btn is-big" href={RESUME_SRC}><PiFilePdf aria-hidden="true" />Read résumé online</Ext>
                  </div>
                  <ul className="rm-links" aria-label="Profiles">
                    {PROFILES.map(([h, I, label, c]) => (
                      <li key={label}><Ext className="rm-soc" href={h}><Ico I={I} c={c} />{label}</Ext></li>
                    ))}
                  </ul>
                </div>

                <aside className="rm-check rm-panel" aria-labelledby="rm-check-h">
                  <h2 id="rm-check-h" className="rm-h"><PiListChecks aria-hidden="true" />Start here</h2>
                  <p className="rm-sub">Three things worth opening before anything else.</p>
                  <ul>
                    {CHECK.map((c) => (
                      <li key={c.label}>
                        <Ext className="rm-check-i" href={c.href}>
                          <b>{c.value}</b>
                          <span>{c.label}</span>
                          <em>{c.to}<PiArrowUpRight aria-hidden="true" /></em>
                        </Ext>
                      </li>
                    ))}
                  </ul>
                </aside>
              </section>

              <section aria-labelledby="rm-stats-h" className="rm-sec">
                <h2 id="rm-stats-h" className="rm-sr">Numbers at a glance. Each one opens its proof.</h2>
                <ul className="rm-stats">
                  {STATS.map((s, i) => {
                    const [I, c] = STAT_UI[i % STAT_UI.length];
                    const inner = (
                      <>
                        <Ico I={I} c={c} />
                        <Count value={s.value} calm={prefs.calm} />
                        <span>{s.label}</span>
                        <small>{s.sub}</small>
                        {s.spark && (
                          <span className="rm-spark" aria-hidden="true">
                            {s.spark.map((h, i) => <i key={i} style={{ height: `${h * 10}%` }} />)}
                          </span>
                        )}
                      </>
                    );
                    return (
                      <li key={s.label}>
                        {s.href ? <Ext className="rm-stat rm-panel is-link" href={s.href}>{inner}</Ext> : <div className="rm-stat rm-panel">{inner}</div>}
                      </li>
                    );
                  })}
                </ul>
              </section>

              {WHY.length > 0 && (
                <section aria-labelledby="rm-why-h" className="rm-sec">
                  <h2 id="rm-why-h" className="rm-sr">Why hire me</h2>
                  <ul className="rm-why">
                    {WHY.map((w, i) => (
                      <li key={w.title} className="rm-panel">
                        <Ico I={WHY_UI[i % 3][0]} c={WHY_UI[i % 3][1]} big />
                        <b>{w.title}</b>
                        <span>{w.text}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="rm-lens rm-panel" aria-labelledby="rm-lens-h">
                <h2 id="rm-lens-h" className="rm-h"><PiSparkle aria-hidden="true" />I am hiring for</h2>
                <div className="rm-pills" role="group" aria-label="Tailor this page to a role">
                  {[["all", { label: "Everything" }], ...Object.entries(FOCUS)].map(([k, v]) => {
                    const I = LENS_ICON[k] || PiSquaresFour;
                    return (
                      <button type="button" key={k} aria-pressed={lens === k} onClick={() => pick(k)}>
                        <GooGlyph tone="lime" className="liquid-inline"><I aria-hidden="true" /></GooGlyph>{v.label}
                      </button>
                    );
                  })}
                </div>
                <p className="rm-sub">Skills and projects below re-sort to match. {shown.length} of {projects.length} projects fit this view.</p>
              </section>

              <section id="rm-hackathons" tabIndex={-1} aria-labelledby="rm-hackathons-h" className="rm-sec">
                <SecHead id="rm-hackathons-h" Icon={PiTrophy} title="Recent hackathons" count={`${HACKATHONS.length} projects · ${HACKATHONS.reduce((n, h) => n + h.videos.length, 0)} demos`} sub="From challenge to working prototype. Explore the engineering, watch the product in action, and inspect the source." />
                <style>{`
                  #rm-hackathons{container-type:inline-size}
                  .rm-hack-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;align-items:stretch}
                  .rm-hack-card{--hack-pad:clamp(.85rem,1.5vw,1.25rem);padding:var(--hack-pad);display:flex;flex-direction:column;gap:.85rem;min-width:0;height:100%;background:linear-gradient(145deg,var(--inner),transparent 50%),var(--card)}
                  .rm-hack-card h3{font:800 clamp(1.5rem,3vw,2rem)/1.15 var(--disp);overflow-wrap:anywhere}
                  .rm-hack-top{display:flex;align-items:center;justify-content:space-between;gap:.7rem;color:var(--blue)}
                  .rm-hack-top small{font-weight:700;letter-spacing:.1em;text-transform:uppercase}
                  .rm-hack-event{font-weight:700;color:var(--sun)}
                  .rm-hack-card p{color:var(--cmuted)}
                  .rm-hack-video{display:grid;gap:.65rem;margin-top:auto;padding-top:.8rem;border-top:1px solid var(--line)}
                  .rm-hack-screen{aspect-ratio:16/9;position:relative;overflow:hidden;margin-inline:calc(-1 * var(--hack-pad));width:calc(100% + 2 * var(--hack-pad));min-height:0;border-block:1px solid var(--line);background:var(--base)}
                  .rm-hack-screen iframe{display:block;width:100%;height:100%;border:0}
                  .rm-hack-caption{display:flex;align-items:center;gap:.45rem;font-size:.88rem;font-weight:700;min-height:2.8em}
                  .rm-hack-card .rm-row .rm-btn{flex:1 1 8rem;min-width:0;justify-content:center;text-align:center}
                  @container (max-width: 620px){.rm-hack-grid{grid-template-columns:1fr}}
                  .rm-hack-caption svg{color:var(--blue);flex-shrink:0}
                  @media print{.rm-hack-screen{display:none}.rm-hack-card{break-inside:avoid}}
                `}</style>
                <div className="rm-hack-grid">
                  {HACKATHONS.map((h, i) => (
                    <article key={h.repo} className="rm-panel rm-hack-card">
                      <div className="rm-hack-top"><Ico I={h.repo === "Sterile-OS" ? PiShieldCheck : h.repo === "DeadSignal" ? PiSparkle : h.repo === "ContextHeist" ? PiCpu : h.repo === "NexusTwin" ? PiTreeStructure : PiFlowArrow} big /><small>Build / 0{i + 1}</small></div>
                      <div><p className="rm-hack-event">{h.event}</p><h3>{h.name}</h3></div>
                      <p>{h.pitch}</p>
                      <ul className="rm-chips" aria-label="Engineering highlights">{h.tags.map(t => <li key={t} className="rm-chip">{t}</li>)}</ul>
                      <div className="rm-row">{h.live && <Ext className="rm-btn is-solid" href={h.live}><PiBrowsers aria-hidden="true" />Live site <PiArrowUpRight aria-hidden="true" /></Ext>}<Ext className={`rm-btn${h.live ? "" : " is-solid"}`} href={`https://github.com/Manu577228/${h.repo}`}><PiGithubLogo aria-hidden="true" />Explore source <PiArrowUpRight aria-hidden="true" /></Ext></div>
                      {h.videos.map(v => (
                        <div key={v.id} className="rm-hack-video">
                          <div className="rm-hack-caption"><PiYoutubeLogo aria-hidden="true" />{v.title}</div>
                          <HackathonVideo id={v.id} name={h.name} provider={v.provider} />
                          <div className="rm-row"><Ext className="rm-btn" href={v.url || `https://drive.google.com/file/d/${v.id}/view`}><PiArrowUpRight aria-hidden="true" />{v.provider === "youtube" ? "Open in YouTube" : v.provider === "vimeo" ? "Open in Vimeo" : "Open in Google Drive"}</Ext></div>
                        </div>
                      ))}
                    </article>
                  ))}
                </div>
              </section>

              <section id="rm-proof" tabIndex={-1} aria-labelledby="rm-proof-h" className="rm-sec">
                <SecHead n="02" id="rm-proof-h" Icon={PiShieldCheck} title="Proof" count={`${PROOF.length} claims`} sub="Every claim on this page, with the place to check it. Live apps, source code, public profiles and the résumé." />
                <div className="rm-pills is-sm" role="group" aria-label="Filter proof by type">
                  {["All", ...KINDS].map((k) => (
                    <button type="button" key={k} aria-pressed={k === kind} onClick={() => { setKind(k); setNote(`Showing ${k === "All" ? "all proof" : `${k} proof`}.`); }}>{k}</button>
                  ))}
                </div>
                <ul className="rm-proof">
                  {proofs.map((p) => (
                    <li key={p.claim} className="rm-panel rm-prow">
                      <ProofViz v={p.viz} id={PROOF.indexOf(p)} />
                      <div className="rm-prow-t">
                        <p className="rm-prow-c">{p.claim}</p>
                        <p className="rm-prow-d">{p.detail}</p>
                        <ul className="rm-kinds" aria-label="Proof type">
                          {p.kinds.map((k) => <li key={k} style={{ "--c": KIND_COL[k] }}>{k}</li>)}
                        </ul>
                      </div>
                      <div className="rm-row">
                        {p.links.map((l) => (
                          <Ext key={l.label} className="rm-btn" href={l.resume ? RESUME_SRC : l.href}>
                            <PiArrowUpRight aria-hidden="true" />{l.label}
                          </Ext>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="rm-perf" tabIndex={-1} aria-labelledby="rm-perf-h" className="rm-sec">
                <SecHead n="03" id="rm-perf-h" Icon={PiChartBar} title="Performance" count="k6 results" sub="Load and stress test results for the systems I shipped. Bars show p95 latency on a 0 to 500 ms scale, shorter is better." />
                <ul className="rm-perf">
                  {PERF.map((t, i) => (
                    <li key={t.id} className="rm-panel rm-test" style={{ "--c": PERF_COL[i % PERF_COL.length] }}>
                      <span className="rm-test-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{t.system}<span>{t.test}</span></h3>
                      <p className="rm-test-s">{t.setup}</p>
                      <dl className="rm-met">
                        {t.metrics.map((m) => (
                          <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
                        ))}
                      </dl>
                      {t.p95 != null && (
                        <div className="rm-bar" role="img" aria-label={`p95 latency ${t.p95} milliseconds on a 0 to 500 millisecond scale`}>
                          <i style={{ transform: `scaleX(${Math.min(1, t.p95 / 500)})` }} />
                          <b>{t.p95} ms</b>
                        </div>
                      )}
                      <div className="rm-row">
                        <Ext className="rm-btn is-solid" href={t.href}><PiArrowUpRight aria-hidden="true" />Live app</Ext>
                        <Ext className="rm-btn" href={t.repo}><PiGithubLogo aria-hidden="true" />Source</Ext>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="rm-exp" tabIndex={-1} aria-labelledby="rm-exp-h" className="rm-sec">
                <SecHead n="04" id="rm-exp-h" Icon={PiBriefcase} title="Experience" count={`${EXPERIENCE.length} roles`} sub="Roles, dates and what was built. The résumé and LinkedIn carry the same history." />
                <div className="rm-row rm-exp-a">
                  <Ext className="rm-btn" href={RESUME_SRC}><PiFilePdf aria-hidden="true" />Résumé</Ext>
                  {R.linkedin && <Ext className="rm-btn" href={R.linkedin}><PiLinkedinLogo aria-hidden="true" />LinkedIn</Ext>}
                </div>
                <ol className="rm-line">
                  {EXPERIENCE.map((e, i) => {
                    const [I, c] = JOB_UI[i % JOB_UI.length];
                    return (
                      <li key={e.org + e.role} className="rm-job rm-panel" style={{ "--c": c }}>
                        <span className="rm-job-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                        <Ico I={I} c={c} big />
                        <div className="rm-job-b">
                          <div className="rm-job-h">
                            <h3>{e.link ? <Ext href={e.link}>{e.org}</Ext> : e.org}</h3>
                            {e.when && <span className="rm-job-w">{e.when}</span>}
                          </div>
                          <p className="rm-job-r">{e.role}</p>
                          {e.metrics && e.metrics.length > 0 && (
                            <ul className="rm-chips" aria-label="Highlights">{e.metrics.map((m) => <li key={m} className="rm-chip is-hot">{m}</li>)}</ul>
                          )}
                          <ul className="rm-pts">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              <section id="rm-projects" tabIndex={-1} aria-labelledby="rm-proj-h" className="rm-sec">
                <SecHead n="05" id="rm-proj-h" Icon={PiStack} title="Projects" count={`${projects.length} full-stack builds`} sub="Every build opens as a live app. Featured ones also link to their source." />
                <div className="rm-find">
                  <label className="rm-search">
                    <PiMagnifyingGlass aria-hidden="true" />
                    <span className="rm-sr">Search projects by name or technology</span>
                    <input type="search" value={query} placeholder="Search by name or technology" onChange={(e) => setQuery(e.target.value)} />
                  </label>
                  <div className="rm-pills is-sm" role="group" aria-label="Filter projects by technology">
                    {pills.map((t) => (
                      <button type="button" key={t} aria-pressed={t === tech} onClick={() => setTech(t)}><TechIcon name={t} />{t}</button>
                    ))}
                  </div>
                </div>
                {shown.length === 0 ? (
                  <p className="rm-empty rm-panel">No project matches this filter. Choose All or clear the search to see every project.</p>
                ) : (
                  <ul className="rm-projects">
                    {shown.map((p, i) => (
                      <li key={p.title}>
                        <article className={`rm-proj rm-panel${p.featured ? " is-pin" : ""}`} style={{ "--c": FE_COL[i % 4] }}>
                          <span className="rm-proj-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                          <Thumb src={p.img} />
                          <div className="rm-proj-b">
                            <h3>{p.title}{p.featured && <em>Featured</em>}</h3>
                            <p className="rm-proj-d">{p.pitch}</p>
                            <ul className="rm-chips" aria-label="Built with">{p.stack.map((t) => <li key={t} className="rm-chip is-sm"><TechIcon name={t} />{t}</li>)}</ul>
                            <div className="rm-row">
                              {p.link && <Ext className="rm-btn is-solid" href={p.link}><PiArrowUpRight aria-hidden="true" />Live demo</Ext>}
                              {p.repo && <Ext className="rm-btn" href={p.repo}><PiGithubLogo aria-hidden="true" />Source</Ext>}
                              {p.demo && <Ext className="rm-btn" href={p.demo}><PiYoutubeLogo aria-hidden="true" />Watch demo</Ext>}
                            </div>
                          </div>
                        </article>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="rm-foot" role="status" aria-live="polite">
                  Showing {shown.length} of {projects.length} projects{tech !== "All" ? ` built with ${tech}` : ""}{f ? ` for the ${f.label} view` : ""}.
                </p>

                <h3 className="rm-h2">Frontend apps <small>{FRONTEND.length} live</small></h3>
                <ul className="rm-projects">
                  {FRONTEND.map((p, i) => (
                    <li key={p.title}>
                      <article className="rm-proj rm-panel" style={{ "--c": FE_COL[i % 4] }}>
                        <span className="rm-proj-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                        <div className="rm-proj-b">
                          <h3>{p.title}</h3>
                          <p className="rm-proj-d">{p.pitch}</p>
                          <ul className="rm-chips" aria-label="Built with">{p.stack.map((t) => <li key={t} className="rm-chip is-sm"><TechIcon name={t} />{t}</li>)}</ul>
                          <div className="rm-row">
                            <Ext className="rm-btn is-solid" href={p.link}><PiArrowUpRight aria-hidden="true" />Live demo</Ext>
                            <Ext className="rm-btn" href={p.repo}><PiGithubLogo aria-hidden="true" />Source</Ext>
                          </div>
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="rm-skills" tabIndex={-1} aria-labelledby="rm-skills-h" className="rm-sec">
                <SecHead n="06" id="rm-skills-h" Icon={PiCpu} title="Skills" sub="A number beside a skill is how many projects use it. Select one to see those projects." />
                <dl className="rm-skills">
                  {SKILLS.map((g, i) => {
                    const [I, c] = SKILL_UI[i % SKILL_UI.length];
                    return (
                      <div key={g.group} className="rm-panel rm-sk" style={{ "--c": c }}>
                        <dt><Ico I={I} c={c} />{g.group}</dt>
                        <dd>
                          <ul className="rm-chips">
                            {g.items.map((t) => {
                              const n = techCount(t);
                              const cls = `rm-chip${lit && lit.has(t) ? " is-lit" : ""}${lit && !lit.has(t) ? " is-dim" : ""}`;
                              return (
                                <li key={t}>
                                  {n > 0 ? (
                                    <button type="button" className={`${cls} is-btn`} aria-label={`${t}, used in ${n} ${n === 1 ? "project" : "projects"}. Show them.`} onClick={() => openTech(t)}>
                                      <TechIcon name={t} />{t}<b>{n}</b>
                                    </button>
                                  ) : (
                                    <span className={cls}><TechIcon name={t} />{t}</span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                {(EDUCATION.length > 0 || CERTIFICATIONS.length > 0) && (
                  <div className="rm-edu rm-panel">
                    <h3 className="rm-h2"><PiGraduationCap aria-hidden="true" />Education</h3>
                    <ul className="rm-plain">
                      {EDUCATION.map((e) => (
                        <li key={e.name}><b>{e.name}</b><span>{e.where}{e.when ? `, ${e.when}` : ""}</span></li>
                      ))}
                      {CERTIFICATIONS.map((c) => (
                        <li key={c.name}><b>{c.name}</b>{c.where && <span>{c.where}</span>}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              <section id="rm-os" tabIndex={-1} aria-labelledby="rm-os-h" className="rm-sec">
                <SecHead n="07" id="rm-os-h" Icon={PiGithubLogo} title="Open source" sub="Public repositories anyone can read, run and review." />
                <ul className="rm-os">
                  {OPEN_SOURCE.map((o, i) => (
                    <li key={o.title}>
                      <Ext className="rm-panel rm-osc is-link" href={o.href}>
                        <Ico I={[PiCube, PiTreeStructure, PiLightning][i % 3]} c={["#d9b48a", "#5eead4", "#cf9d6e"][i % 3]} big />
                        <b>{o.title}</b>
                        <span>{o.text}</span>
                        <em>Open repo<PiArrowUpRight aria-hidden="true" /></em>
                      </Ext>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="rm-contact" tabIndex={-1} aria-labelledby="rm-contact-h" className="rm-sec rm-end rm-panel">
                <p className="rm-end-n" aria-hidden="true">{SIGNAL.contact}</p>
                <h2 id="rm-contact-h">Hiring for a software engineer? Start here.</h2>
                <p className="rm-sub">{R.openTo || "Open to roles"}. Pick whichever way is quickest for you.</p>
                <div className="rm-cta">
                  {R.email && <a className="rm-btn is-solid is-big" href={`mailto:${R.email}`}><PiEnvelopeSimple aria-hidden="true" />Email {fullName.split(" ")[0]}</a>}
                  {R.email && (
                    <button type="button" className="rm-btn is-big" onClick={copyEmail}>
                      {copied ? <PiCheck aria-hidden="true" /> : <PiCopy aria-hidden="true" />}
                      {copied ? "Copied" : R.email}
                    </button>
                  )}
                  <a className="rm-btn is-big" href={RESUME_SRC} download={RESUME_FILENAME}><PiDownloadSimple aria-hidden="true" />Download résumé</a>
                </div>
                <ul className="rm-links" aria-label="Profiles">
                  {PROFILES.map(([h, I, label, c]) => (
                    <li key={label}><Ext className="rm-soc" href={h}><Ico I={I} c={c} />{label}</Ext></li>
                  ))}
                  <li><Link className="rm-soc" to="/contact"><Ico I={PiEnvelopeSimple} c="#14b8a6" />Contact form</Link></li>
                </ul>
                <p className="rm-hint"><PiCommand aria-hidden="true" />Press / or Ctrl K on this page to jump to any section, project or link.</p>
              </section>
            </div>
          </div>
        </div>

        <div className="rm-dock" role="group" aria-label="Quick actions">
          <a href={RESUME_SRC} download={RESUME_FILENAME}><PiDownloadSimple aria-hidden="true" />Résumé</a>
          {R.email && <a href={`mailto:${R.email}`}><PiEnvelopeSimple aria-hidden="true" />Email</a>}
          {R.linkedin && <Ext href={R.linkedin}><PiLinkedinLogo aria-hidden="true" />LinkedIn</Ext>}
          <button type="button" onClick={() => setPalette(true)} aria-haspopup="dialog"><PiMagnifyingGlass aria-hidden="true" />Jump</button>
        </div>

        {palette && <Palette items={items} onPick={run} onClose={() => setPalette(false)} />}
      </div>
    </HelmetProvider>
  );
};

export default RecruiterMode;
