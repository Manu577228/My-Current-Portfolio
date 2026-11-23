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
import { Link, useSearchParams } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  PiArrowCounterClockwise,
  PiArrowLeft,
  PiArrowUpRight,
  PiCode,
  PiDownloadSimple,
  PiEnvelopeSimple,
  PiFilePdf,
  PiGithubLogo,
  PiLinkedinLogo,
  PiMapPin,
  PiPrinter,
  PiPersonSimple,
  PiYoutubeLogo,
} from "react-icons/pi";
import { dataportfolio, introdata, meta } from "../../content_option";
import { RESUME_SRC, RESUME_FILENAME } from "../home/panelsData";
import {
  RECRUITER,
  STATS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
  OPEN_SOURCE,
  SKILLS,
  FEATURED,
  FRONTEND,
  STACKS,
  WHY,
  FOCUS,
} from "./recruiterData";
import "./RecruiterMode.css";

const fullName = meta.title.split("|")[0].trim();
const KEY = "rm-a11y";
const SIZES = ["", "125%", "150%"];
const SIZE_NAMES = ["Normal", "Large", "Extra large"];

const clip = (s = "", max = 110) => {
  const t = s.replace(/\s+/g, " ").replace(/;/g, ",").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
};

const prefersMore = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-contrast: more)").matches;

const prefersCalm = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const loadPrefs = () => {
  const base = {
    size: 0,
    contrast: prefersMore(),
    readable: false,
    calm: prefersCalm(),
  };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === "object") return { ...base, ...saved };
  } catch (e) {}
  return base;
};

const NewTab = () => <span className="rm-sr"> (opens in a new tab)</span>;

const Thumb = ({ src }) => {
  const [ok, setOk] = useState(Boolean(src));
  if (!ok) return null;
  return (
    <span className="rm-thumb">
      <img
        src={src}
        alt=""
        loading="lazy"
        draggable="false"
        referrerPolicy="no-referrer"
        onError={() => setOk(false)}
      />
    </span>
  );
};

const LinkBtn = ({ href, icon, children }) => {
  if (!href) return null;
  return (
    <a className="rm-btn" href={href} target="_blank" rel="noopener noreferrer">
      {icon}
      {children}
      <NewTab />
    </a>
  );
};

const Switch = ({ on, onChange, children, hint }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    className="rm-switch"
    onClick={() => onChange(!on)}
  >
    <span className="rm-switch-t">
      <b>{children}</b>
      <small>{hint}</small>
    </span>
    <span className="rm-switch-s" aria-hidden="true">
      <i />
      <em>{on ? "On" : "Off"}</em>
    </span>
  </button>
);

export const RecruiterMode = () => {
  const [params] = useSearchParams();
  const focusKey = (params.get("focus") || "").trim().toLowerCase();
  const focus = Object.prototype.hasOwnProperty.call(FOCUS, focusKey)
    ? FOCUS[focusKey]
    : null;
  const [tech, setTech] = useState(focus ? focus.label : "All");
  const [prefs, setPrefs] = useState(loadPrefs);
  const [panel, setPanel] = useState(false);
  const [note, setNote] = useState("");
  const h1 = useRef(null);

  useEffect(() => {
    if (h1.current) h1.current.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (e) {}
  }, [prefs]);

  useEffect(() => {
    const html = document.documentElement;
    const before = html.style.fontSize;
    html.style.fontSize = SIZES[prefs.size] || before;
    return () => {
      html.style.fontSize = before;
    };
  }, [prefs.size]);

  const set = (patch, message) => {
    setPrefs((p) => ({ ...p, ...patch }));
    setNote(message);
  };

  const resetPrefs = () => {
    setPrefs({ size: 0, contrast: false, readable: false, calm: false });
    setNote("Accessibility options reset.");
  };

  const projects = useMemo(() => {
    const pins = new Map(FEATURED.map((f, i) => [f.title, { ...f, rank: i }]));
    return dataportfolio
      .map((item, i) => {
        const pin = pins.get(item.title);
        const stack =
          (pin && pin.stack) || item.stack || STACKS[item.title] || [];
        return {
          ...item,
          stack,
          link: (pin && pin.link) || item.link,
          repo: pin && pin.repo,
          pitch: pin ? pin.pitch : clip(item.description),
          featured: Boolean(pin),
          rank: pin ? pin.rank : FEATURED.length + i,
        };
      })
      .sort((a, b) => a.rank - b.rank);
  }, []);

  const techs = useMemo(() => {
    const count = {};
    projects.forEach((p) =>
      p.stack.forEach((t) => {
        count[t] = (count[t] || 0) + 1;
      }),
    );
    const top = Object.entries(count)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([t]) => t);
    return ["All", ...(focus ? [focus.label] : []), ...top];
  }, [projects, focus]);

  const shown = projects.filter((p) => {
    if (tech === "All") return true;
    if (focus && tech === focus.label) {
      return (
        focus.techs.length === 0 || p.stack.some((t) => focus.techs.includes(t))
      );
    }
    return p.stack.includes(tech);
  });

  const R = RECRUITER;
  const mail = R.email ? `mailto:${R.email}` : "";

  return (
    <HelmetProvider>
      <Helmet>
        <meta charSet="utf-8" />
        <title> Recruiter view | {meta.title}</title>
        <meta
          name="description"
          content={`${fullName}, ${R.role}. Resume, experience, skills and projects on one page.`}
        />
      </Helmet>

      <div
        className="rm"
        data-size={prefs.size}
        data-contrast={prefs.contrast ? "high" : "normal"}
        data-readable={prefs.readable ? "on" : "off"}
        data-calm={prefs.calm ? "on" : "off"}
      >
        <div className="rm-wrap">
          <nav className="rm-top" aria-label="Page tools">
            <Link to="/" className="rm-back">
              <PiArrowLeft aria-hidden="true" />
              Back to the main site
            </Link>
            <span className="rm-tag">Recruiter mode</span>
            <div className="rm-tools">
              <button
                type="button"
                className="rm-link"
                aria-expanded={panel}
                aria-controls="rm-a11y"
                onClick={() => setPanel((v) => !v)}
              >
                <PiPersonSimple aria-hidden="true" />
                Accessibility options
              </button>
              <button
                type="button"
                className="rm-link"
                onClick={() => window.print()}
              >
                <PiPrinter aria-hidden="true" />
                Print or save as PDF
              </button>
            </div>
          </nav>

          {panel && (
            <section
              id="rm-a11y"
              className="rm-a11y"
              aria-labelledby="rm-a11y-h"
            >
              <h2 id="rm-a11y-h">Accessibility options</h2>
              <p className="rm-a11y-p">
                Your choices are saved on this device. Your system settings for
                contrast and reduced motion are respected automatically.
              </p>

              <div className="rm-a11y-g">
                <div
                  role="group"
                  aria-labelledby="rm-size-l"
                  className="rm-size"
                >
                  <p id="rm-size-l" className="rm-a11y-l">
                    Text size
                  </p>
                  <div className="rm-seg">
                    {SIZE_NAMES.map((name, i) => (
                      <button
                        type="button"
                        key={name}
                        aria-pressed={prefs.size === i}
                        onClick={() =>
                          set({ size: i }, `Text size set to ${name}.`)
                        }
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </div>

                <Switch
                  on={prefs.contrast}
                  hint="Black on white with strong borders"
                  onChange={(v) =>
                    set({ contrast: v }, `High contrast ${v ? "on" : "off"}.`)
                  }
                >
                  High contrast
                </Switch>
                <Switch
                  on={prefs.readable}
                  hint="Plain font, wider letter and line spacing"
                  onChange={(v) =>
                    set(
                      { readable: v },
                      `Readable font and spacing ${v ? "on" : "off"}.`,
                    )
                  }
                >
                  Readable font
                </Switch>
                <Switch
                  on={prefs.calm}
                  hint="Turns off animation and movement"
                  onChange={(v) =>
                    set({ calm: v }, `Calm motion ${v ? "on" : "off"}.`)
                  }
                >
                  Calm motion
                </Switch>
              </div>

              <button type="button" className="rm-btn" onClick={resetPrefs}>
                <PiArrowCounterClockwise aria-hidden="true" />
                Reset all options
              </button>
            </section>
          )}

          <p className="rm-sr" role="status" aria-live="polite">
            {note}
          </p>

          <header className="rm-hero">
            <div className="rm-hero-t">
              {R.openTo && (
                <p className="rm-live">
                  <i aria-hidden="true" />
                  {R.openTo}
                </p>
              )}
              <h1 ref={h1} tabIndex={-1}>
                {fullName}
              </h1>
              <p className="rm-role">
                <span>{R.role}</span>
                {R.location && (
                  <span className="rm-loc">
                    <PiMapPin aria-hidden="true" />
                    {R.location}
                  </span>
                )}
              </p>
              <p className="rm-pitch">{R.pitch || introdata.description}</p>
            </div>

            <div className="rm-hero-a">
              <a
                className="rm-btn is-solid is-big"
                href={RESUME_SRC}
                download={RESUME_FILENAME}
              >
                <PiDownloadSimple aria-hidden="true" />
                Download résumé (PDF)
              </a>
              {mail && (
                <a className="rm-btn is-ink is-big" href={mail}>
                  <PiEnvelopeSimple aria-hidden="true" />
                  {R.email}
                </a>
              )}
              <a
                className="rm-btn is-big"
                href={RESUME_SRC}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PiFilePdf aria-hidden="true" />
                Read résumé online
                <NewTab />
              </a>
              <ul className="rm-links" aria-label="Profiles">
                {[
                  [R.linkedin, <PiLinkedinLogo />, "LinkedIn"],
                  [R.github, <PiGithubLogo />, "GitHub"],
                  [R.leetcode, <PiCode />, "LeetCode"],
                  [R.youtube, <PiYoutubeLogo />, "YouTube"],
                ]
                  .filter(([href]) => href)
                  .map(([href, icon, label]) => (
                    <li key={label}>
                      <LinkBtn href={href} icon={icon}>
                        {label}
                      </LinkBtn>
                    </li>
                  ))}
                <li>
                  <Link className="rm-btn" to="/contact">
                    <PiEnvelopeSimple aria-hidden="true" />
                    Contact form
                  </Link>
                </li>
              </ul>
            </div>
          </header>

          <section aria-labelledby="rm-stats-h">
            <h2 id="rm-stats-h" className="rm-sr">
              Numbers at a glance
            </h2>
            <ul className="rm-stats">
              {STATS.map((s) => {
                const inner = (
                  <>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                    <small>{s.sub}</small>
                  </>
                );
                return (
                  <li key={s.label}>
                    {s.href ? (
                      <a
                        className="rm-stat"
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {inner}
                        <NewTab />
                      </a>
                    ) : (
                      <div className="rm-stat">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          {WHY.length > 0 && (
            <section aria-labelledby="rm-why-h">
              <h2 id="rm-why-h" className="rm-sr">
                Why hire me
              </h2>
              <ul className="rm-why">
                {WHY.map((w) => (
                  <li key={w.title}>
                    <b>{w.title}</b>
                    <span>{w.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="rm-grid">
            <div className="rm-main">
              <section className="rm-card" aria-labelledby="rm-exp">
                <h2 id="rm-exp">Experience</h2>
                <ol className="rm-line">
                  {EXPERIENCE.map((e) => (
                    <li key={e.org + e.role} className="rm-job">
                      <div className="rm-job-h">
                        <h3>
                          {e.link ? (
                            <a
                              href={e.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {e.org}
                              <NewTab />
                            </a>
                          ) : (
                            e.org
                          )}
                        </h3>
                        {e.when && <span className="rm-job-w">{e.when}</span>}
                      </div>
                      <p className="rm-job-r">{e.role}</p>
                      {e.metrics && e.metrics.length > 0 && (
                        <ul className="rm-chips rm-metrics" aria-label="Highlights">
                          {e.metrics.map((m) => (
                            <li key={m} className="rm-chip is-hot">
                              {m}
                            </li>
                          ))}
                        </ul>
                      )}
                      <ul className="rm-pts">
                        {e.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>

              <section
                id="rm-projects"
                className="rm-card rm-work"
                aria-labelledby="rm-proj-h"
                tabIndex={-1}
              >
                <div className="rm-work-h">
                  <h2 id="rm-proj-h">
                    Projects <small>{projects.length} full-stack builds</small>
                  </h2>
                  <div
                    className="rm-filter"
                    role="group"
                    aria-label="Filter projects by technology"
                  >
                    {techs.map((t) => (
                      <button
                        type="button"
                        key={t}
                        aria-pressed={t === tech}
                        onClick={() => setTech(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <ul className="rm-projects">
                  {shown.map((p) => (
                    <li key={p.title}>
                      <article
                        className={`rm-proj${p.featured ? " is-pin" : ""}`}
                      >
                        <Thumb src={p.img} />
                        <div className="rm-proj-b">
                          <h3>
                            <a
                              href={p.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {p.title}
                              <PiArrowUpRight
                                className="rm-go"
                                aria-hidden="true"
                              />
                              <NewTab />
                            </a>
                            {p.featured && <em>Featured</em>}
                          </h3>
                          <p className="rm-proj-d">{p.pitch}</p>
                          <ul className="rm-chips" aria-label="Built with">
                            {p.stack.map((t) => (
                              <li key={t} className="rm-chip is-sm">
                                {t}
                              </li>
                            ))}
                          </ul>
                          {p.repo && (
                            <a
                              className="rm-repo"
                              href={p.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <PiGithubLogo aria-hidden="true" />
                              Source code
                              <NewTab />
                            </a>
                          )}
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>

                <p className="rm-foot" role="status" aria-live="polite">
                  Showing {shown.length} of {projects.length} projects
                  {tech !== "All"
                    ? focus && tech === focus.label
                      ? ` for the ${tech} focus`
                      : ` built with ${tech}`
                    : ""}
                  . Each title opens the live project or its repository.
                </p>
              </section>

              <section
                className="rm-card rm-work"
                aria-labelledby="rm-front-h"
              >
                <div className="rm-work-h">
                  <h2 id="rm-front-h">
                    Frontend projects <small>{FRONTEND.length} live apps</small>
                  </h2>
                </div>
                <ul className="rm-projects">
                  {FRONTEND.map((p) => (
                    <li key={p.title}>
                      <article className="rm-proj">
                        <div className="rm-proj-b">
                          <h3>
                            <a
                              href={p.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {p.title}
                              <PiArrowUpRight
                                className="rm-go"
                                aria-hidden="true"
                              />
                              <NewTab />
                            </a>
                          </h3>
                          <p className="rm-proj-d">{p.pitch}</p>
                          <ul className="rm-chips" aria-label="Built with">
                            {p.stack.map((t) => (
                              <li key={t} className="rm-chip is-sm">
                                {t}
                              </li>
                            ))}
                          </ul>
                          <a
                            className="rm-repo"
                            href={p.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <PiGithubLogo aria-hidden="true" />
                            Source code
                            <NewTab />
                          </a>
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="rm-side" aria-label="Skills, education and open source">
              <section className="rm-card" aria-labelledby="rm-skills">
                <h2 id="rm-skills">Skills</h2>
                <dl className="rm-skills">
                  {SKILLS.map((g) => (
                    <div key={g.group}>
                      <dt>{g.group}</dt>
                      <dd>
                        <ul className="rm-chips">
                          {g.items.map((t) => (
                            <li key={t} className="rm-chip">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="rm-card" aria-labelledby="rm-os">
                <h2 id="rm-os">Open source</h2>
                <ul className="rm-plain">
                  {OPEN_SOURCE.map((o) => (
                    <li key={o.title}>
                      <a href={o.href} target="_blank" rel="noopener noreferrer">
                        <b>{o.title}</b>
                        <NewTab />
                      </a>
                      <span>{o.text}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {EDUCATION.length > 0 && (
                <section className="rm-card" aria-labelledby="rm-edu">
                  <h2 id="rm-edu">Education</h2>
                  <ul className="rm-plain">
                    {EDUCATION.map((e) => (
                      <li key={e.name}>
                        <b>{e.name}</b>
                        <span>
                          {e.where}
                          {e.when ? `, ${e.when}` : ""}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {CERTIFICATIONS.length > 0 && (
                <section className="rm-card" aria-labelledby="rm-cert">
                  <h2 id="rm-cert">Certifications</h2>
                  <ul className="rm-plain">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.name}>
                        <b>{c.name}</b>
                        {c.where && <span>{c.where}</span>}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </aside>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
};

export default RecruiterMode;