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

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container } from "react-bootstrap";
import { dataabout, meta, worktimeline, skills } from "../../content_option";
import { Link } from "react-router-dom";
import {
  PiArrowUpRight,
  PiBriefcase,
  PiChatCircleText,
  PiQuotes,
  PiSparkle,
  PiSpeakerHigh,
  PiStack,
  PiSuitcaseSimple,
  PiUserCircle,
} from "react-icons/pi";
import { Narrator } from "./Narrator";
import SkillOrb from "./SkillOrb";
import { PROFILE_DECK } from "./aboutFantasticData";

/* Retired shapes stay hidden. Background and glows now live in style.css. */
const NO_CIRCLES = `
.ab-root .ab-stage, .ab-root .ab-disc, .ab-root .ab-lens,
.ab-stage, .ab-disc, .ab-lens { display: none !important; }
.ab-root::before, .ab-root.ab-warm::before { background: none !important; }
`;

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const toSentenceGroups = (text) =>
  text
    .split(/\n\s*\n/)
    .map((group) =>
      group
        .trim()
        .replace(/([.!?]["”’)]*)\s+/g, "$1\u0001")
        .split("\u0001")
        .map((s) => s.trim())
        .filter(Boolean),
    )
    .filter((g) => g.length > 0);

const HeroTitle = ({ text }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType === "touch" || !ref.current) return;
    ref.current.querySelectorAll(".hero-char").forEach((c) => {
      const r = c.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = 1 - clamp(Math.hypot(dx, dy) / 240);
      c.style.setProperty("--near", near.toFixed(3));
      c.classList.toggle("hot", near > 0.72);
    });
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.querySelectorAll(".hero-char").forEach((c) => {
      c.style.setProperty("--near", 0);
      c.classList.remove("hot");
    });
  };

  return (
    <h1
      className="hero-title"
      aria-label={text}
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {text.split(" ").map((word, wi) => (
        <span className="hero-word" key={wi} aria-hidden="true">
          {word.split("").map((c, ci) => (
            <span className="hero-char" key={ci} style={{ "--i": wi * 6 + ci }}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

const Counter = ({ to }) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      setN(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = clamp((t - t0) / 1200);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref}>{n}</span>;
};

export const About = () => {
  const rootRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);
  const cursorRef = useRef(null);
  const marqueesRef = useRef(null);

  const groups = useMemo(() => toSentenceGroups(dataabout.aboutme), []);
  const storyLines = groups.reduce((a, g) => a + g.length, 0);

  useEffect(() => {
    const el = cursorRef.current;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!el || reducedMotion() || !fine) return;

    let tx = -100,
      ty = -100,
      x = tx,
      y = ty;
    let raf = 0;
    let running = false;

    const step = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) {
        raf = requestAnimationFrame(step);
      } else {
        running = false;
      }
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      el.classList.add("on");
      const big =
        e.target.closest &&
        e.target.closest(".tl-row, .hero-title, .marquee, .say, .pebble");
      el.classList.toggle("big", !!big);
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };
    const onOut = (e) => {
      if (!e.relatedTarget) el.classList.remove("on");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  useEffect(() => {
    const reduce = reducedMotion();
    let raf = 0;
    let lastY = window.scrollY;
    let skew = 0;
    let running = false;

    const paintText = () => {
      const el = textRef.current;
      if (!el) return;
      const words = el.querySelectorAll(".rw");
      const sentences = el.querySelectorAll(".say");
      const n = words.length;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const total = rect.height + (start - end);
      const p = clamp((start - rect.top) / total);
      const edge = p * (n + 4);

      words.forEach((w, i) => {
        w.style.opacity = reduce
          ? 1
          : (0.14 + 0.86 * clamp((edge - i) / 4)).toFixed(3);
      });

      let idx = 0;
      sentences.forEach((s) => {
        const count = s.querySelectorAll(".rw").length;
        const sp = reduce ? 1 : clamp((edge - idx) / (count + 4));
        s.style.setProperty("--p", sp.toFixed(3));
        idx += count;
      });
    };

    const paintBar = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };

    const frame = () => {
      const y = window.scrollY;
      const v = y - lastY;
      lastY = y;

      const target = reduce ? 0 : clamp(v * 0.12, -7, 7);
      skew += (target - skew) * 0.12;
      if (marqueesRef.current) {
        marqueesRef.current.style.setProperty(
          "--skew",
          `${skew.toFixed(2)}deg`,
        );
      }

      paintText();
      paintBar();

      if (Math.abs(skew) > 0.02 || Math.abs(v) > 0.5) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
        if (marqueesRef.current) {
          marqueesRef.current.style.setProperty("--skew", "0deg");
        }
      }
    };

    const kick = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    frame();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  const onGlassMove = (e) => {
    const t = e.target;
    if (!t.closest) return;
    const g = t.closest(".glass");
    const calm = e.pointerType === "touch" || reducedMotion();

    e.currentTarget.querySelectorAll(".glass").forEach((p) => {
      if (p === g && !calm) {
        const r = p.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        p.style.setProperty("--rx", `${(-ny * 2.4).toFixed(2)}deg`);
        p.style.setProperty("--ry", `${(nx * 2.4).toFixed(2)}deg`);
      } else {
        p.style.setProperty("--rx", "0deg");
        p.style.setProperty("--ry", "0deg");
      }
    });

    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--gx", `${e.clientX - r.left}px`);
    g.style.setProperty("--gy", `${e.clientY - r.top}px`);
    const row = t.closest(".tl-row");
    if (row) {
      const rr = row.getBoundingClientRect();
      row.style.setProperty("--mx", `${e.clientX - rr.left}px`);
      row.style.setProperty("--my", `${e.clientY - rr.top}px`);
    }
  };

  const onGlassLeave = (e) => {
    e.currentTarget.querySelectorAll(".glass").forEach((p) => {
      p.style.setProperty("--rx", "0deg");
      p.style.setProperty("--ry", "0deg");
    });
  };

  const rows = [
    skills.filter((_, i) => i % 2 === 0),
    skills.filter((_, i) => i % 2 === 1),
  ].filter((r) => r.length > 0);

  return (
    <HelmetProvider>
      <div className="ab-root ab-warm ab-ed" ref={rootRef}>
        <style>{NO_CIRCLES}</style>
        <div className="ab-progress" aria-hidden="true">
          <span ref={barRef} />
        </div>
        <div className="ab-cursor" ref={cursorRef} aria-hidden="true">
          <span />
        </div>

        <Container
          className="About-header"
          onPointerMove={onGlassMove}
          onPointerLeave={onGlassLeave}
        >
          <Helmet>
            <meta charSet="utf-8" />
            <title> About | {meta.title}</title>
            <meta name="description" content={meta.description} />
          </Helmet>

          <div className="ab-topbar">
            <div className="ab-brand">
              <span className="ab-mark" aria-hidden="true">AB</span>
              <span className="ab-brand-copy">
                <b>Profile OS</b>
                <small>{PROFILE_DECK.code}</small>
              </span>
            </div>
            <span className="ab-topbar-note">{PROFILE_DECK.edition}</span>
          </div>

          <header className="ed-hero">
            <p className="ed-eyebrow">
              <i className="ed-dot" aria-hidden="true" />
              About &middot; a tour with Nova
            </p>
            <HeroTitle text="About me" />
            <div className="ed-hero-row">
              <div className="ed-stats">
                <span className="ed-stat">
                  <b>
                    <Counter to={worktimeline.length} />
                  </b>
                  <small>
                    <PiBriefcase aria-hidden="true" /> roles
                  </small>
                </span>
                <span className="ed-stat">
                  <b>
                    <Counter to={skills.length} />
                  </b>
                  <small>
                    <PiStack aria-hidden="true" /> skills
                  </small>
                </span>
                <span className="ed-stat">
                  <b>
                    <Counter to={storyLines} />
                  </b>
                  <small>
                    <PiChatCircleText aria-hidden="true" /> lines of story
                  </small>
                </span>
              </div>
              <p className="ed-tour">
                <PiSpeakerHigh aria-hidden="true" />
                Press play below and Nova reads this page to you, line by line.
              </p>
            </div>
          </header>

          <section className="ab-deck" aria-label="Profile dashboard">
            <article className="ab-widget ab-widget--lead">
              <span className="ab-k">{PROFILE_DECK.identityCode}</span>
              <strong>{dataabout.title}</strong>
              <small>{PROFILE_DECK.identityNote}</small>
            </article>
            <article className="ab-widget">
              <span className="ab-k">{PROFILE_DECK.rolesCode}</span>
              <strong>{String(worktimeline.length).padStart(2, "0")}</strong>
              <small>{PROFILE_DECK.rolesNote}</small>
            </article>
            <article className="ab-widget">
              <span className="ab-k">{PROFILE_DECK.skillsCode}</span>
              <strong>{String(skills.length).padStart(2, "0")}</strong>
              <small>{PROFILE_DECK.skillsNote}</small>
            </article>
            <article className="ab-widget">
              <span className="ab-k">{PROFILE_DECK.storyCode}</span>
              <strong>{String(storyLines).padStart(2, "0")}</strong>
              <small>{PROFILE_DECK.storyNote}</small>
            </article>
          </section>

          <section className="ed-sec sec_sp">
            <div className="ed-side">
              <span className="ed-no" aria-hidden="true">
                01
              </span>
              <h3 className="ed-h">
                <span className="tag-ico" aria-hidden="true">
                  <PiUserCircle />
                </span>
                {dataabout.title}
              </h3>
              <p className="ed-note">{PROFILE_DECK.storyIntroNote}</p>
            </div>
            <div className="say-list" ref={textRef}>
              {groups.map((sentences, gi) => (
                <div className="say-group" key={gi}>
                  {sentences.map((sentence, si) => {
                    const lead = gi === 0 && si === 0;
                    const sign =
                      gi === groups.length - 1 && si === sentences.length - 1;
                    return (
                      <p
                        className={`say${lead ? " lead" : ""}${sign ? " sign" : ""}`}
                        key={si}
                      >
                        {sentence.split(" ").map((w, i) => (
                          <React.Fragment key={i}>
                            <span className="rw">{w}</span>{" "}
                          </React.Fragment>
                        ))}
                      </p>
                    );
                  })}
                </div>
              ))}
            </div>
          </section>

          <section className="ed-sec sec_sp">
            <div className="ed-side">
              <span className="ed-no" aria-hidden="true">
                02
              </span>
              <h3 className="ed-h">
                <span className="tag-ico" aria-hidden="true">
                  <PiSuitcaseSimple />
                </span>
                Work Timeline <sup>{worktimeline.length}</sup>
              </h3>
              <p className="ed-note">{PROFILE_DECK.workIntroNote}</p>
            </div>
            <div className="glass sheet stack">
              <ul className="timeline">
                {worktimeline.map((data, i) => (
                  <li
                    className={`tl-row${data.date ? "" : " nodate"}`}
                    key={i}
                    tabIndex={0}
                    style={{ "--i": i }}
                  >
                    <i className="tl-node" aria-hidden="true" />
                    {data.date && <span className="tl-date">{data.date}</span>}
                    <span className="tl-title">
                      <PiBriefcase className="tl-ico" aria-hidden="true" />
                      {data.jobtitle}
                    </span>
                    <span className="tl-where">{data.where}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="ed-sec ed-wide sec_sp">
            <div className="ed-side">
              <span className="ed-no" aria-hidden="true">
                03
              </span>
              <h3 className="ed-h">
                <span className="tag-ico" aria-hidden="true">
                  <PiSparkle />
                </span>
                Skills <sup>{skills.length}</sup>
              </h3>
              <p className="ed-note">{PROFILE_DECK.skillsIntroNote}</p>
            </div>
            <div className="ed-main">
              <div className="glass field-wrap">
                <SkillOrb items={skills} />
              </div>
              <div className="glass band">
                <div className="marquees" ref={marqueesRef}>
                  {rows.map((row, r) => (
                    <div
                      className={`marquee ${r % 2 ? "rev" : ""}`}
                      key={r}
                      style={{ "--n": row.length }}
                    >
                      <div className="marquee-track">
                        {[0, 1, 2, 3].map((k) => (
                          <ul
                            className="marquee-group"
                            key={k}
                            aria-hidden={k > 0}
                          >
                            {row.map((s, i) => (
                              <li
                                key={i}
                                className={(i + r) % 2 ? "fill" : "line"}
                              >
                                {s.name}
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="ed-end">
            <div className="glass hello">
              <span className="tag-ico big" aria-hidden="true">
                <PiQuotes />
              </span>
              <p>Something here sparked an idea? Say hello.</p>
              <Link to="/contact" className="hello-go">
                Get in touch <PiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </section>
        </Container>

        <Narrator rootRef={rootRef} />
      </div>
    </HelmetProvider>
  );
};
