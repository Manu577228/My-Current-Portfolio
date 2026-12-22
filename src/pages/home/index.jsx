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

import { useCallback, useEffect, useRef, useState } from "react";
import "./style.css";
import "./HomeCalm.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import {
  AiArrowRight,
  AiArrowUp,
  AiArrowUpRight,
  AiBolt,
  AiBriefcase,
  AiClock,
  AiHeart,
  AiKeys,
  AiLayers,
  AiProjects,
  AiRadar,
  AiSend,
  AiUser,
} from "./AnimatedIcons";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import PortraitGate from "./PortraitGate";
import HomeNova from "./HomeNova";
import { SupportPanel, HirePanel } from "./HomePanels";
import RecruiterBeacon from "./RecruiterBeacon";
import { HOME_DECK } from "./homeFantasticData";
import { GooGlyph, TechIcon } from "../../components/liquid";
import { PiPause, PiPlay, PiTrophy } from "react-icons/pi";

const fullName = meta.title.split("|")[0].trim();

const calm = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !calm();

const Reveal = ({ as: Tag = "div", delay = 0, className = "", children, ...rest }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`hc-reveal${seen ? " is-in" : ""} ${className}`}
      style={{ "--d": delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

const Clock = () => {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hx-pill hx-clock hf-clock">
      <AiClock />
      Your time <b>{now}</b>
    </span>
  );
};

const Door = ({ to, title, note, onOpen, solid, icon }) => {
  const cls = `hc-door${solid ? " hc-door--solid" : ""}`;
  const inner = (
    <>
      <span className="hc-door-i" aria-hidden="true">
        <GooGlyph tone="lime" className="liquid-inline">{icon}</GooGlyph>
      </span>
      <span className="hc-door-t">{title}</span>
      <span className="hc-door-note">{note}</span>
      <span className="hc-door-a" aria-hidden="true">
        {onOpen ? <AiArrowUpRight /> : <AiArrowRight />}
      </span>
    </>
  );

  if (onOpen) {
    return (
      <button
        type="button"
        className={cls}
        title={note}
        onClick={(e) => onOpen(e.currentTarget.getBoundingClientRect())}
        aria-haspopup="dialog"
      >
        {inner}
      </button>
    );
  }
  return (
    <Link to={to} className={cls} title={note}>
      {inner}
    </Link>
  );
};

const TiltPortrait = ({ src }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    if (!canHover()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.classList.add("is-live");
    el.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.classList.remove("is-live");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div className="hx-art hx-rise hc-art" style={{ "--n": 2 }}>
      <div
        className="hx-tilt"
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="hx-photo">
          <img src={src} alt="Portrait" />
        </div>
      </div>
    </div>
  );
};

const trackDoor = (e) => {
  if (!canHover()) return;
  const door = e.target.closest ? e.target.closest(".hc-door") : null;
  if (!door) return;
  const r = door.getBoundingClientRect();
  door.style.setProperty("--mx", `${e.clientX - r.left}px`);
  door.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Fact = ({ icon, code, title, text }) => (
  <article className="hc-fact">
    <span className="hc-fact-i" aria-hidden="true">
      <GooGlyph tone="violet" className="liquid-inline">{icon}</GooGlyph>
    </span>
    <span className="hc-fact-b">
      <span className="hc-fact-k">{code}</span>
      <strong>{title}</strong>
      <small>{text}</small>
    </span>
  </article>
);

const RECENT_BUILDS = [
  { name: "AgentEscrow", event: "Stellar Hacks: Full Orbit 2026", stack: ["Stellar", "Soroban", "Rust", "Next.js", "Ollama"], demo: "https://vimeo.com/1256864989", live: "https://web-manu-bharadwajs-projects.vercel.app/", repo: "https://github.com/Manu577228/AgentEscrow" },
  { name: "STERILE OS", event: "Twilio Voice AI Hackathon · Track 1", stack: ["Twilio", "ConversationRelay", "Groq AI", "Neon", "TypeScript"] },
  { name: "DEAD SIGNAL", event: "Twilio Voice AI Hackathon · Track 2", stack: ["Twilio", "ConversationRelay", "FastAPI", "Groq AI", "Three.js"] },
  { name: "ContextHeist", event: "Netlify Unwrapped 2026 · Track 2", stack: ["AI", "Knowledge validation", "Evidence"] },
  { name: "NexusTwin", event: "Atlassian Codegeist 2026", stack: ["Atlassian Forge", "Rovo AI", "React", "TypeScript"] },
  { name: "Floodveya", event: "GeeksforGeeks × OpenAI Codex Challenge", stack: ["Graph algorithms", "Simulation", "Disaster response"] },
  { name: "Floodveya", event: "AGENTRA 2K26", stack: ["Graph algorithms", "Simulation", "Disaster response"] },
  { name: "Floodveya", event: "Open Agentic Web Challenge by Cognizant", stack: ["Graph algorithms", "Simulation", "Disaster response"] },
  { name: "Floodveya", event: "Creators AI Winter Challenge", stack: ["Graph algorithms", "Simulation", "Disaster response"] },
];

const HackathonSignal = () => {
  const [paused, setPaused] = useState(false);
  const tiles = () => RECENT_BUILDS.map((build, i) => (
    <li className="hc-build-tile" key={`${build.name}-${build.event}`}>
      <span className="hc-build-index" aria-hidden="true"><GooGlyph tone={["lime","violet","blue","peach"][i % 4]}><PiTrophy /></GooGlyph>0{i + 1}</span>
      <div className="hc-build-info">
        <span className="hc-build-event">{build.event}</span>
        <strong>{build.name}</strong>
        <div className="hc-build-stack">{build.stack.map(tech => <span key={tech}><TechIcon name={tech} />{tech}</span>)}</div>
        {build.demo && <div className="hc-build-links"><a href={build.demo} target="_blank" rel="noopener noreferrer">Watch demo ↗</a><a href={build.live} target="_blank" rel="noopener noreferrer">Live site ↗</a><a href={build.repo} target="_blank" rel="noopener noreferrer">Source ↗</a></div>}
      </div>
    </li>
  ));

  return (
    <section className={`hc-build-signal${paused ? " is-paused" : ""}`} aria-labelledby="hc-build-heading">
      <style>{`
        .hc-build-signal{min-width:0;margin:0 0 clamp(.85rem,2vw,1.5rem);padding:.75rem;border:1px solid var(--hc-line2);border-radius:1.15rem;background:linear-gradient(120deg,rgba(var(--hc-acc-rgb),.10),transparent 55%),var(--sheet);box-shadow:0 12px 34px -25px rgba(var(--hc-acc-rgb),.5)}
        .hc-build-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.55rem .9rem;padding:0 .2rem .65rem}
        .hc-build-heading{display:flex;align-items:center;gap:.6rem;min-width:0}
        .hc-build-beacon{display:grid;place-items:center;flex:none;width:2rem;height:2rem;border-radius:.65rem;background:rgba(var(--hc-acc-rgb),.14);color:var(--acc);font-size:1.05rem}
        .hc-build-heading h2{margin:0;color:var(--ink);font:800 clamp(.8rem,1.5vw,.98rem)/1.25 var(--hc-wide)}
        .hc-build-heading small{display:block;margin-top:.15rem;color:var(--t55);font:600 .67rem/1.3 var(--hc-sans)}
        .hc-build-actions{display:flex;align-items:center;gap:.4rem}
        .hc-build-actions button,.hc-build-actions a{display:inline-flex;align-items:center;justify-content:center;gap:.3rem;padding:.35rem .65rem;min-height:2rem;border:1px solid var(--hc-line2);border-radius:.6rem;background:transparent;color:var(--ink);text-decoration:none;font:700 .72rem/1.2 var(--hc-sans);cursor:pointer}
        .hc-build-actions a{color:var(--acc);border-color:rgba(var(--hc-acc-rgb),.45)}
        .hc-build-actions :is(button,a):hover{background:rgba(var(--hc-acc-rgb),.13)}
        .hc-build-actions :is(button,a):focus-visible,.hc-build-window:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
        .hc-build-window{min-width:0;overflow:hidden;border-radius:.8rem}
        .hc-build-track{display:flex;width:max-content;animation:hc-build-loop 37s linear infinite}
        .hc-build-group{display:flex;flex:none;align-items:stretch;gap:.55rem;list-style:none;margin:0;padding:0 .55rem 0 0}
        .hc-build-tile{display:flex;align-items:center;gap:.7rem;flex:none;padding:.6rem .85rem;border:1px solid var(--hc-line);border-radius:.75rem;background:var(--paper);min-width:16rem;max-width:25rem}
        .hc-build-index{flex:none;font:800 1.4rem/1 var(--hc-wide);letter-spacing:-.07em;color:var(--acc);opacity:.75}
        .hc-build-info{min-width:0;display:grid;gap:.22rem}
        .hc-build-event{font:600 .68rem/1.25 var(--hc-sans);color:var(--t55)}
        .hc-build-info strong{font:800 .98rem/1.15 var(--hc-wide);color:var(--ink)}
        .hc-build-stack{display:flex;flex-wrap:wrap;gap:.22rem}
        .hc-build-links{display:flex;gap:.65rem;flex-wrap:wrap;margin-top:.25rem}.hc-build-links a{font:700 .67rem/1.3 var(--hc-sans);color:var(--acc);text-decoration:underline;text-underline-offset:3px}.hc-build-links a:focus-visible{outline:2px solid var(--acc);outline-offset:2px}.hc-build-stack span{font:700 .64rem/1.2 var(--hc-sans);padding:.2rem .4rem;border-radius:.35rem;background:rgba(var(--hc-acc-rgb),.11);color:var(--acc)}
        .hc-build-window:hover .hc-build-track,.hc-build-window:focus-within .hc-build-track{animation-play-state:paused}
        .hc-build-signal.is-paused .hc-build-window{overflow-x:auto}
        .hc-build-signal.is-paused .hc-build-track{animation:none}
        .hc-build-signal.is-paused .hc-build-copy{display:none}
        @keyframes hc-build-loop{to{transform:translateX(-50%)}}
        @media(max-width:575.98px){
          .hc-build-signal{padding:.55rem}
          .hc-build-head{gap:.4rem;padding-bottom:.5rem}
          .hc-build-tile{min-width:14rem;max-width:19rem;padding:.55rem .65rem}
          .hc-build-actions button,.hc-build-actions a{padding:.35rem .5rem}
        }
        @media(prefers-reduced-motion:reduce){
          .hc-build-track{animation:none}
          .hc-build-copy,.hc-build-pause{display:none}
          .hc-build-window{overflow-x:auto}
        }
      `}</style>
      <div className="hc-build-head">
        <div className="hc-build-heading">
          <span className="hc-build-beacon" aria-hidden="true"><AiRadar /></span>
          <div>
            <h2 id="hc-build-heading">Recent hackathons participated</h2>
            <small>{RECENT_BUILDS.length} entries · Events &amp; engineering stacks</small>
          </div>
        </div>
        <div className="hc-build-actions">
          <button className="hc-build-pause" type="button" aria-pressed={paused} onClick={() => setPaused(p => !p)}>
            {paused ? <PiPlay aria-hidden="true" /> : <PiPause aria-hidden="true" />} {paused ? "Resume motion" : "Pause motion"}
          </button>
          <Link to="/recruiter">Recruiter mode <AiArrowUpRight /></Link>
        </div>
      </div>
      <div className="hc-build-window" tabIndex={0} role="region" aria-label="Recent hackathon projects and technology stacks">
        <div className="hc-build-track">
          <ul className="hc-build-group">{tiles()}</ul>
          <ul className="hc-build-group hc-build-copy" aria-hidden="true">{tiles()}</ul>
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  const rootRef = useRef(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [panel, setPanel] = useState(null);

  const closePanel = useCallback(() => {
    setPanel(null);
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.has("support") || u.searchParams.has("hire")) {
        u.searchParams.delete("support");
        u.searchParams.delete("hire");
        window.history.replaceState(
          window.history.state,
          "",
          u.pathname + u.search + u.hash,
        );
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.has("support")) setPanel({ kind: "support", from: null });
    else if (q.has("hire")) setPanel({ kind: "hire", from: null });
  }, []);

  const [still] = useState(() => calm());

  const toTop = () => {
    if (rootRef.current)
      rootRef.current.scrollIntoView({
        behavior: still ? "auto" : "smooth",
        block: "start",
      });
  };

  const roles = [
    introdata.animated.first,
    introdata.animated.second,
    introdata.animated.third,
    introdata.animated.fourth,
    introdata.animated.fifth,
    introdata.animated.sixth,
  ].filter(Boolean);

  const words = fullName.split(" ");

  return (
    <HelmetProvider>
      <section id="home" className="home hx-root hc-root" ref={rootRef}>
        <Helmet>
          <meta charSet="utf-8" />
          <title> {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <svg
          width="0"
          height="0"
          style={{ position: "absolute" }}
          aria-hidden="true"
          focusable="false"
        >
          <filter id="hx-rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="2"
              seed="4"
              result="n"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <div className="hc-bg" aria-hidden="true">
          <i />
          <i />
          <b className="hc-stars" />
        </div>

        <div className="hc-frame">
          <RecruiterBeacon />

          <header className="hc-top hc-in" style={{ "--n": 0 }}>
            <div className="hc-brand">
              <span className="hc-mark" aria-hidden="true">MB</span>
              <span className="hc-brand-text">
                <b>{fullName}</b>
                <small>{HOME_DECK.code}</small>
              </span>
            </div>

            <div className="hx-meta hc-meta">
              <span className="hx-pill hx-live">
                <i />
                {introdata.title}
              </span>
              <HomeNova />
              <Clock />
            </div>
          </header>

          <div className="hc-hero">
            <main className="hc-main">
              <p className="hc-eyebrow hc-in" style={{ "--n": 1 }}>
                <span>{HOME_DECK.index}</span>
                <i aria-hidden="true" />
              </p>

              <h1 className="hc-name" aria-label={fullName}>
                {words.map((word, i) => (
                  <span className="hc-line" key={i} aria-hidden="true">
                    <span style={{ "--l": i }}>{word}</span>
                  </span>
                ))}
              </h1>

              <div className="hc-signal hc-in" style={{ "--n": 4 }}>
                <div className="hc-signal-top">
                  <span className="hc-signal-label">
                    <i aria-hidden="true" />
                    {HOME_DECK.signal}
                  </span>
                  <button
                    type="button"
                    className="hc-notes"
                    onClick={() => setNotesOpen((v) => !v)}
                    aria-expanded={notesOpen}
                  >
                    {notesOpen ? HOME_DECK.introHide : HOME_DECK.intro}
                  </button>
                </div>
                <div className="hc-role">
                  {still ? (
                    <span>{roles[0]}</span>
                  ) : (
                    <Typewriter
                      options={{
                        strings: roles,
                        autoStart: true,
                        loop: true,
                        deleteSpeed: 10,
                      }}
                    />
                  )}
                </div>
                <p className={`hc-desc ${notesOpen ? "is-open" : "is-clamped"}`}>
                  {introdata.description}
                </p>
              </div>

            </main>

            <aside className="hc-visual hc-in" style={{ "--n": 3 }} aria-label="Portrait and portrait puzzle">
              <PortraitGate src={introdata.your_img_url} name={fullName}>
                <TiltPortrait src={introdata.your_img_url} />
              </PortraitGate>
              <div className="hc-visual-foot">
                <span>{introdata.title}</span>
                <span>{HOME_DECK.scan}</span>
              </div>
            </aside>
          </div>

          <nav
            className="hc-doors hc-in"
            style={{ "--n": 5 }}
            aria-label="Explore"
            onPointerMove={trackDoor}
          >
            <Door
              to="/portfolio"
              title="Projects"
              note="Things I have built"
              icon={<AiProjects />}
            />
            <Door
              to="/about"
              title="About me"
              note="Who I am and where I have worked"
              icon={<AiUser />}
            />
            <Door
              title="Hire me"
              note="View or download my resume"
              icon={<AiBriefcase />}
              solid
              onOpen={(from) => setPanel({ kind: "hire", from })}
            />
            <Door
              to="/contact"
              title="Contact me"
              note="Say hello"
              icon={<AiSend />}
            />
          </nav>

          <HackathonSignal />

          <Reveal className="hc-facts">
            <Fact icon={<AiRadar />} code="Status" title="Open to build" text="Product, platform and frontend work" />
            <Fact icon={<AiLayers />} code="Stack" title="React + Spring" text="React, Angular, Java, Python, Django" />
            <Fact icon={<AiBolt />} code="Focus" title="Fast by default" text="Indexes before clusters, metrics before myths" />
            <Fact icon={<AiKeys />} code="Mode" title="Keyboard ready" text="Puzzle, Nova, panels and reduced motion" />
          </Reveal>

          <footer className="hc-footer">
            <Reveal className="hc-foot">
              <div className="hc-foot-copy">
                <span className="hc-foot-k">Support me</span>
                <h2>
                  If something I built helped you, chip in.
                </h2>
                <p>
                  Scan a UPI code in India, or use PayPal.Me from anywhere else.
                  Every bit keeps the tutorials and open-source work coming.
                </p>
              </div>
              <button
                type="button"
                className="hc-support"
                onClick={(e) =>
                  setPanel({
                    kind: "support",
                    from: e.currentTarget.getBoundingClientRect(),
                  })
                }
                aria-haspopup="dialog"
              >
                <AiHeart className="hc-support-i" />
                <span>Support my work</span>
                <span className="hc-support-go" aria-hidden="true">
                  <AiArrowUpRight />
                </span>
              </button>
            </Reveal>

            <div className="hc-foot-base">
              <span>{HOME_DECK.edition}</span>
              <button type="button" className="hc-top-btn" onClick={toTop}>
                Back to top
                <AiArrowUp />
              </button>
            </div>
          </footer>
        </div>

        {panel && panel.kind === "support" && (
          <SupportPanel
            themeRef={rootRef}
            from={panel.from}
            onClose={closePanel}
          />
        )}
        {panel && panel.kind === "hire" && (
          <HirePanel
            themeRef={rootRef}
            from={panel.from}
            onClose={closePanel}
            name={fullName}
          />
        )}
      </section>
    </HelmetProvider>
  );
};
