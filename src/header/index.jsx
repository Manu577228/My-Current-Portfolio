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

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import "./style.css";
import "./header-bar.css";
import { Link, useLocation } from "react-router-dom";
import { socialprofils } from "../content_option";
import { toggleTheme, useTheme } from "../components/themetoggle";
import { useRecruiterControls } from "../app/recruiterControls";
import { Logo } from "./Logo";
import { Jaguar } from "./Jaguar";
import { GooGlyph, NavIcon } from "../components/liquid";
import { PiLinkedinLogo, PiGithubLogo, PiYoutubeLogo, PiMagnifyingGlass, PiPersonSimple, PiPrinter, PiSlidersHorizontal } from "react-icons/pi";

const LINKS = [
  { to: "/", label: "Home", note: "Start here" },
  { to: "/portfolio", label: "Projects", note: "Selected work" },
  { to: "/about", label: "About", note: "The person behind it" },
  { to: "/contact", label: "Contact", note: "Say hello" },
  { to: "/recruiter", label: "Recruiter", note: "Résumé and engineering proof" },
];
const ABOUT = LINKS.findIndex((l) => l.to === "/about");

const SOCIALS = [
  ["LinkedIn", socialprofils.linkedin, "in"],
  ["Github", socialprofils.github, "gh"],
  ["Youtube", socialprofils.youtube, "yt"],
];

const pad = (n) => String(n).padStart(2, "0");
const clock = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const A = "M6 18L18 6M9 6h9v9";
const Arrow = () => (
  <span className="ar" aria-hidden="true">
    {[0, 1].map((k) => (
      <svg key={k} viewBox="0 0 24 24" focusable="false">
        <path
          d={A}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    ))}
  </span>
);

const Word = ({ text }) => (
  <span className="ml-word" aria-hidden="true">
    <span className="ml-mask">
      <span className="ml-rise">
        {[...text].map((c, i) => (
          <span className="ml-l" key={i}>
            <i className="g">{c}</i>
            <i className="v">{c}</i>
          </span>
        ))}
      </span>
    </span>
  </span>
);

const ThemeIcon = () => (
  <svg viewBox="0 0 24 24" className="tg" aria-hidden="true" focusable="false">
    <mask
      id="hd-tg-mask"
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="24"
      height="24"
    >
      <rect width="24" height="24" fill="#fff" />
      <circle className="tg-cut" cx="24" cy="0" r="7" fill="#000" />
    </mask>
    <g mask="url(#hd-tg-mask)">
      <circle className="tg-core" cx="12" cy="12" r="5" />
    </g>
    <g className="tg-rays">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
        <line
          key={k}
          x1="12"
          y1="1.8"
          x2="12"
          y2="4.2"
          strokeWidth="2"
          strokeLinecap="round"
          stroke="currentColor"
          transform={`rotate(${k * 45} 12 12)`}
        />
      ))}
    </g>
  </svg>
);

const EMPTY = "M0 100L0 100L100 100Z";
const pathOpen = (k) => {
  const y = 100 - 100 * ease(k);
  const b = 26 * Math.sin(Math.PI * k);
  return `M0 100L0 ${y.toFixed(2)}Q50 ${(y - b).toFixed(2)} 100 ${y.toFixed(2)}L100 100Z`;
};
const pathClose = (k) => {
  const y = 100 - 100 * ease(k);
  const b = 26 * Math.sin(Math.PI * k);
  return `M0 0L100 0L100 ${y.toFixed(2)}Q50 ${(y + b).toFixed(2)} 0 ${y.toFixed(2)}Z`;
};

const Headermain = () => {
  const { pathname } = useLocation();
  const { isRecruiter, panel, setPanel, palette, setPalette } = useRecruiterControls();
  const dark = useTheme() === "dark";
  const activeIdx = LINKS.findIndex((l) =>
    l.to === "/" ? pathname === "/" : pathname.startsWith(l.to),
  );

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [time, setTime] = useState(clock);
  const [hot, setHot] = useState(null);
  const [dockHot, setDockHot] = useState(null);
  const [mark, setMark] = useState({ x: 0, w: 0 });
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);

  const panelRef = useRef(null);
  const itemRefs = useRef([]);
  const lastHot = useRef(0);
  const btnRef = useRef(null);
  const inkRef = useRef(null);
  const sheetRef = useRef(null);
  const prog = useRef(0);
  const lens = useRef(new WeakMap());
  const toolsRef = useRef(null);
  const toolsButton = useRef(null);
  const [toolsOpen, setToolsOpen] = useState(false);

  const place = useCallback((i) => {
    const el = itemRefs.current[i];
    setMark(el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: 0, w: 0 });
  }, []);

  useLayoutEffect(() => {
    const home = () => place(activeIdx);
    home();
    window.addEventListener("resize", home);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(home);
    return () => window.removeEventListener("resize", home);
  }, [activeIdx, place]);

  // Dismiss contextual tools on route, full-menu or search-dialog changes.
  useEffect(() => {
    setToolsOpen(false);
  }, [pathname, open, palette]);

  useEffect(() => {
    if (!toolsOpen) return undefined;
    const outside = (e) => {
      if (!toolsRef.current?.contains(e.target)) setToolsOpen(false);
    };
    const escape = (e) => {
      if (e.key !== "Escape") return;
      setToolsOpen(false);
      toolsButton.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [toolsOpen]);

  const runTool = (action) => {
    setToolsOpen(false);
    toolsButton.current?.focus();
    if (action === "search") setPalette(true);
    else if (action === "accessibility") setPanel((v) => !v);
    else if (action === "print") window.print();
  };

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    document.body.classList.toggle("ovhidden", open);
    if (!open) setHot(null);
    return () => document.body.classList.remove("ovhidden");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) setMounted(true);
    const dur = still ? 1 : open ? 1100 : 850;
    const k0 = open ? prog.current : 1 - prog.current;
    const fn = open ? pathOpen : pathClose;
    let raf = 0;
    let t0 = 0;
    const frame = (now) => {
      if (!t0) t0 = now;
      const k = clamp(k0 + (now - t0) / dur);
      const lead = clamp(k * 1.14);
      const trail = clamp((k - 0.14) / 0.86);
      const ink = inkRef.current;
      const sheet = sheetRef.current;
      if (ink && sheet) {
        ink.setAttribute("d", fn(open ? lead : trail));
        sheet.setAttribute("d", fn(open ? trail : lead));
      }
      prog.current = open ? k : 1 - k;
      if (k < 1) raf = requestAnimationFrame(frame);
      else if (!open) setMounted(false);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.setProperty(
          "--p",
          max > 0 ? clamp(y / max).toFixed(4) : "0",
        );
      }
      setScrolled(y > 24);
      if (Math.abs(y - last) >= 6) {
        setHidden(y > last && y > 140);
        last = y;
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const onBtnMove = (e) => {
    const b = btnRef.current;
    if (!b) return;
    const r = b.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };
  const onBtnLeave = () => {
    if (btnRef.current) btnRef.current.style.transform = "";
  };

  const runLens = (S) => {
    if (S.raf) return;
    const step = () => {
      let busy = false;
      S.els.forEach((el, i) => {
        const d = S.tar[i] - S.cur[i];
        if (Math.abs(d) > 0.003) {
          S.cur[i] += d * 0.16;
          busy = true;
        } else S.cur[i] = S.tar[i];
        el.style.setProperty("--t", S.cur[i].toFixed(3));
      });
      S.raf = busy ? requestAnimationFrame(step) : 0;
    };
    S.raf = requestAnimationFrame(step);
  };
  const lensIn = (e) => {
    if (e.pointerType === "touch") return;
    const link = e.currentTarget;
    const els = [...link.querySelectorAll(".ml-l")];
    const S = lens.current.get(link) || { raf: 0, cur: els.map(() => 0) };
    S.els = els;
    S.cx = els.map((el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    });
    S.size = parseFloat(getComputedStyle(els[0]).fontSize) || 100;
    S.tar = els.map(() => 0);
    lens.current.set(link, S);
  };
  const lensMove = (e) => {
    const S = lens.current.get(e.currentTarget);
    if (!S || e.pointerType === "touch") return;
    S.tar = S.cx.map((c) => {
      const d = (e.clientX - c) / (S.size * 1.15);
      return Math.exp(-d * d);
    });
    runLens(S);
  };
  const lensOut = (e) => {
    const S = lens.current.get(e.currentTarget);
    if (!S) return;
    S.tar = S.els.map(() => 0);
    runLens(S);
  };

  const onPanelMove = (e) => {
    const el = panelRef.current;
    if (!el) return;
    el.style.setProperty("--mx", `${e.clientX}px`);
    el.style.setProperty("--my", `${e.clientY}px`);
  };

  if (hot !== null) lastHot.current = hot;
  const shown = hot !== null ? hot : activeIdx < 0 ? 0 : activeIdx;
  const dockOn = dockHot !== null ? dockHot : activeIdx;

  return (
    <>
      <header className="fixed-top site__header has-jag">
        <div
          ref={barRef}
          className={`bx-bar${isRecruiter ? " has-recruiter-tools" : ""}${scrolled ? " is-scrolled" : ""}${hidden && !open && !isRecruiter ? " is-hidden" : ""}${
            open ? " is-open" : ""
          }`}
          onFocusCapture={() => setHidden(false)}
        >
          <div className="bx-logo">
            <Logo />
          </div>

          <nav className="bx-dock" aria-label="Quick links">
            <span
              className="bx-slide"
              aria-hidden="true"
              style={{
                width: mark.w,
                opacity: mark.w ? 1 : 0,
                transform: `translateX(${mark.x}px)`,
              }}
            >
              <span className="liquid-dock-fluid"><i /><i /><i /></span>
            </span>
            <ul
              className="bx-dock-list"
              onMouseLeave={() => {
                setDockHot(null);
                place(activeIdx);
              }}
            >
              {LINKS.map((l, i) => (
                <li
                  key={l.to}
                  ref={(el) => (itemRefs.current[i] = el)}
                  onMouseEnter={() => {
                    setDockHot(i);
                    place(i);
                  }}
                >
                  <Link
                    to={l.to}
                    className={`bx-lnk${dockOn === i ? " is-on" : ""}${activeIdx === i ? " is-here" : ""}`}
                    aria-current={activeIdx === i ? "page" : undefined}
                    onFocus={() => place(i)}
                    onBlur={() => place(activeIdx)}
                  >
                    <NavIcon path={l.to} className="liquid-nav-icon" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="bx-tools">
            {isRecruiter && !open && (
              <div className="bx-recruiter-tools" ref={toolsRef} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setToolsOpen(false); }}>
                <button
                  ref={toolsButton}
                  type="button"
                  className="bx-theme bx-page-tools"
                  aria-label="Recruiter tools"
                  title="Recruiter tools"
                  aria-expanded={toolsOpen}
                  aria-controls={toolsOpen ? "recruiter-nav-tools" : undefined}
                  onClick={() => setToolsOpen((v) => !v)}
                >
                  <PiSlidersHorizontal aria-hidden="true" />
                </button>
                {toolsOpen && (
                  <div id="recruiter-nav-tools" className="bx-page-popover" role="group" aria-label="Recruiter tools">
                    <button type="button" onClick={() => runTool("search")} aria-haspopup="dialog">
                      <PiMagnifyingGlass aria-hidden="true" /> Search <kbd>Ctrl K</kbd>
                    </button>
                    <button type="button" onClick={() => runTool("accessibility")} aria-expanded={panel} aria-controls={panel ? "rm-a11y" : undefined}>
                      <PiPersonSimple aria-hidden="true" /> Accessibility
                    </button>
                    <button type="button" onClick={() => runTool("print")}>
                      <PiPrinter aria-hidden="true" /> Print / Save PDF
                    </button>
                  </div>
                )}
              </div>
            )}
            <button
              type="button"
              className={`bx-theme${dark ? " is-dark" : ""}`}
              onClick={toggleTheme}
              aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
              title={`Switch to ${dark ? "light" : "dark"} theme`}
            >
              <ThemeIcon />
            </button>
            <button
              ref={btnRef}
              onMouseMove={onBtnMove}
              onMouseLeave={onBtnLeave}
              type="button"
              className={`bx-menu${open ? " is-open" : ""}`}
              onClick={toggle}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <span className="bx-menu-label" aria-hidden="true">
                <span className="bx-menu-roll">
                  <i>Menu</i>
                  <i>Close</i>
                </span>
              </span>
              <span className="bx-dots" aria-hidden="true">
                {Array.from({ length: 9 }, (_, i) => (
                  <i
                    key={i}
                    className={i % 2 === 1 ? "is-edge" : ""}
                    style={{ "--k": (i % 3) + Math.floor(i / 3) }}
                  />
                ))}
              </span>
            </button>
          </div>

          <span className="bx-prog" aria-hidden="true" />
          <Jaguar barRef={barRef} getAbout={() => itemRefs.current[ABOUT]} />
        </div>
      </header>

      <div
        id="site-menu"
        ref={panelRef}
        className={`site__navigation ${mounted ? "is-mounted" : ""} ${
          open ? "menu__opend" : ""
        }`}
        onMouseMove={onPanelMove}
        aria-hidden={!open}
      >
        <svg
          className="hd-curtain"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="hd-ink" ref={inkRef} d={EMPTY} />
          <path className="hd-paper" ref={sheetRef} d={EMPTY} />
        </svg>

        <div className="hd-sheet">
          <div className="hd-body">
            <div className="hd-meta hd-fade" aria-hidden="true">
              <span className="hd-meta-label">Page</span>
              <span className="hd-meta-big" key={shown}>
                {pad(shown + 1)}
              </span>
              <span className="hd-meta-label">of {pad(LINKS.length)}</span>
              <span className="hd-meta-time">
                <b className="hd-dot" /> {time}
              </span>
            </div>

            <nav aria-label="Main">
              <ul className="the_menu" onMouseLeave={() => setHot(null)}>
                {LINKS.map((l, n) => (
                  <li className="menu_item" key={l.to} style={{ "--n": n }}>
                    <Link
                      to={l.to}
                      onClick={close}
                      onPointerEnter={(e) => {
                        setHot(n);
                        lensIn(e);
                      }}
                      onPointerMove={lensMove}
                      onPointerLeave={lensOut}
                      onFocus={() => setHot(n)}
                      onBlur={() => setHot(null)}
                      className={`ml ${activeIdx === n ? "is-here" : ""}`}
                      aria-label={l.label}
                      aria-current={activeIdx === n ? "page" : undefined}
                    >
                      <span className="ml-idx">{pad(n + 1)}</span>
                      <span className="liquid-menu-label"><GooGlyph tone={["lime","violet","blue","peach","lime"][n]}><NavIcon path={l.to} /></GooGlyph><Word text={l.label} /></span>
                      <span className="ml-go">
                        <Arrow />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="menu_footer hd-fade d-flex flex-column flex-md-row justify-content-between align-items-md-center w-100">
            <div className="d-flex flex-wrap">
              {SOCIALS.map(([name, href, badge]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="hd-soc"
                >
                  <b className="hd-soc-ic" aria-label={badge}>{name === "LinkedIn" ? <PiLinkedinLogo aria-hidden="true" /> : name === "Github" ? <PiGithubLogo aria-hidden="true" /> : <PiYoutubeLogo aria-hidden="true" />}</b>
                  <span>{name}</span>
                  <span className="hd-soc-ar">
                    <Arrow />
                  </span>
                </a>
              ))}
            </div>
            <p className="copyright m-0">copyright ➔ Bharadwaj</p>
          </div>

          <div
            className={`hd-chip ${hot !== null ? "is-on" : ""}`}
            aria-hidden="true"
          >
            <span className="hd-chip-in">{LINKS[lastHot.current].note}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Headermain;
