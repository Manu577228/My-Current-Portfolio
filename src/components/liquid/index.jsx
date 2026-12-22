import { useEffect, useRef, useState } from "react";
import {
  PiHouse, PiStack, PiUserCircle, PiChatCircleText, PiBriefcase, PiCode,
  PiTreeStructure, PiDatabase, PiCloud, PiCpu, PiGlobe, PiLightning,
  PiGitBranch, PiTerminal, PiShieldCheck, PiCube, PiSparkle, PiBracketsCurly,
} from "react-icons/pi";
import { FaJava, FaAws } from "react-icons/fa";
import {
  SiHtml5, SiJavascript, SiTypescript, SiPython, SiReact, SiAngular,
  SiNextdotjs, SiDjango, SiFastapi, SiNodedotjs, SiSpringboot, SiJenkins,
  SiGithub, SiMysql, SiMongodb, SiApachekafka, SiPostgresql, SiDocker,
  SiRust, SiExpress, SiVercel, SiFirebase, SiTailwindcss,
  SiStellar, SiAtlassian, SiOllama,
} from "react-icons/si";

const ROUTE_ICONS = {
  "/": PiHouse,
  "/portfolio": PiStack,
  "/about": PiUserCircle,
  "/contact": PiChatCircleText,
  "/recruiter": PiBriefcase,
};

const TECH_ICONS = [
  [/html|css/i, SiHtml5], [/java(?!script)|jvm/i, FaJava],
  [/javascript|^js$/i, SiJavascript], [/typescript|^ts$/i, SiTypescript],
  [/python/i, SiPython], [/react/i, SiReact], [/angular/i, SiAngular],
  [/next\.?js/i, SiNextdotjs], [/django/i, SiDjango], [/fastapi/i, SiFastapi],
  [/node/i, SiNodedotjs], [/express/i, SiExpress], [/spring/i, SiSpringboot],
  [/jenkins/i, SiJenkins], [/aws|ec2/i, FaAws], [/github/i, SiGithub],
  [/mysql/i, SiMysql], [/mongo/i, SiMongodb], [/kafka/i, SiApachekafka],
  [/postgres|neon/i, SiPostgresql], [/docker/i, SiDocker], [/rust/i, SiRust],
  [/twilio|conversationrelay/i, PiChatCircleText], [/stellar|soroban/i, SiStellar],
  [/atlassian|forge|rovo/i, SiAtlassian], [/ollama/i, SiOllama],
  [/vercel/i, SiVercel], [/firebase/i, SiFirebase], [/tailwind/i, SiTailwindcss],
  [/graph|algorithm|system design|architecture|dsa/i, PiTreeStructure],
  [/database|sql|redis|storage/i, PiDatabase], [/cloud|deploy|server/i, PiCloud],
  [/ai|agent|llm|model/i, PiSparkle], [/security|auth|escrow/i, PiShieldCheck],
  [/git|source/i, PiGitBranch], [/3d|three|simulation/i, PiCube],
  [/web|frontend|browser/i, PiGlobe], [/api|backend|rest/i, PiBracketsCurly],
  [/linux|shell|cli/i, PiTerminal], [/performance|real.time/i, PiLightning],
  [/hardware|compute/i, PiCpu],
];

export function TechIcon({ name }) {
  const I = TECH_ICONS.find(([test]) => test.test(name))?.[1] || PiCode;
  return <I className="liquid-tech-ico" aria-hidden="true" focusable="false" />;
}

export function NavIcon({ path, className = "" }) {
  const I = ROUTE_ICONS[path] || PiCube;
  return <I className={className} aria-hidden="true" focusable="false" />;
}

// Only the colored backing has the goo filter; glyphs and words remain crisp.
export function GooGlyph({ children, tone = "violet", className = "" }) {
  return (
    <span className={`liquid-glyph liquid-${tone} ${className}`} aria-hidden="true">
      <span className="liquid-glyph-fluid">
        <i /><i /><i />
      </span>
      <span className="liquid-glyph-symbol">{children}</span>
    </span>
  );
}

export function GooCurtain({ path }) {
  return (
    <div className="liquid-curtain" aria-hidden="true">
      <div className="liquid-curtain-layer liquid-curtain-lime">
        <div className="liquid-curtain-fluid">
          <i className="liquid-curtain-sheet" />
          {Array.from({ length: 7 }, (_, i) => <i key={i} className="liquid-curtain-drop" style={{ "--drop": i }} />)}
        </div>
      </div>
      <div className="liquid-curtain-layer liquid-curtain-violet">
        <div className="liquid-curtain-fluid">
          <i className="liquid-curtain-sheet" />
          {Array.from({ length: 7 }, (_, i) => <i key={i} className="liquid-curtain-drop" style={{ "--drop": i }} />)}
        </div>
        <GooGlyph className="liquid-curtain-emblem" tone="lime"><NavIcon path={path} /></GooGlyph>
      </div>
    </div>
  );
}

const REACT_TARGET = [
  ".hc-door", ".hc-fact", ".bx-lnk", ".bx-menu", ".bx-theme", ".ml",
  ".pf-btn", ".pf-nav", ".pf-mini", ".cf-topic", ".ct-copy", ".ct-send",
  ".rm-btn", ".rm-pills button", ".rm-chip.is-btn", ".cl-launch",
  ".hx-pz-shuffle", ".hx-pz-modes button", ".hello-go",
].join(",");

const REVEAL_TARGET = [
  ".hc-build-signal", ".hc-facts", ".pf-lineup", ".pf-plate",
  ".pd-deck", ".cf-deck", ".sg-grid", ".ed-end", ".rm-sec",
].join(",");

export function LiquidEffects({ path }) {
  const [burst, setBurst] = useState(null);
  const sequence = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    setBurst(null);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const calm = (el) => media.matches || !!el?.closest(".rm[data-calm='on'],.rm[data-contrast='high']");
    const react = (event) => {
      const el = event.target.closest?.(REACT_TARGET);
      if (!el || calm(el) || el.matches(":disabled,[aria-disabled='true']") || event.button !== 0) return;
      const r = el.getBoundingClientRect();
      const x = event.clientX || r.left + r.width / 2;
      const y = event.clientY || r.top + r.height / 2;
      setBurst({ x, y, id: ++sequence.current });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setBurst(null), 650);
    };
    document.addEventListener("pointerdown", react, { passive: true });
    // Animate only on first arrival in the viewport; no content depends on JS visibility.
    let observer;
    if (!media.matches && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!calm(entry.target)) entry.target.classList.add("liquid-arrive");
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: 0.04 });
      document.querySelectorAll(REVEAL_TARGET).forEach((el) => observer.observe(el));
    }
    return () => {
      document.removeEventListener("pointerdown", react);
      observer?.disconnect();
      clearTimeout(timer.current);
    };
  }, [path]);

  return (
    <>
      <svg className="liquid-definitions" aria-hidden="true" focusable="false">
        <defs>
          <filter id="portfolio-liquid" x="-60%" y="-60%" width="220%" height="220%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
          <filter id="portfolio-liquid-wide" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="blur" />
            <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
          </filter>
        </defs>
      </svg>
      {burst && (
        <div key={burst.id} className="liquid-burst" aria-hidden="true" style={{ left: burst.x, top: burst.y }}>
          {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ "--angle": `${i * 60}deg` }} />)}
        </div>
      )}
    </>
  );
}
