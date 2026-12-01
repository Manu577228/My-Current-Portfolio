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

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AiArrowRight, AiId, AiWave } from "./AnimatedIcons";
import "./RecruiterBeacon.css";

const pick = (cs, name, fallback) => cs.getPropertyValue(name).trim() || fallback;

const toneOf = (color) => {
  const probe = document.createElement("i");
  probe.style.color = color;
  document.body.appendChild(probe);
  const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g) || [10, 10, 10];
  document.body.removeChild(probe);
  const [r, g, b] = m.map(Number);
  return 0.299 * r + 0.587 * g + 0.114 * b < 140 ? "dark" : "light";
};

const RecruiterBeacon = ({ to = "/recruiter" }) => {
  const ref = useRef(null);
  const [tone, setTone] = useState("dark");

  useEffect(() => {
    const read = () => {
      if (!ref.current) return;
      const paper = getComputedStyle(ref.current).getPropertyValue("--paper").trim();
      setTone(toneOf(paper || "#0a0a0a"));
    };
    read();
    const mo = new MutationObserver(read);
    const opts = {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme", "data-bs-theme"],
    };
    [document.documentElement, document.body].forEach((n) => mo.observe(n, opts));
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", read);
    return () => {
      mo.disconnect();
      if (mq.removeEventListener) mq.removeEventListener("change", read);
    };
  }, []);

  return (
    <div className={`rb rb--${tone}`} ref={ref}>
      <Link
        to={to}
        className="rb-link"
        aria-label="Recruiters, click here: open Recruiter Mode with resume, projects and proof on one page"
      >
        <span className="rb-glass">
          <span className="rb-lead">
            <span className="rb-wave" aria-hidden="true">
              <AiWave />
            </span>
            <span className="rb-copy">
              <small>Hiring?</small>
              <b>Recruiters, click here</b>
            </span>
          </span>

          <span className="rb-btn">
            <AiId aria-hidden="true" className="rb-btn-i" />
            <span className="rb-btn-t">Recruiter Mode</span>
            <span className="rb-btn-go" aria-hidden="true">
              <AiArrowRight />
            </span>
          </span>
        </span>
      </Link>
    </div>
  );
};

export default RecruiterBeacon;
