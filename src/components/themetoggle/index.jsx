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

import { useEffect, useSyncExternalStore } from "react";
import { PiMoonStarsDuotone } from "react-icons/pi";

const isTheme = (value) => value === "dark" || value === "light";

const readTheme = () => {
  const active = document.documentElement.getAttribute("data-theme");
  if (isTheme(active)) return active;
  try {
    const saved = localStorage.getItem("theme");
    if (isTheme(saved)) return saved;
  } catch (e) {}
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
};

const subscribeTheme = (onChange) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

// The header and recruiter dashboard share the same document theme.
export const useTheme = () => {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light");
  useEffect(() => {
    if (!isTheme(document.documentElement.getAttribute("data-theme"))) {
      applyTheme(readTheme());
    }
  }, []);
  return theme;
};

export const toggleTheme = () => {
  const next = readTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  return next;
};

const Themetoggle = () => {
  const theme = useTheme();

  return (
    <div
      className="nav_ac"
      role="button"
      tabIndex={0}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={toggleTheme}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleTheme();
        }
      }}
    >
      <PiMoonStarsDuotone />
    </div>
  );
};

export default Themetoggle;
