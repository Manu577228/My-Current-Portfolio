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

import React, { useEffect, useMemo, useRef } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container } from "react-bootstrap";
import { dataabout, meta, worktimeline, skills } from "../../content_option";
import { Link } from "react-router-dom";
import { Narrator } from "./Narrator";
import SkillOrb from "./SkillOrb";
import { PROFILE_DECK } from "./aboutFantasticData";
import { GooGlyph, TechIcon } from "../../components/liquid";
import { PiUserCircle, PiBookOpen, PiBriefcase, PiCode, PiChatCircleText, PiArrowUpRight } from "react-icons/pi";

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

export const About = () => {
  const rootRef = useRef(null);
  const textRef = useRef(null);

  const groups = useMemo(() => toSentenceGroups(dataabout.aboutme), []);

  useEffect(() => {
    const reduce = reducedMotion();
    let raf = 0;

    const paintText = () => {
      raf = 0;
      const el = textRef.current;
      if (!el) return;
      const words = el.querySelectorAll(".rw");
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = clamp((start - rect.top) / (rect.height + (start - end)));
      const edge = p * (words.length + 4);
      words.forEach((w, i) => {
        w.style.opacity = reduce
          ? 1
          : (0.38 + 0.62 * clamp((edge - i) / 4)).toFixed(3);
      });
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(paintText);
    };

    paintText();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <HelmetProvider>
      <div className="ab-root ab-warm ab-ed" ref={rootRef}>
        <Container className="About-header">
          <Helmet>
            <meta charSet="utf-8" />
            <title> About | {meta.title}</title>
            <meta name="description" content={meta.description} />
          </Helmet>

          <header className="ed-hero">
            <h1 className="hero-title">About me <GooGlyph tone="lime" className="liquid-hero-icon"><PiUserCircle /></GooGlyph></h1>
            <p className="ed-tour">
              Press play below and Nova will read this page to you.
            </p>
          </header>

          <section className="ed-sec">
            <div className="ed-side">
              <GooGlyph tone="violet" className="liquid-section-icon"><PiBookOpen /></GooGlyph>
              <h2 className="ed-h">{dataabout.title}</h2>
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

          <section className="ed-sec">
            <div className="ed-side">
              <GooGlyph tone="blue" className="liquid-section-icon"><PiBriefcase /></GooGlyph>
              <h2 className="ed-h">Work timeline</h2>
              <p className="ed-note">{PROFILE_DECK.workIntroNote}</p>
            </div>
            <ul className="wk-list">
              {worktimeline.map((data, i) => (
                <li
                  className={`wk-row${data.date ? "" : " wk-nodate"}`}
                  key={i}
                  tabIndex={0}
                >
                  <i className="wk-node" aria-hidden="true"><PiBriefcase /></i>
                  {data.date && <span className="wk-date">{data.date}</span>}
                  <span className="wk-title">{data.jobtitle}</span>
                  <span className="wk-where">{data.where}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="ed-sec">
            <div className="ed-side">
              <GooGlyph tone="lime" className="liquid-section-icon"><PiCode /></GooGlyph>
              <h2 className="ed-h">Skills</h2>
              <p className="ed-note">{PROFILE_DECK.skillsIntroNote}</p>
            </div>
            <div className="ed-main">
              <div className="field-wrap">
                <SkillOrb items={skills} />
              </div>
              <ul className="skill-list" aria-label="All skills">
                {skills.map((s, i) => (
                  <li key={i}><TechIcon name={s.name} />{s.name}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="ed-end">
            <div className="hello">
              <GooGlyph tone="peach" className="liquid-section-icon"><PiChatCircleText /></GooGlyph>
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
