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

import { useEffect, useMemo, useRef } from "react";
import "./style.css";
import { socialprofils } from "../../content_option";

const INK = "#2b2119";
const CREAM = "#f7eedf";
const TEAL = "#2bc4a8";
const DEEP = "#0a6e5f";
const CLAY = "#d68c46";
const FONT = '"Bricolage Grotesque", "Hanken Grotesk", system-ui, sans-serif';

const VOICES = {
  github: "/Social-icons-voices/Github.mp3",
  linkedin: "/Social-icons-voices/Linkedin.mp3",
  youtube: "/Social-icons-voices/Youtube.mp3",
};

const BRAND = {
  twitter: "#14171a",
  github: "#8957e5",
  facebook: "#1877f2",
  linkedin: "#0a66c2",
  youtube: "#ff0033",
  twitch: "#9146ff",
};
const TINT = {
  twitter: "#5b6670",
  github: "#b79cf2",
  facebook: "#7fb2ff",
  linkedin: "#5fa8e8",
  youtube: "#ff7a90",
  twitch: "#c3a1ff",
};

const ITEMS = [
  {
    key: "twitter",
    name: "X",
    body: BRAND.twitter,
    tint: TINT.twitter,
    glyph: (
      <path d="M-6.5 -6.5 L6.5 6.5 M6.5 -6.5 L-6.5 6.5" strokeWidth="3.4" />
    ),
  },
  {
    key: "github",
    name: "GitHub",
    body: BRAND.github,
    tint: TINT.github,
    glyph: (
      <path
        d="M-3 -6.5 L-8.5 0 L-3 6.5 M3 -6.5 L8.5 0 L3 6.5"
        strokeWidth="3"
      />
    ),
  },
  {
    key: "facebook",
    name: "Facebook",
    body: BRAND.facebook,
    tint: TINT.facebook,
    glyph: (
      <text
        y="7.5"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={BRAND.facebook}
        stroke="none"
        style={{ fontFamily: FONT }}
      >
        f
      </text>
    ),
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    body: BRAND.linkedin,
    tint: TINT.linkedin,
    glyph: (
      <text
        y="5.5"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fill={BRAND.linkedin}
        stroke="none"
        style={{ fontFamily: FONT }}
      >
        in
      </text>
    ),
  },
  {
    key: "youtube",
    name: "YouTube",
    body: BRAND.youtube,
    tint: TINT.youtube,
    glyph: (
      <path d="M-4 -6.5 L7 0 L-4 6.5Z" fill={BRAND.youtube} strokeWidth="2" />
    ),
  },
  {
    key: "twitch",
    name: "Twitch",
    body: BRAND.twitch,
    tint: TINT.twitch,
    glyph: (
      <>
        <path
          d="M-7 -6 H7 V3 H2.5 L-1 6.5 V3 H-7Z"
          strokeWidth="2.6"
          stroke={BRAND.twitch}
        />
        <path
          d="M-2.5 -3 V0.5 M2.5 -3 V0.5"
          strokeWidth="2.6"
          stroke={BRAND.twitch}
        />
      </>
    ),
  },
];

const VW = 300;
const VH = 440;
const RAIL_Y = 84;
const HUB_REST = 100;
const FLOOR = 288;
const CAP_R = 24;
const CARRY = 38;
const MIN_X = 52;
const MAX_X = 250;
const CHUTE_X = 52;
const HOME_X = 160;
const TRAY_X = 90;
const TRAY_Y = 414;

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const shuffle = (a) => {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const readFlag = (k, dflt) => {
  try {
    const v = localStorage.getItem(k);
    return v === null ? dflt : v === "1";
  } catch (e) {
    return dflt;
  }
};
const writeFlag = (k, v) => {
  try {
    localStorage.setItem(k, v ? "1" : "0");
  } catch (e) {}
};

const box = (x, y, w, h) => ({
  left: `${(x / VW) * 100}%`,
  top: `${(y / VH) * 100}%`,
  width: `${(w / VW) * 100}%`,
  height: `${(h / VH) * 100}%`,
});

const Badge = ({ it, r = 9.5 }) => (
  <g
    stroke={INK}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  >
    <circle r={r} fill={CREAM} />
    <g transform={`scale(${(r / 13).toFixed(3)})`}>{it.glyph}</g>
  </g>
);

const Capsule = ({ it }) => (
  <g className="cl-cap-in">
    <g className="cl-bot">
      <path d="M-24 0 A24 24 0 0 0 24 0 Z" fill={it.body} />
    </g>
    <g className="cl-top">
      <path d="M-24 0 A24 24 0 0 1 24 0 Z" fill={it.tint} fillOpacity=".5" />
      <path d="M-24 0 A24 24 0 0 1 24 0 Z" fill="#fff" fillOpacity=".38" />
      <ellipse
        cx="-11"
        cy="-15"
        rx="6"
        ry="3.4"
        fill="#fff"
        fillOpacity=".75"
        transform="rotate(-35 -11 -15)"
      />
    </g>
    <path d="M-24 0 H24" stroke={INK} strokeWidth="2.4" />
    <circle r="24" fill="none" stroke={INK} strokeWidth="3.2" />
    <g transform="translate(0 11)">
      <Badge it={it} r={9} />
    </g>
    <g className="cl-eyes">
      {[-8, 8].map((x) => (
        <g key={x} transform={`translate(${x} -9)`}>
          <circle r="4.8" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <circle className="cl-pu" r="2.3" fill={INK} />
        </g>
      ))}
    </g>
  </g>
);

export const Socialicons = () => {
  const items = useMemo(() => ITEMS.filter((i) => socialprofils[i.key]), []);
  const rootRef = useRef(null);

  const startMin = useMemo(() => {
    if (typeof window === "undefined") return true;
    // Start as a compact launcher so it never obscures the portfolio on arrival.
    // Preserve the visitor’s saved expanded/minimized preference.
    return readFlag("claw-min", true);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !items.length) return undefined;
    const $ = (s) => root.querySelector(s);
    const $$ = (s) => [...root.querySelectorAll(s)];
    const NS = "http://www.w3.org/2000/svg";

    const svg = $(".cl-svg");
    const clawG = $(".cl-claw");
    const cable = $(".cl-cable");
    const carriage = $(".cl-carriage");
    const hubG = $(".cl-hub");
    const prR = $(".cl-pr");
    const prL = $(".cl-pl");
    const stick = $(".cl-stick");
    const grabArt = $(".cl-grabart");
    const led = $(".cl-led");
    const live = $(".cl-live");
    const conf = $(".cl-conf-host");
    const tray = $(".cl-tray");
    const ticket = $(".cl-ticket");
    const chuteGlow = $(".cl-chuteglow");
    const soundBtn = $(".cl-soundbtn");
    const grabBtn = $(".cl-grabbtn");
    const stickHit = $(".cl-stickhit");
    const windowG = $(".cl-window");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let soundOn = readFlag("claw-sound", false);
    const syncSound = () => {
      soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
      root.classList.toggle("sound-on", soundOn);
    };
    syncSound();

    let actx = null;
    const ctx = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        actx = actx || new AC();
        if (actx.state === "suspended") actx.resume();
        return actx;
      } catch (e) {
        return null;
      }
    };
    const tone = (f, dur, type = "square", vol = 0.05, to = 0, delay = 0) => {
      if (!soundOn) return;
      const c = ctx();
      if (!c) return;
      try {
        const t = c.currentTime + delay;
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f, t);
        if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(c.destination);
        o.start(t);
        o.stop(t + dur + 0.04);
      } catch (e) {}
    };
    const sfx = {
      tick: () => tone(880, 0.04, "square", 0.025),
      coin: () => {
        tone(988, 0.08, "square", 0.05);
        tone(1319, 0.22, "square", 0.05, 0, 0.08);
      },
      drop: () => tone(520, 0.9, "sawtooth", 0.03, 160),
      clunk: () => tone(150, 0.16, "square", 0.08, 70),
      fail: () => {
        tone(330, 0.5, "triangle", 0.1, 110);
      },
      win: () =>
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, k) =>
          tone(f, 0.28, "triangle", 0.09, 0, k * 0.09),
        ),
      pop: () => tone(300, 0.14, "sine", 0.12, 900),
    };
    const voices = {};
    items.forEach((it) => {
      if (!VOICES[it.key]) return;
      const a = new Audio(VOICES[it.key]);
      a.preload = "auto";
      voices[it.key] = a;
    });

    let ledText = "";
    const setStatus = (txt, speak = true) => {
      if (txt === ledText) return;
      ledText = txt;
      led.textContent = txt;
      if (speak) live.textContent = txt;
    };

    const capEls = $$(".cl-cap");
    const n = items.length;
    const order = shuffle(items.map((_, i) => i));
    const n1 = Math.max(1, Math.ceil((n * 2) / 3));
    const slots = [];
    for (let k = 0; k < n1; k++) {
      slots.push({
        x: n1 > 1 ? 104 + (k * 140) / (n1 - 1) : 175,
        y: FLOOR - CAP_R,
      });
    }
    for (let k = 0; slots.length < n && k < n1 - 1; k += 2) {
      slots.push({
        x: (slots[k].x + slots[k + 1].x) / 2,
        y: FLOOR - CAP_R - 40,
      });
    }
    for (let k = 1; slots.length < n && k < n1 - 1; k += 2) {
      slots.push({
        x: (slots[k].x + slots[k + 1].x) / 2,
        y: FLOOR - CAP_R - 40,
      });
    }
    const caps = items.map((it, i) => {
      const s = slots[order[i]] || slots[0];
      const sx = s.x + rand(-3, 3);
      const sr = rand(-18, 18);
      return {
        it,
        i,
        el: capEls[i],
        pu: [...capEls[i].querySelectorAll(".cl-pu")],
        slotX: sx,
        slotY: s.y,
        slotR: sr,
        x: sx,
        y: s.y,
        rot: sr,
        vx: 0,
        vy: 0,
        mode: "pile",
        chute: false,
        wake: 0,
      };
    });
    const lookAt = { x: HOME_X, y: 140 };

    const S = {
      state: "idle",
      t: 0,
      x: HOME_X,
      tx: HOME_X,
      vx: 0,
      maxSp: 250,
      hub: HUB_REST,
      hubT: HUB_REST,
      pc: 0,
      pcT: 0,
      sw: 0,
      swV: 0,
      carry: null,
      target: null,
      slipY: 0,
      fails: 0,
      ctlS: 0,
    };
    let ctl = 0;
    let keyL = false;
    let keyR = false;
    let lastInput = performance.now();
    let wander = 0;
    const touch = () => {
      lastInput = performance.now();
    };
    const timers = [];
    const later = (fn, ms) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const burst = (x, y, n2, colors) => {
      if (calm) return;
      for (let i = 0; i < n2; i++) {
        const r = document.createElementNS(NS, i % 3 ? "rect" : "circle");
        const s = rand(4, 8);
        if (r.tagName === "rect") {
          r.setAttribute("width", s);
          r.setAttribute("height", s * 1.6);
        } else r.setAttribute("r", s / 2);
        r.setAttribute("x", x);
        r.setAttribute("y", y);
        r.setAttribute("cx", x);
        r.setAttribute("cy", y);
        r.setAttribute("fill", colors[i % colors.length]);
        r.setAttribute("class", "cl-confetti");
        conf.appendChild(r);
        const ang = rand(-Math.PI * 0.95, -Math.PI * 0.05);
        const d = rand(50, 150);
        const dx = Math.cos(ang) * d;
        const dy = Math.sin(ang) * d;
        const an = r.animate(
          [
            { transform: "translate(0px,0px) rotate(0deg)", opacity: 1 },
            {
              transform: `translate(${dx}px,${dy}px) rotate(${rand(-360, 360)}deg)`,
              opacity: 1,
              offset: 0.55,
            },
            {
              transform: `translate(${dx * 1.15}px,${dy + 130}px) rotate(${rand(-540, 540)}deg)`,
              opacity: 0,
            },
          ],
          { duration: rand(900, 1500), easing: "cubic-bezier(.2,.7,.3,1)" },
        );
        an.onfinish = () => r.remove();
      }
    };

    const clearTray = () => {
      tray.textContent = "";
      ticket.classList.remove("on");
    };

    const win = (c) => {
      c.mode = "gone";
      c.el.style.visibility = "hidden";
      setStatus("PRIZE!");
      later(() => {
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "cl-traycap");
        g.innerHTML = c.el.querySelector(".cl-cap-in").outerHTML;
        tray.appendChild(g);
        const base = `translate(${TRAY_X}px,`;
        const sc = " scale(.82)";
        if (!calm) {
          g.animate(
            [
              { transform: `${base}372px)${sc}` },
              { transform: `${base}415px)${sc}`, offset: 0.5 },
              { transform: `${base}404px)${sc}`, offset: 0.72 },
              { transform: `${base}415px)${sc}` },
            ],
            { duration: 620, easing: "ease-in", fill: "forwards" },
          );
        } else g.style.transform = `${base}415px)${sc}`;
        g.style.transform = `${base}415px)${sc}`;
        sfx.clunk();
        later(() => {
          const top = g.querySelector(".cl-top");
          const bot = g.querySelector(".cl-bot");
          sfx.pop();
          if (!calm) {
            top.animate(
              [
                { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
                {
                  transform: "translate(-20px,-40px) rotate(-70deg)",
                  opacity: 0,
                },
              ],
              {
                duration: 560,
                easing: "cubic-bezier(.2,.8,.3,1)",
                fill: "forwards",
              },
            );
            bot.animate(
              [
                { transform: "scale(1)" },
                { transform: "scale(1.15)", offset: 0.3 },
                { transform: "scale(0)", opacity: 0 },
              ],
              { duration: 700, delay: 380, fill: "forwards" },
            );
          } else {
            top.style.opacity = 0;
            bot.style.opacity = 0;
          }
          burst(TRAY_X, 404, 34, [
            c.it.body,
            c.it.tint,
            "#ffffff",
            CREAM,
            CLAY,
            TEAL,
          ]);
          sfx.win();
          ticket.href = socialprofils[c.it.key];
          ticket.dataset.key = c.it.key;
          ticket.dataset.ready = "";
          ticket.querySelector(".cl-t-go").textContent = "Open it ↗";
          ticket.style.setProperty("--c", c.it.body);
          ticket.querySelector(".cl-t-name").textContent = c.it.name;
          ticket.setAttribute(
            "aria-label",
            `You won ${c.it.name}. Open it in a new tab.`,
          );
          ticket.classList.add("on");
          setStatus(`${c.it.name.toUpperCase()}!`);
          live.textContent = `You won ${c.it.name}! Use the prize ticket link to open it.`;
        }, 760);
      }, 380);

      later(() => {
        c.mode = "fall";
        c.chute = false;
        c.x = c.slotX;
        c.y = -50;
        c.vx = 0;
        c.vy = 0;
        c.rot = rand(-40, 40);
        c.el.style.visibility = "visible";
      }, 2600);
    };

    const hubTargetFor = (x) => {
      let best = null;
      caps.forEach((c) => {
        if (c.mode !== "pile" || Math.abs(c.x - x) > 26) return;
        if (!best || c.y < best.y) best = c;
      });
      S.target = best;
      return best ? best.y - CARRY : FLOOR - 52;
    };

    const grab = () => {
      if (S.state !== "idle") return;
      touch();
      clearTray();
      S.state = "drop";
      S.pcT = 0;
      S.hubT = hubTargetFor(S.x);
      sfx.coin();
      sfx.drop();
      setStatus("DROPPING");
    };

    const step = (dt, now) => {
      const st = S.state;

      if (st === "idle") {
        const c = clamp(ctl + (keyR ? 1 : 0) - (keyL ? 1 : 0), -1, 1);
        if (Math.abs(c) > 0.04) {
          S.tx = clamp(S.tx + c * 215 * dt, MIN_X, MAX_X);
          touch();
        }
        S.maxSp = 250;

        if (!calm && now - lastInput > 9000) {
          wander -= dt;
          if (wander <= 0) {
            S.tx = rand(MIN_X + 10, MAX_X);
            S.pcT = Math.random() < 0.35 ? 1 : 0;
            wander = rand(1.6, 3);
          }
          if (Math.floor(now / 2600) % 2) setStatus("INSERT COIN", false);
          else setStatus("GRAB A PAL", false);
        } else if (
          ledText === "INSERT COIN" ||
          ledText === "GRAB A PAL" ||
          ledText === ""
        )
          setStatus("READY", false);
        else if (
          ledText !== "READY" &&
          !S.hoverName &&
          now - lastInput > 3500 &&
          st === "idle" &&
          ledText !== "PRIZE!" &&
          !/!$/.test(ledText)
        )
          setStatus("READY", false);
      }

      const dx = S.tx - S.x;
      const sp = clamp(dx * 6, -S.maxSp, S.maxSp);
      S.x += sp * dt;
      S.vx = sp;
      const swTarget = calm ? 0 : clamp(S.vx / 300, -1, 1) * 9;
      S.swV += ((swTarget - S.sw) * 70 - S.swV * 6.5) * dt;
      S.sw += S.swV * dt;
      S.pc += (S.pcT - S.pc) * Math.min(1, dt * (S.state === "close" ? 7 : 10));
      S.ctlS +=
        (ctl + (keyR ? 1 : 0) - (keyL ? 1 : 0) - S.ctlS) * Math.min(1, dt * 14);

      if (st === "drop") {
        S.hub = Math.min(S.hubT, S.hub + 150 * dt);
        if (S.hub >= S.hubT - 0.5) {
          S.state = "close";
          S.t = 0;
          S.pcT = 1;
          setStatus("GRABBING");
          sfx.clunk();
        }
      } else if (st === "close") {
        S.t += dt;
        if (S.t > 0.6) {
          const tg = S.target && S.target.mode === "pile" ? S.target : null;
          if (tg) {
            const p = S.fails > 0 ? 0.96 : 0.7;
            tg.mode = "carry";
            S.carry = tg;
            if (Math.random() < p) {
              S.slipY = 0;
              setStatus("GOT ONE");
            } else {
              S.slipY = lerp(S.hub, HUB_REST, rand(0.3, 0.65));
              setStatus("HOLD ON");
            }
          } else {
            S.fails += 1;
            setStatus("MISSED");
            sfx.fail();
          }
          S.state = "lift";
        }
      } else if (st === "lift") {
        S.hub = Math.max(HUB_REST, S.hub - (S.carry ? 95 : 140) * dt);
        if (S.carry && S.slipY && S.hub <= S.slipY) {
          const c = S.carry;
          S.carry = null;
          c.mode = "fall";
          c.chute = false;
          c.vx = rand(-25, 25);
          c.vy = 0;
          S.fails += 1;
          S.pcT = 0.55;
          S.slipY = 0;
          setStatus("OOPS!");
          sfx.fail();
        }
        if (S.hub <= HUB_REST + 0.5) {
          if (S.carry) {
            S.state = "haul";
            S.tx = CHUTE_X;
            S.maxSp = 150;
            setStatus("HAULING");
          } else {
            S.pcT = 0;
            S.state = "idle";
            touch();
          }
        }
      } else if (st === "haul") {
        chuteGlow.classList.add("on");
        if (Math.abs(S.x - CHUTE_X) < 2.5) {
          const c = S.carry;
          S.carry = null;
          c.mode = "fall";
          c.chute = true;
          c.vx = 0;
          c.vy = 0;
          c.x = CHUTE_X;
          S.pcT = 0;
          S.state = "release";
          S.t = 0;
          S.fails = 0;
        }
      } else if (st === "release") {
        S.t += dt;
        if (S.t > 0.7) {
          chuteGlow.classList.remove("on");
          S.state = "return";
          S.tx = HOME_X;
          S.maxSp = 210;
        }
      } else if (st === "return") {
        if (Math.abs(S.x - HOME_X) < 3) {
          S.state = "idle";
          touch();
        }
      }

      caps.forEach((c) => {
        if (c.mode === "carry") {
          const d = S.hub - RAIL_Y + CARRY;
          const a = (S.sw * Math.PI) / 180;
          c.x = S.x + Math.sin(a) * d;
          c.y = RAIL_Y + Math.cos(a) * d;
          c.rot = S.sw;
        } else if (c.mode === "fall") {
          c.vy += 1800 * dt;
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.rot += c.vx * dt * 0.8;
          if (c.chute) {
            if (c.y > FLOOR + 70) {
              c.mode = "wait";
              win(c);
            }
          } else {
            c.x += (c.slotX - c.x) * Math.min(1, dt * 5);
            c.rot += (c.slotR - c.rot) * Math.min(1, dt * 6);
            if (c.y >= c.slotY) {
              c.y = c.slotY;
              if (c.vy > 200) c.vy = -c.vy * 0.33;
              else {
                c.vy = 0;
                c.vx = 0;
                c.mode = "pile";
              }
            }
          }
        } else if (c.mode === "pile") {
          c.x += (c.slotX - c.x) * Math.min(1, dt * 8);
          c.y += (c.slotY - c.y) * Math.min(1, dt * 8);
          c.rot += (c.slotR - c.rot) * Math.min(1, dt * 8);
        }
      });
    };

    const draw = () => {
      carriage.setAttribute("transform", `translate(${S.x.toFixed(2)} 0)`);
      clawG.setAttribute(
        "transform",
        `translate(${S.x.toFixed(2)} 0) rotate(${S.sw.toFixed(2)} 0 ${RAIL_Y})`,
      );
      cable.setAttribute("y2", S.hub.toFixed(2));
      hubG.setAttribute("transform", `translate(0 ${S.hub.toFixed(2)})`);
      const th = lerp(-33, 1, S.pc).toFixed(2);
      prR.setAttribute("transform", `translate(10 8) rotate(${th})`);
      prL.setAttribute(
        "transform",
        `translate(-10 8) scale(-1 1) rotate(${th})`,
      );
      stick.setAttribute(
        "transform",
        `rotate(${(S.ctlS * 24).toFixed(2)} 190 366)`,
      );

      lookAt.x = S.x;
      lookAt.y = S.hub + 20;
      caps.forEach((c) => {
        c.el.setAttribute(
          "transform",
          `translate(${c.x.toFixed(2)} ${c.y.toFixed(2)}) rotate(${c.rot.toFixed(2)})`,
        );
        const dx = lookAt.x - c.x;
        const dy = lookAt.y - c.y;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 60) * 2.1;
        const ox = ((dx / d) * k).toFixed(2);
        const oy = ((dy / d) * k).toFixed(2);
        c.pu[0].setAttribute("transform", `translate(${ox} ${oy})`);
        c.pu[1].setAttribute("transform", `translate(${ox} ${oy})`);
      });
    };

    let raf = 0;
    let last = 0;
    const frame = (now) => {
      if (root.classList.contains("is-min") || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      step(dt, now);
      draw();
    };
    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    setStatus("READY", false);
    draw();

    const cleanups = [];
    const on = (t, ev, fn, o) => {
      t.addEventListener(ev, fn, o);
      cleanups.push(() => t.removeEventListener(ev, fn, o));
    };

    on(document, "visibilitychange", start);

    on(grabBtn, "click", grab);
    on(grabBtn, "pointerdown", () => grabArt.classList.add("down"));
    ["pointerup", "pointerleave", "pointercancel", "blur"].forEach((ev) =>
      on(grabBtn, ev, () => grabArt.classList.remove("down")),
    );

    on(soundBtn, "click", () => {
      soundOn = !soundOn;
      writeFlag("claw-sound", soundOn);
      syncSound();
      touch();
      if (soundOn) sfx.coin();
      live.textContent = soundOn ? "Sound on" : "Sound off";
    });

    on(windowG, "pointerdown", (e) => {
      if (S.state !== "idle") return;
      const r = svg.getBoundingClientRect();
      if (!r.width) return;
      S.tx = clamp(((e.clientX - r.left) / r.width) * VW, MIN_X, MAX_X);
      touch();
      sfx.tick();
    });

    S.hoverName = false;
    caps.forEach((c) => {
      on(c.el, "pointerenter", (e) => {
        if (e.pointerType !== "mouse" || S.state !== "idle") return;
        S.hoverName = true;
        setStatus(c.it.name.toUpperCase(), false);
      });
      on(c.el, "pointerleave", () => {
        S.hoverName = false;
      });
    });

    let jid = null;
    const jmove = (e) => {
      if (jid === null || e.pointerId !== jid) return;
      const r = stickHit.getBoundingClientRect();
      ctl = clamp(
        (e.clientX - (r.left + r.width / 2)) / (r.width * 0.5),
        -1,
        1,
      );
      touch();
    };
    on(stickHit, "pointerdown", (e) => {
      jid = e.pointerId;
      try {
        stickHit.setPointerCapture(e.pointerId);
      } catch (err) {}
      jmove(e);
      stickHit.focus();
    });
    on(stickHit, "pointermove", jmove);
    const jend = (e) => {
      if (jid !== null && e.pointerId === jid) {
        jid = null;
        ctl = 0;
      }
    };
    on(stickHit, "pointerup", jend);
    on(stickHit, "pointercancel", jend);
    on(stickHit, "lostpointercapture", () => {
      jid = null;
      ctl = 0;
    });
    on(stickHit, "keydown", (e) => {
      if (e.key === "ArrowLeft") keyL = true;
      else if (e.key === "ArrowRight") keyR = true;
      else if (e.key === "Enter" || e.key === " ") grab();
      else return;
      touch();
      e.preventDefault();
    });
    on(stickHit, "keyup", (e) => {
      if (e.key === "ArrowLeft") keyL = false;
      else if (e.key === "ArrowRight") keyR = false;
    });
    on(stickHit, "blur", () => {
      keyL = false;
      keyR = false;
    });

    let opening = false;
    on(root, "click", (e) => {
      const a = e.target.closest && e.target.closest("a.cl-ticket, a.cl-q");
      if (!a || !root.contains(a)) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
      const key = a.dataset.key;
      const v = voices[key];
      if (!v || a.dataset.ready === "1") {
        a.dataset.ready = "";
        return;
      }
      e.preventDefault();
      if (opening) return;
      opening = true;
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        opening = false;
        v.removeEventListener("ended", go);
        v.removeEventListener("error", go);
        const w = window.open(a.href, "_blank", "noopener,noreferrer");
        if (!w) {
          a.dataset.ready = "1";
          const t = a.querySelector(".cl-t-go");
          if (t) t.textContent = "Tap to open ↗";
          live.textContent = "Tap again to open the link.";
        }
      };
      v.addEventListener("ended", go);
      v.addEventListener("error", go);
      later(go, 2300);
      try {
        v.currentTime = 0;
      } catch (err) {}
      const p = v.play();
      if (p && p.catch) p.catch(go);
    });

    const setMin = (m) => {
      root.classList.toggle("is-min", m);
      writeFlag("claw-min", m);
      if (!m) {
        touch();
        start();
      }
    };
    on($(".cl-minbtn"), "click", () => setMin(true));
    on($(".cl-launch"), "click", () => setMin(false));

    start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      cleanups.forEach((f) => f());
      if (actx) {
        try {
          actx.close();
        } catch (e) {}
      }
    };
  }, [items]);

  if (!items.length) return null;

  return (
    <div ref={rootRef} className={`cl-root${startMin ? " is-min" : ""}`}>
      <button
        type="button"
        className="cl-launch"
        aria-label="Open the social claw machine"
        title="Play for my links"
      >
        <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
          <path d="M24 4V17" />
          <rect x="17" y="15" width="14" height="8" rx="3" />
          <path d="M19 23 C11 25 11 36 18 39 M29 23 C37 25 37 36 30 39" />
          <circle cx="24" cy="40" r="5" fill="currentColor" stroke="none" />
        </svg>
        <span className="cl-launch-t">Play</span>
      </button>

      <div className="cl-panel">
        <div className="cl-wrap">
          <svg
            className="cl-svg"
            viewBox={`0 0 ${VW} ${VH}`}
            role="img"
            aria-label="Claw machine with your social links as prizes"
            focusable="false"
          >
            <defs>
              <linearGradient id="clBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#4fe3c8" />
                <stop offset="1" stopColor="#1fa88f" />
              </linearGradient>
              <linearGradient id="clGlass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1b4e52" />
                <stop offset="1" stopColor="#08201f" />
              </linearGradient>
              <linearGradient id="clFloor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#e9a860" />
                <stop offset="1" stopColor="#b8702f" />
              </linearGradient>
              <linearGradient id="clShine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".28" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="clGlow" cx=".5" cy=".5" r=".5">
                <stop offset="0" stopColor="#ffd23f" stopOpacity=".9" />
                <stop offset="1" stopColor="#ffd23f" stopOpacity="0" />
              </radialGradient>
              <clipPath id="clWin">
                <rect x="26" y="68" width="248" height="228" rx="10" />
              </clipPath>
              <clipPath id="clTray">
                <rect x="34" y="397" width="112" height="33" rx="4" />
              </clipPath>
            </defs>

            <rect
              x="8"
              y="6"
              width="284"
              height="430"
              rx="28"
              fill="url(#clBody)"
              stroke={INK}
              strokeWidth="4"
            />
            <rect
              x="14"
              y="12"
              width="272"
              height="418"
              rx="23"
              fill="none"
              stroke="#fff"
              strokeOpacity=".28"
              strokeWidth="2"
            />

            <rect
              x="30"
              y="16"
              width="222"
              height="40"
              rx="12"
              fill={CREAM}
              stroke={INK}
              strokeWidth="3"
            />
            <text
              x="142"
              y="45"
              textAnchor="middle"
              fontSize="24"
              fontWeight="900"
              fill={CLAY}
              style={{ fontFamily: FONT, letterSpacing: ".04em" }}
              transform="translate(1.5 1.5)"
            >
              SOCIAL CLAW
            </text>
            <text
              x="142"
              y="45"
              textAnchor="middle"
              fontSize="24"
              fontWeight="900"
              fill={INK}
              style={{ fontFamily: FONT, letterSpacing: ".04em" }}
            >
              SOCIAL CLAW
            </text>
            {Array.from({ length: 13 }, (_, k) => (
              <g key={k}>
                <circle
                  className="cl-bulb"
                  cx={40 + k * 17.2}
                  cy="21.5"
                  r="2.5"
                  style={{ animationDelay: `${k * 0.09}s` }}
                />
                <circle
                  className="cl-bulb"
                  cx={40 + k * 17.2}
                  cy="50.5"
                  r="2.5"
                  style={{ animationDelay: `${(12 - k) * 0.09}s` }}
                />
              </g>
            ))}

            <g className="cl-minart">
              <circle
                cx="272"
                cy="36"
                r="11"
                fill={CREAM}
                stroke={INK}
                strokeWidth="2.6"
              />
              <path
                d="M267 36 H277"
                stroke={INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            <rect x="18" y="62" width="264" height="244" rx="16" fill={INK} />
            <g className="cl-window">
              <g clipPath="url(#clWin)">
                <rect
                  x="26"
                  y="68"
                  width="248"
                  height="228"
                  fill="url(#clGlass)"
                  className="cl-wallhit"
                />

                {[
                  [50, 110],
                  [92, 138],
                  [150, 100],
                  [210, 128],
                  [248, 98],
                  [120, 170],
                  [232, 176],
                  [70, 190],
                ].map(([x, y], k) => (
                  <circle
                    key={k}
                    className="cl-star"
                    cx={x}
                    cy={y}
                    r="1.6"
                    fill="#fff"
                    style={{ animationDelay: `${k * 0.37}s` }}
                  />
                ))}
                <path
                  d="M60 68 L96 68 L170 296 L110 296Z"
                  fill="#fff"
                  opacity=".035"
                />
                <path
                  d="M190 68 L214 68 L262 296 L226 296Z"
                  fill="#fff"
                  opacity=".03"
                />

                <rect
                  x="26"
                  y={RAIL_Y - 7}
                  width="248"
                  height="9"
                  fill="#0b2a2c"
                />
                <rect
                  x="26"
                  y={RAIL_Y - 7}
                  width="248"
                  height="3"
                  fill="#fff"
                  opacity=".18"
                />

                <g>
                  <rect
                    x="28"
                    y={FLOOR - 4}
                    width="48"
                    height="12"
                    fill="#030d0c"
                  />
                  <rect
                    className="cl-chuteglow"
                    x="28"
                    y={FLOOR - 4}
                    width="48"
                    height="12"
                    fill="url(#clGlow)"
                  />
                </g>

                {items.map((it, i) => (
                  <g key={it.key} className="cl-cap" data-key={it.key}>
                    <Capsule it={it} />
                  </g>
                ))}

                <rect
                  x="76"
                  y={FLOOR}
                  width="198"
                  height="12"
                  fill="url(#clFloor)"
                />
                <rect
                  x="76"
                  y={FLOOR}
                  width="198"
                  height="3"
                  fill="#fff"
                  opacity=".3"
                />
                <rect
                  x="26"
                  y={FLOOR + 6}
                  width="50"
                  height="6"
                  fill="#06100f"
                />
                <rect x="72" y={FLOOR - 2} width="6" height="14" fill={INK} />
                <rect x="26" y={FLOOR - 2} width="4" height="14" fill={INK} />
                <g className="cl-chute-label" fill={CREAM} opacity=".85">
                  <path d="M47 273 H57 V279 H61 L52 287 L43 279 H47Z" />
                </g>

                <g className="cl-carriage">
                  <rect
                    x="-16"
                    y={RAIL_Y - 11}
                    width="32"
                    height="17"
                    rx="5"
                    fill={CLAY}
                    stroke={INK}
                    strokeWidth="2.6"
                  />
                  <rect
                    x="-10"
                    y={RAIL_Y - 8}
                    width="20"
                    height="3"
                    rx="1.5"
                    fill="#fff"
                    opacity=".5"
                  />
                </g>
                <g className="cl-claw">
                  <line
                    className="cl-cable"
                    x1="0"
                    y1={RAIL_Y}
                    x2="0"
                    y2={HUB_REST}
                    stroke={INK}
                    strokeWidth="3"
                  />
                  <g className="cl-hub">
                    <g
                      className="cl-pr"
                      stroke={INK}
                      strokeWidth="3.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    >
                      <path
                        d="M0 0 C8 12 14 22 14 32 C14 40 8 44 0 44"
                        stroke="#e8e0d0"
                        strokeWidth="7"
                      />
                      <path
                        d="M0 0 C8 12 14 22 14 32 C14 40 8 44 0 44"
                        strokeWidth="1.6"
                        stroke={INK}
                      />
                    </g>
                    <g
                      className="cl-pl"
                      stroke={INK}
                      strokeWidth="3.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    >
                      <path
                        d="M0 0 C8 12 14 22 14 32 C14 40 8 44 0 44"
                        stroke="#e8e0d0"
                        strokeWidth="7"
                      />
                      <path
                        d="M0 0 C8 12 14 22 14 32 C14 40 8 44 0 44"
                        strokeWidth="1.6"
                        stroke={INK}
                      />
                    </g>
                    <rect
                      x="-14"
                      y="-9"
                      width="28"
                      height="19"
                      rx="6"
                      fill="#e8e0d0"
                      stroke={INK}
                      strokeWidth="3"
                    />
                    <rect
                      x="-8"
                      y="-5"
                      width="16"
                      height="4"
                      rx="2"
                      fill={TEAL}
                    />
                    <circle cx="-9" cy="6" r="1.6" fill={INK} />
                    <circle cx="9" cy="6" r="1.6" fill={INK} />
                  </g>
                </g>
              </g>
              <path
                d="M26 68 H150 L96 296 H26Z"
                fill="url(#clShine)"
                pointerEvents="none"
              />
              <rect
                x="26"
                y="68"
                width="248"
                height="228"
                rx="10"
                fill="none"
                stroke="#fff"
                strokeOpacity=".25"
                strokeWidth="2"
                pointerEvents="none"
              />
            </g>

            <rect
              x="20"
              y="312"
              width="260"
              height="76"
              rx="14"
              fill={DEEP}
              stroke={INK}
              strokeWidth="3"
            />
            <rect
              x="30"
              y="320"
              width="124"
              height="36"
              rx="7"
              fill="#07201c"
              stroke={INK}
              strokeWidth="2.6"
            />
            <text
              className="cl-led"
              x="92"
              y="345"
              textAnchor="middle"
              fontSize="16"
              fontWeight="800"
              fill="#5dffd8"
              style={{
                fontFamily: '"Courier New", ui-monospace, monospace',
                letterSpacing: ".06em",
              }}
            />

            <g className="cl-soundart">
              <circle
                cx="44"
                cy="372"
                r="11"
                fill={CREAM}
                stroke={INK}
                strokeWidth="2.6"
              />
              <path
                className="cl-spk"
                d="M38.5 369.5 H41.5 L45.5 366.5 V377.5 L41.5 374.5 H38.5Z"
                fill={INK}
              />
              <path
                className="cl-wave"
                d="M48 369 Q50.5 372 48 375"
                fill="none"
                stroke={INK}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                className="cl-mute"
                d="M47 369.5 L51.5 374.5 M51.5 369.5 L47 374.5"
                fill="none"
                stroke={INK}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            <text
              x="62"
              y="376"
              fontSize="7"
              fontWeight="700"
              fill={CREAM}
              opacity=".72"
              style={{ fontFamily: FONT, letterSpacing: ".05em" }}
            >
              TAP GLASS · DRAG STICK
            </text>

            <ellipse
              cx="190"
              cy="370"
              rx="21"
              ry="8"
              fill="#07201c"
              stroke={INK}
              strokeWidth="2.6"
            />
            <g className="cl-stick">
              <line
                x1="190"
                y1="366"
                x2="190"
                y2="340"
                stroke={INK}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <line
                x1="190"
                y1="366"
                x2="190"
                y2="340"
                stroke="#d8d0c0"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle
                cx="190"
                cy="338"
                r="10"
                fill={CLAY}
                stroke={INK}
                strokeWidth="2.8"
              />
              <ellipse
                cx="187"
                cy="334"
                rx="3.6"
                ry="2.4"
                fill="#fff"
                opacity=".6"
              />
            </g>

            <g className="cl-grabart">
              <circle cx="246" cy="357" r="23" fill={INK} />
              <circle
                className="cl-grabtop"
                cx="246"
                cy="353"
                r="19"
                fill="#ff4d5a"
                stroke={INK}
                strokeWidth="2.6"
              />
              <ellipse
                className="cl-grabhl"
                cx="240"
                cy="346"
                rx="7"
                ry="3.6"
                fill="#fff"
                opacity=".5"
              />
              <text
                className="cl-grablbl"
                x="246"
                y="357"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill="#fff"
                style={{ fontFamily: FONT, letterSpacing: ".04em" }}
              >
                GRAB
              </text>
            </g>

            <rect
              x="28"
              y="394"
              width="124"
              height="40"
              rx="9"
              fill="#07201c"
              stroke={INK}
              strokeWidth="3"
            />
            <g clipPath="url(#clTray)">
              <rect x="34" y="397" width="112" height="33" fill="#0d3a33" />
              <g className="cl-tray" />
            </g>
            <path
              d="M34 397 H146"
              stroke="#fff"
              strokeOpacity=".25"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x="176"
              y="402"
              width="98"
              height="26"
              rx="9"
              fill={CREAM}
              stroke={INK}
              strokeWidth="2.6"
            />
            <rect x="214" y="406" width="22" height="4" rx="2" fill={INK} />
            <text
              x="225"
              y="423"
              textAnchor="middle"
              fontSize="8.6"
              fontWeight="900"
              fill={INK}
              style={{ fontFamily: FONT, letterSpacing: ".09em" }}
            >
              FREE PLAY
            </text>

            <g className="cl-conf-host" pointerEvents="none" />
          </svg>

          <button
            type="button"
            className="cl-hit cl-minbtn"
            style={box(259, 23, 26, 26)}
            aria-label="Minimise the claw machine"
            title="Minimise"
          />
          <button
            type="button"
            className="cl-hit cl-soundbtn"
            style={box(31, 359, 26, 26)}
            aria-label="Sound effects"
            aria-pressed="false"
            title="Sound on / off"
          />
          <div
            className="cl-hit cl-stickhit"
            style={box(150, 322, 80, 64)}
            role="slider"
            tabIndex={0}
            aria-label="Claw joystick: arrow keys move, Enter grabs"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
          />
          <button
            type="button"
            className="cl-hit cl-grabbtn"
            style={box(221, 330, 50, 50)}
            aria-label="Grab"
            title="Grab!"
          />

          <a
            className="cl-ticket"
            href={socialprofils[items[0].key]}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="cl-t-k">YOU WON</span>
            <span className="cl-t-name" />
            <span className="cl-t-go">Open it ↗</span>
          </a>
        </div>

        <div
          className="cl-quick"
          role="group"
          aria-label="Skip the game: direct links"
        >
          <span className="cl-quick-t">skip the game</span>
          {items.map((it) => (
            <a
              key={it.key}
              className="cl-q"
              href={socialprofils[it.key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${it.name} (opens in a new tab)`}
              title={it.name}
              data-key={it.key}
              style={{ "--c": it.body }}
            >
              <svg viewBox="-16 -16 32 32" aria-hidden="true" focusable="false">
                <circle r="14" fill={CREAM} stroke={it.body} strokeWidth="3" />
                <g
                  stroke={INK}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  {it.glyph}
                </g>
              </svg>
            </a>
          ))}
        </div>
      </div>

      <p className="cl-live" role="status" aria-live="polite" />
    </div>
  );
};
