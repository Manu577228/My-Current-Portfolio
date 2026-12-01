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

import "./AnimatedIcons.css";

const Svg = ({ k, className = "", children, ...rest }) => (
  <svg
    viewBox="0 0 24 24"
    className={`ai ai-${k} ${className}`.trim()}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

export const AiProjects = (p) => (
  <Svg k="projects" {...p}>
    <rect className="q q1" x="3.5" y="3.5" width="7.5" height="7.5" rx="2" />
    <rect className="q q2" x="13" y="3.5" width="7.5" height="7.5" rx="2" />
    <rect className="q q3" x="3.5" y="13" width="7.5" height="7.5" rx="2" />
    <rect className="q q4" x="13" y="13" width="7.5" height="7.5" rx="2" />
  </Svg>
);
export const AiUser = (p) => (
  <Svg k="user" {...p}>
    <circle className="head" cx="12" cy="8" r="3.8" />
    <path className="body" d="M4.5 20.5c.6-3.9 3.7-6.2 7.5-6.2s6.9 2.3 7.5 6.2" />
  </Svg>
);
export const AiBriefcase = (p) => (
  <Svg k="briefcase" {...p}>
    <path className="handle" d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" />
    <rect x="3" y="8" width="18" height="12" rx="3" />
    <path d="M3 13.5h18" />
    <path className="clasp" d="M11 13.5h2" strokeWidth="2.6" />
  </Svg>
);
export const AiSend = (p) => (
  <Svg k="send" {...p}>
    <g className="plane">
      <path d="M21 3 3 10.2l7 3.1 3.1 7z" />
      <path d="M21 3 10 13.3" />
    </g>
  </Svg>
);
export const AiHeart = (p) => (
  <Svg k="heart" {...p}>
    <path
      d="M12 20.2s-7.5-4.6-7.5-10.4A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4c0 5.8-7.5 10.4-7.5 10.4z"
      fill="currentColor"
      fillOpacity="0.18"
    />
  </Svg>
);

export const AiArrowRight = (p) => (
  <Svg k="arrow-r" {...p}>
    <g className="mv">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </g>
  </Svg>
);
export const AiArrowUpRight = (p) => (
  <Svg k="arrow-ur" {...p}>
    <g className="mv">
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </g>
  </Svg>
);
export const AiArrowUp = (p) => (
  <Svg k="arrow-u" {...p}>
    <g className="mv">
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </g>
  </Svg>
);
export const AiCaretDown = (p) => (
  <Svg k="caret" {...p}>
    <path className="mv" d="m6 9 6 6 6-6" />
  </Svg>
);

export const AiClock = (p) => (
  <Svg k="clock" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path className="min" d="M12 12V6.6" />
    <path className="hr" d="M12 12l3.2 2" />
  </Svg>
);
export const AiRadar = (p) => (
  <Svg k="radar" {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4.6" opacity="0.55" />
    <path className="sweep" d="M12 12 18.4 5.6" />
    <circle className="blip" cx="16" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
  </Svg>
);
export const AiLayers = (p) => (
  <Svg k="layers" {...p}>
    <path className="l3" d="m3 16.2 9 4.8 9-4.8" />
    <path className="l2" d="m3 12 9 4.8 9-4.8" />
    <path className="l1" d="M12 3 3 7.8l9 4.8 9-4.8z" />
  </Svg>
);
export const AiBolt = (p) => (
  <Svg k="bolt" {...p}>
    <path
      className="zap"
      d="M13.2 3 5.5 13.4h5.8L10.6 21l7.9-10.5h-5.9z"
      fill="currentColor"
      fillOpacity="0.18"
    />
  </Svg>
);
export const AiKeys = (p) => (
  <Svg k="keys" {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="3" />
    <path className="k k1" d="M6.5 10h.01" strokeWidth="2.4" />
    <path className="k k2" d="M10.2 10h.01" strokeWidth="2.4" />
    <path className="k k3" d="M13.8 10h.01" strokeWidth="2.4" />
    <path className="k k4" d="M17.5 10h.01" strokeWidth="2.4" />
    <path className="space" d="M7.5 14.2h9" />
  </Svg>
);

export const AiCode = (p) => (
  <Svg k="code" {...p}>
    <path className="lt" d="m8.5 7-5 5 5 5" />
    <path className="rt" d="m15.5 7 5 5-5 5" />
    <path className="sl" d="m13.4 5.5-2.8 13" />
  </Svg>
);
export const AiDb = (p) => (
  <Svg k="db" {...p}>
    <ellipse cx="12" cy="6" rx="7.5" ry="3" />
    <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
    <path className="d3" d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
  </Svg>
);
export const AiSpark = (p) => (
  <Svg k="spark" {...p}>
    <path
      d="M12 3c.6 4.6 3.4 7.4 9 9-5.6 1.6-8.4 4.4-9 9-.6-4.6-3.4-7.4-9-9 5.6-1.6 8.4-4.4 9-9z"
      fill="currentColor"
      fillOpacity="0.18"
    />
  </Svg>
);

export const AiId = (p) => (
  <Svg k="id" {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <circle cx="8.8" cy="10.6" r="1.9" />
    <path d="M5.8 16c.5-1.5 1.6-2.2 3-2.2s2.5.7 3 2.2" />
    <path className="ln ln1" d="M14.5 10h3.5" />
    <path className="ln ln2" d="M14.5 14h2.5" />
  </Svg>
);

export const AiClose = (p) => (
  <Svg k="close" {...p}>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </Svg>
);
export const AiCopy = (p) => (
  <Svg k="copy" {...p}>
    <path className="back" d="M5 15.5V6.5A2.5 2.5 0 0 1 7.5 4H15" />
    <rect className="front" x="9" y="8" width="11" height="12" rx="2.5" />
  </Svg>
);
export const AiCheck = (p) => (
  <Svg k="check" {...p}>
    <path className="tick" pathLength="1" d="m5 12.8 4.6 4.6L19 7.6" />
  </Svg>
);
export const AiDownload = (p) => (
  <Svg k="download" {...p}>
    <g className="mv">
      <path d="M12 4v11" />
      <path d="m7 11 5 5 5-5" />
    </g>
    <path d="M5 20h14" />
  </Svg>
);
export const AiPhone = (p) => (
  <Svg k="phone" {...p}>
    <g className="dev">
      <rect x="7" y="2.5" width="10" height="19" rx="2.8" />
      <path d="M11 18.5h2" />
    </g>
  </Svg>
);
export const AiPdf = (p) => (
  <Svg k="pdf" {...p}>
    <path d="M6 3h8l5 5v13H6z" />
    <path d="M14 3v5h5" />
    <path className="ln ln1" d="M9.5 13h6" />
    <path className="ln ln2" d="M9.5 17h4" />
  </Svg>
);

export const AiPlay = (p) => (
  <Svg k="play" {...p}>
    <path className="tri" d="M8 5.2v13.6L19 12z" fill="currentColor" />
  </Svg>
);
export const AiPause = (p) => (
  <Svg k="pause" {...p}>
    <rect className="b1" x="6.5" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" />
    <rect className="b2" x="13.7" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" />
  </Svg>
);

export const AiSpeaker = (p) => (
  <Svg k="speaker" {...p}>
    <path d="M4 9.5v5h3.6L13 19V5L7.6 9.5z" />
    <path className="w1" d="M16 9.2a4 4 0 0 1 0 5.6" />
    <path className="w2" d="M18.6 6.6a7.6 7.6 0 0 1 0 10.8" />
  </Svg>
);
export const AiSkip = (p) => (
  <Svg k="skip" {...p}>
    <g className="mv">
      <path d="M5 5.5 15 12 5 18.5z" />
      <path d="M19 5v14" />
    </g>
  </Svg>
);
export const AiShuffle = (p) => (
  <Svg k="shuffle" {...p}>
    <g className="flow">
      <path d="M3 7h3.5c5 0 6 10 11 10H21" />
      <path d="M3 17h3.5c1.6 0 2.8-.7 3.8-1.8" />
      <path d="M13.5 8.8C14.5 7.7 15.8 7 17.5 7H21" />
    </g>
    <path d="m18 4 3 3-3 3" />
    <path d="m18 14 3 3-3 3" />
  </Svg>
);

export const AiWave = (p) => (
  <Svg k="wave" {...p}>
    <path className="hand" d="M8 13V6.8a1.3 1.3 0 0 1 2.6 0V11M10.6 10.5V5.4a1.3 1.3 0 0 1 2.6 0v5.1M13.2 10.5V6.6a1.3 1.3 0 0 1 2.6 0v6.1M15.8 10.4a1.3 1.3 0 0 1 2.6 0v4.4c0 3.4-2.3 5.7-5.6 5.7-2.7 0-4.2-1.2-5.4-3.1L4.9 14a1.3 1.3 0 0 1 2.2-1.4z" />
    <path className="arc a1" d="M3.8 8.5a6 6 0 0 1 1.7-3" />
    <path className="arc a2" d="M20.2 8.5a6 6 0 0 0-1.7-3" />
  </Svg>
);
export const AiTrophy = (p) => (
  <Svg k="trophy" {...p}>
    <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
    <path d="M8 6H5v1.5A3 3 0 0 0 8 10.5M16 6h3v1.5a3 3 0 0 1-3 3" />
    <path d="M12 13v3.5M9.5 20h5M10 16.5h4V20" />
    <path className="shine" d="M10.4 6.4v2.2" />
  </Svg>
);
export const AiFunction = (p) => (
  <Svg k="function" {...p}>
    <path d="M14.5 4.5c-2.6-.9-3.8.5-4.2 3L9 17c-.4 2.5-1.6 3.8-4.2 3M6 11.2h8" />
    <g className="x">
      <path d="M14.5 14.5l5 5M19.5 14.5l-5 5" />
    </g>
  </Svg>
);
export const AiTree = (p) => (
  <Svg k="tree" {...p}>
    <path d="M12 7v4M12 11H6v5M12 11h6v5" />
    <circle className="n n1" cx="12" cy="5" r="2.2" />
    <circle className="n n2" cx="6" cy="18" r="2.2" />
    <circle className="n n3" cx="18" cy="18" r="2.2" />
  </Svg>
);
export const AiYoutube = (p) => (
  <Svg k="youtube" {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path className="tri" d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" />
  </Svg>
);
