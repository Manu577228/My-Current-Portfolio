import { useCallback, useEffect, useRef, useState } from "react";
import "./style.css";
import "./HomeCalm.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import {
  PiArrowRight,
  PiArrowUp,
  PiArrowUpRight,
  PiBriefcase,
  PiClock,
  PiHandHeart,
  PiPaperPlaneTilt,
  PiSquaresFour,
  PiUserCircle,
} from "react-icons/pi";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import PortraitGate from "./PortraitGate";
import HomeNova from "./HomeNova";
import { SupportPanel, HirePanel } from "./HomePanels";
import RecruiterBeacon from "./RecruiterBeacon";
import { HOME_CAPABILITIES, HOME_DECK } from "./homeFantasticData";

const fullName = meta.title.split("|")[0].trim();

/* Adds items to the first group whose label matches, or creates the group. */
const mergeItems = (groups, test, items, fallbackLabel) => {
  const at = groups.findIndex((g) => test.test(g.label));
  if (at === -1) return [...groups, { label: fallbackLabel, items }];
  const have = new Set(groups[at].items.map((i) => i.toLowerCase()));
  const fresh = items.filter((i) => !have.has(i.toLowerCase()));
  return groups.map((g, i) =>
    i === at ? { ...g, items: [...g.items, ...fresh] } : g,
  );
};

const CAPABILITIES = mergeItems(
  mergeItems(
    mergeItems(HOME_CAPABILITIES, /working\s*set/i, ["Redis"], "Working set"),
    /host|deploy/i,
    ["Vercel", "Netlify", "Render", "Neon DB"],
    "Hosting",
  ),
  /^(db|data)/i,
  ["PostgreSQL"],
  "Database",
);

const calm = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !calm();

/* Soft scroll reveal: fades a block in once, the first time it is seen. */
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
      <PiClock aria-hidden="true" />
      Your time <b>{now}</b>
    </span>
  );
};

/* One calm row in the index list. */
const Door = ({ to, title, note, onOpen, solid, icon }) => {
  const cls = `hc-door${solid ? " hc-door--solid" : ""}`;
  const inner = (
    <>
      <span className="hc-door-i" aria-hidden="true">
        {icon}
      </span>
      <span className="hc-door-t">{title}</span>
      <span className="hc-door-note">{note}</span>
      <span className="hc-door-a" aria-hidden="true">
        {onOpen ? <PiArrowUpRight /> : <PiArrowRight />}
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

/* Lets each tile's soft light follow the pointer. */
const trackDoor = (e) => {
  if (!canHover()) return;
  const door = e.target.closest ? e.target.closest(".hc-door") : null;
  if (!door) return;
  const r = door.getBoundingClientRect();
  door.style.setProperty("--mx", `${e.clientX - r.left}px`);
  door.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Fact = ({ code, title, text }) => (
  <article className="hc-fact">
    <span className="hc-fact-k">{code}</span>
    <strong>{title}</strong>
    <small>{text}</small>
  </article>
);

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

        {/* slow, breathing light behind everything */}
        <div className="hc-bg" aria-hidden="true">
          <i />
          <i />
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
                  icon={<PiSquaresFour />}
                />
                <Door
                  to="/about"
                  title="About me"
                  note="Who I am and where I have worked"
                  icon={<PiUserCircle />}
                />
                <Door
                  title="Hire me"
                  note="View or download my resume"
                  icon={<PiBriefcase />}
                  solid
                  onOpen={(from) => setPanel({ kind: "hire", from })}
                />
                <Door
                  to="/contact"
                  title="Contact me"
                  note="Say hello"
                  icon={<PiPaperPlaneTilt />}
                />
              </nav>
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

          <Reveal className="hc-facts">
            <Fact code="Status" title="Open to build" text="Product, platform and frontend work" />
            <Fact code="Stack" title="React + Spring" text="React, Angular, Java, Python, Django" />
            <Fact code="Focus" title="Fast by default" text="Indexes before clusters, metrics before myths" />
            <Fact code="Mode" title="Keyboard ready" text="Puzzle, Nova, panels and reduced motion" />
          </Reveal>

          <Reveal as="section" className="hc-sec" aria-labelledby="hc-cap-title">
            <div className="hc-sec-head">
              <span>{HOME_DECK.capabilitiesCode}</span>
              <h2 id="hc-cap-title">{HOME_DECK.capabilitiesTitle}</h2>
              <p>{HOME_DECK.capabilitiesSub}</p>
            </div>
            <ul className="hc-cap-list">
              {CAPABILITIES.map((group) => (
                <li className="hc-cap-row" key={group.label}>
                  <span className="hc-cap-label">{group.label}</span>
                  <ul className="hc-cap-items">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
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
                <PiHandHeart aria-hidden="true" className="hc-support-i" />
                <span>Support my work</span>
                <span className="hc-support-go" aria-hidden="true">
                  <PiArrowUpRight />
                </span>
              </button>
            </Reveal>

            <div className="hc-foot-base">
              <span>{HOME_DECK.edition}</span>
              <button type="button" className="hc-top-btn" onClick={toTop}>
                Back to top
                <PiArrowUp aria-hidden="true" />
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