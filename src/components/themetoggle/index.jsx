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

import { useEffect, useState } from "react";
import { PiMoonStarsDuotone } from "react-icons/pi";

const initialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch (e) {}
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const Themetoggle = () => {
  const [theme, settheme] = useState(initialTheme);

  const themetoggle = () => settheme((t) => (t === "dark" ? "light" : "dark"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  return (
    <div
      className="nav_ac"
      role="button"
      tabIndex={0}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={themetoggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          themetoggle();
        }
      }}
    >
      <PiMoonStarsDuotone />
    </div>
  );
};

export default Themetoggle;
