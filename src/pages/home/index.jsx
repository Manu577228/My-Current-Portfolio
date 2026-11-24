import { useCallback, useEffect, useRef, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import {
  PiArrowRight,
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
import ProofBoard from "./ProofBoard";
import RecruiterBeacon from "./RecruiterBeacon";
import { HOME_CAPABILITIES, HOME_DECK } from "./homeFantasticData";

const fullName = meta.title.split("|")[0].trim();

const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

const Door = ({ to, title, note, onOpen, solid, icon }) => {
  const cls = `hx-door${solid ? " hx-door--solid" : ""}`;
  const inner = (
    <>
      {icon && (
        <span className="hx-door-i" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="hx-door-t">{title}</span>
      <span className="hx-sr">. {note}</span>
      {!onOpen && <PiArrowRight className="hx-door-a" aria-hidden="true" />}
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
    <div className="hx-art hx-rise hf-art" style={{ "--n": 2 }}>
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

const ConsoleCard = ({ code, title, text }) => (
  <article className="hf-console-card">
    <span className="hf-console-k">{code}</span>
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

  const [still] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const roles = [
    introdata.animated.first,
    introdata.animated.second,
    introdata.animated.third,
    introdata.animated.fourth,
    introdata.animated.fifth,
    introdata.animated.sixth,
  ].filter(Boolean);

  const words = fullName.split(" ");
  const longest = Math.max(...words.map((w) => w.length), 4);

  return (
    <HelmetProvider>
      <section id="home" className="home hx-root hf-root" ref={rootRef}>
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

        <div className="hx-frame hf-frame">
          <RecruiterBeacon />

          <header className="hf-topbar">
            <div className="hf-brand hx-rise" style={{ "--n": 0 }}>
              <span className="hf-mark" aria-hidden="true">MB</span>
              <span className="hf-brand-text">
                <b>{fullName}</b>
                <small>{HOME_DECK.code}</small>
              </span>
            </div>

            <div className="hx-meta hf-meta hx-rise" style={{ "--n": 0 }}>
              <span className="hx-pill hx-live">
                <i />
                {introdata.title}
              </span>
              <HomeNova />
              <Clock />
            </div>
          </header>

          <div className="hx-hero hf-hero">
            <main className="hx-main hf-main">
              <p className="hf-eyebrow hx-rise" style={{ "--n": 1 }}>
                <span>{HOME_DECK.index}</span>
                <i aria-hidden="true" />
              </p>

              <h1 className="hx-name hf-name hx-rise" style={{ "--n": 1 }} aria-label={fullName}>
                {words.map((word, i) => (
                  <span className="hx-line" key={i} aria-hidden="true">
                    <span
                      style={{
                        "--l": i,
                        "--k": Math.min(
                          1.7,
                          longest / Math.max(word.length, 1),
                        ).toFixed(2),
                      }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h1>
              <span className="hf-name-rule" aria-hidden="true" />

              <div className="hx-panel hf-rolecard hx-rise" style={{ "--n": 3 }}>
                <div className="hf-rolecard-top">
                  <span className="hf-role-label">
                    <i aria-hidden="true" />
                    {HOME_DECK.signal}
                  </span>
                  <button
                    type="button"
                    className="hf-notes-toggle"
                    onClick={() => setNotesOpen((v) => !v)}
                    aria-expanded={notesOpen}
                  >
                    {notesOpen ? HOME_DECK.introHide : HOME_DECK.intro}
                  </button>
                </div>
                <div className="hx-role hf-role">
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
                <p className={`hx-desc hf-desc ${notesOpen ? "is-open" : "is-clamped"}`}>
                  {introdata.description}
                </p>
              </div>

              <nav
                className="hx-doors hf-doors hx-rise"
                style={{ "--n": 4 }}
                aria-label="Explore"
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
                  title="Support me"
                  note="Chip in over UPI or PayPal"
                  icon={<PiHandHeart />}
                  onOpen={(from) => setPanel({ kind: "support", from })}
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

            <aside className="hf-visual" aria-label="Portrait and portrait puzzle">
              <PortraitGate src={introdata.your_img_url} name={fullName}>
                <TiltPortrait src={introdata.your_img_url} />
              </PortraitGate>
              <div className="hf-visual-foot">
                <span>{introdata.title}</span>
                <span>{HOME_DECK.scan}</span>
              </div>
            </aside>

            <div className="hf-console hx-rise" style={{ "--n": 5 }}>
              <ConsoleCard code="Status" title="Open to build" text="Product, platform and frontend work" />
              <ConsoleCard code="Stack" title="React → Spring" text="React, Angular, Java, Python, Django" />
              <ConsoleCard code="Focus" title="Fast by default" text="Indexes before clusters, metrics before myths" />
              <ConsoleCard code="Mode" title="Keyboard ready" text="Puzzle, Nova, panels and reduced motion" />
            </div>
          </div>

          <section className="hf-capabilities hx-rise" style={{ "--n": 6 }} aria-labelledby="hf-cap-title">
            <div className="hf-section-head">
              <span>{HOME_DECK.capabilitiesCode}</span>
              <h2 id="hf-cap-title">{HOME_DECK.capabilitiesTitle}</h2>
              <p>{HOME_DECK.capabilitiesSub}</p>
            </div>
            <div className="hf-cap-grid">
              {HOME_CAPABILITIES.map((group) => (
                <article className="hf-cap-card" key={group.label}>
                  <span className="hf-cap-label">{group.label}</span>
                  <ul className="hf-cap-items">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="hf-proof-head hx-rise" style={{ "--n": 7 }} aria-labelledby="hf-proof-title">
            <div className="hf-section-head">
              <span>{HOME_DECK.receiptsCode}</span>
              <h2 id="hf-proof-title">{HOME_DECK.receiptsTitle}</h2>
              <p>{HOME_DECK.receiptsSub}</p>
            </div>
          </section>

          <ProofBoard />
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
