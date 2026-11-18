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

import React, { useEffect, useRef, useState } from "react";
import {
  PiArrowClockwise,
  PiArrowUpRight,
  PiDatabase,
  PiFastForward,
  PiGearSix,
  PiHeartFill,
  PiMonitor,
  PiPlay,
} from "react-icons/pi";
import "./StackRush.css";

const GOAL = 16;
const LIVES = 3;
const FONT = '"Instrument Sans", "Hanken Grotesk", system-ui, sans-serif';

const BINS = [
  { name: "The screen", key: "1", Icon: PiMonitor },
  { name: "The engine", key: "2", Icon: PiGearSix },
  { name: "The storage", key: "3", Icon: PiDatabase },
];

const POOL = [
  ["React", 0],
  ["Angular", 0],
  ["Next.js", 0],
  ["Vue", 0],
  ["Tailwind", 0],
  ["Vite", 0],
  ["Redux", 0],
  ["Spring Boot", 1],
  ["Node.js", 1],
  ["Express", 1],
  ["Django", 1],
  ["Socket.IO", 1],
  ["JWT", 1],
  ["Flask", 1],
  ["MySQL", 2],
  ["SQLite", 2],
  ["PostgreSQL", 2],
  ["MongoDB", 2],
  ["Redis", 2],
  ["Sanity.io", 2],
];

const PAL = {
  "URL Shortener Service": { a: "#22d3ee", b: "#818cf8", bg: "#07131c" },
  "Inshorts Clone": { a: "#fb7185", b: "#fb923c", bg: "#1a0a0e" },
  "Google Docs Clone": { a: "#60a5fa", b: "#facc15", bg: "#08101f" },
  "Expense Splitter": { a: "#34d399", b: "#bef264", bg: "#06160f" },
  "Mr Authy": { a: "#a78bfa", b: "#22d3ee", bg: "#0e0a1f" },
  "Bharadwaj AI Chatbot": { a: "#22d3ee", b: "#e879f9", bg: "#0a0f1d" },
  "Cricket Info": { a: "#4ade80", b: "#f87171", bg: "#07150b" },
  "Student Details App": { a: "#fbbf24", b: "#38bdf8", bg: "#17110a" },
  "Recipe Management": { a: "#fb923c", b: "#a3e635", bg: "#1a0f08" },
  "Next.js CRUD Notes": { a: "#f4f4f5", b: "#71717a", bg: "#0a0a0b" },
  "MEAN Task Management": { a: "#f43f5e", b: "#34d399", bg: "#14090c" },
  "E-Shop": { a: "#fb923c", b: "#f472b6", bg: "#170b10" },
  def: { a: "#2bc4a8", b: "#4fe3c8", bg: "#08141a" },
};

const pad = (x) => String(x + 1).padStart(2, "0");
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

let AC = null;
const sfx = (f, d = 0.1, v = 0.07, type = "triangle", to = 0, delay = 0) => {
  try {
    if (localStorage.getItem("pf-muted") === "1") return;
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      AC = new C();
    }
    if (AC.state === "suspended") AC.resume();
    const t = AC.currentTime + delay;
    const o = AC.createOscillator();
    const g = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(AC.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  } catch {}
};

export default function StackRush({ project, index = 0, total = 0, onNext }) {
  const pal = PAL[project.title] || PAL.def;
  const cv = useRef(null);
  const api = useRef({});
  const [hud, setHud] = useState({
    status: "idle",
    prog: 0,
    lives: LIVES,
    combo: 0,
    best: 0,
    streak: 0,
  });

  useEffect(() => {
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    const calm =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const g = {
      W: 640,
      H: 360,
      dpr: 1,
      floor: 300,
      chips: [],
      parts: [],
      t: 0,
      spawnIn: 0.6,
      status: "idle",
      prog: 0,
      shown: 0,
      lives: LIVES,
      combo: 0,
      maxCombo: 0,
      best: 0,
      shake: 0,
      flash: [0, 0, 0],
      img: null,
      off: null,
      visible: true,
      pal: PAL.def,
      own: [],
      title: "",
    };

    const binX = (k) => (g.W * (k + 0.5)) / 3;
    const fs = () => (g.W < 420 ? 13 : 15);
    const sync = () =>
      setHud({
        status: g.status,
        prog: g.prog,
        lives: g.lives,
        combo: g.combo,
        best: g.best,
        streak: g.maxCombo,
      });

    const burst = (x, y, c, n = 14, sp = 160) => {
      const m = calm ? Math.ceil(n / 3) : n;
      for (let i = 0; i < m; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = sp * (0.3 + Math.random());
        g.parts.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 40,
          life: 0,
          max: 0.5 + Math.random() * 0.5,
          c,
          r: 1.5 + Math.random() * 2.5,
        });
      }
    };
    const float = (x, y, txt, c) =>
      g.parts.push({ x, y, vx: 0, vy: -38, life: 0, max: 0.9, c, txt });

    const end = (won) => {
      g.status = won ? "won" : "lost";
      g.chips = g.chips.filter((c) => c.s === "fly");
      if (g.maxCombo > g.best) {
        g.best = g.maxCombo;
        try {
          localStorage.setItem(`gm-best:${g.title}`, String(g.best));
        } catch {}
      }
      if (won) {
        for (let i = 0; i < 6; i++) {
          burst(
            g.W * (0.15 + Math.random() * 0.7),
            g.H * (0.2 + Math.random() * 0.4),
            i % 2 ? g.pal.a : g.pal.b,
            26,
            260,
          );
        }
        sfx(523, 0.18, 0.08, "triangle", 0, 0);
        sfx(659, 0.18, 0.08, "triangle", 0, 0.12);
        sfx(784, 0.18, 0.08, "triangle", 0, 0.24);
        sfx(1047, 0.4, 0.08, "triangle", 0, 0.36);
      } else {
        g.shake = 1;
        sfx(220, 0.5, 0.1, "sawtooth", 60);
      }
    };

    const route = (k) => {
      if (g.status !== "play") return;
      let a = null;
      g.chips.forEach((c) => {
        if (c.s === "fall" && (!a || c.y > a.y)) a = c;
      });
      if (!a) return;
      const ok = a.layer === k;
      Object.assign(a, { s: "fly", t: 0, fx: a.x, fy: a.y, k, ok });
      if (ok) {
        g.prog += a.own ? 2 : 1;
        g.combo += 1;
        g.maxCombo = Math.max(g.maxCombo, g.combo);
        if (g.combo % 5 === 0) {
          g.prog += 1;
          float(binX(k), g.floor - 44, "streak +1", g.pal.b);
        }
        sfx(
          520 + Math.min(g.combo, 12) * 40,
          0.12,
          0.07,
          "triangle",
          900 + g.combo * 30,
        );
      } else {
        g.lives -= 1;
        g.combo = 0;
        g.shake = 0.7;
        sfx(160, 0.25, 0.1, "sawtooth", 90);
      }
      if (g.prog >= GOAL) {
        g.prog = GOAL;
        end(true);
      } else if (g.lives <= 0) end(false);
      sync();
    };

    const start = () => {
      Object.assign(g, {
        chips: [],
        parts: [],
        spawnIn: 0.5,
        status: "play",
        prog: 0,
        lives: LIVES,
        combo: 0,
        maxCombo: 0,
        shown: 0,
      });
      sfx(440, 0.14, 0.06, "triangle", 880);
      sync();
    };

    const reset = (p, pl) => {
      g.pal = pl;
      g.title = p.title;
      g.own = p.layers.flatMap((grp, k) => grp.map((t) => [t, k]));
      try {
        g.best = Number(localStorage.getItem(`gm-best:${p.title}`)) || 0;
      } catch {
        g.best = 0;
      }
      Object.assign(g, {
        chips: [],
        parts: [],
        status: "idle",
        prog: 0,
        lives: LIVES,
        combo: 0,
        maxCombo: 0,
        shown: 0,
        img: null,
      });
      if (p.img) {
        const im = new Image();
        im.onload = () => {
          if (g.title === p.title) g.img = im;
        };
        im.src = p.img;
      }
      sync();
    };
    api.current = { route, start, reset };

    const spawn = () => {
      const useOwn = g.own.length > 0 && Math.random() < 0.55;
      const [name, layer] = useOwn ? pick(g.own) : pick(POOL);
      ctx.font = `700 ${fs()}px ${FONT}`;
      g.chips.push({
        name,
        layer,
        own: useOwn,
        x: g.W / 2,
        y: -26,
        s: "fall",
        w: ctx.measureText(name).width + 36,
      });
    };

    const fit = () => {
      const r = canvas.getBoundingClientRect();
      g.dpr = Math.min(2, window.devicePixelRatio || 1);
      g.W = Math.max(240, r.width);
      g.H = Math.max(240, r.height);
      canvas.width = Math.round(g.W * g.dpr);
      canvas.height = Math.round(g.H * g.dpr);
      g.floor = g.H - Math.max(34, g.H * 0.11);
    };
    fit();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(fit);
      ro.observe(canvas);
    }
    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([e]) => {
        g.visible = e.isIntersecting;
      });
      io.observe(canvas);
    }

    const update = (dt) => {
      g.t += dt;
      const target =
        g.status === "won"
          ? 1
          : g.status === "idle"
            ? 0.08
            : Math.min(1, g.prog / GOAL);
      g.shown += (target - g.shown) * (1 - Math.exp(-dt * 3.2));
      g.shake = Math.max(0, g.shake - dt * 2.4);
      for (let k = 0; k < 3; k++) g.flash[k] = Math.max(0, g.flash[k] - dt * 3);

      if (g.status === "play") {
        const ramp = Math.min(1, g.prog / GOAL);
        const sp = (64 + 105 * ramp) * (g.H / 400);
        g.spawnIn -= dt;
        if (g.spawnIn <= 0) {
          if (!g.chips.some((c) => c.s === "fall" && c.y < 56 * (g.H / 400))) {
            spawn();
            g.spawnIn = 1.35 - 0.7 * ramp + Math.random() * 0.25;
          } else g.spawnIn = 0.1;
        }
        let missed = false;
        g.chips = g.chips.filter((c) => {
          if (c.s !== "fall") return true;
          c.y += sp * dt;
          if (c.y > g.floor - 4) {
            missed = true;
            burst(c.x, g.floor, "#ff5468", 12, 140);
            return false;
          }
          return true;
        });
        if (missed) {
          g.lives -= 1;
          g.combo = 0;
          g.shake = 0.7;
          sfx(140, 0.3, 0.1, "sawtooth", 70);
          if (g.lives <= 0) end(false);
          sync();
        }
      }

      g.chips = g.chips.filter((c) => {
        if (c.s !== "fly") return true;
        c.t += dt / 0.2;
        if (c.t >= 1) {
          const tx = binX(c.k);
          burst(
            tx,
            g.floor,
            c.ok ? g.pal.a : "#ff5468",
            c.ok ? 18 : 10,
            c.ok ? 200 : 120,
          );
          if (c.ok) float(tx, g.floor - 26, c.own ? "+2" : "+1", g.pal.b);
          g.flash[c.k] = 1;
          return false;
        }
        return true;
      });

      g.parts = g.parts.filter((p) => {
        p.life += dt;
        if (p.life >= p.max) return false;
        if (!p.txt && !p.mote) {
          p.vy += 260 * dt;
          p.vx *= 0.98;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        return true;
      });
      if (!calm && g.parts.length < 90 && Math.random() < dt * 14) {
        g.parts.push({
          x: Math.random() * g.W,
          y: g.H + 6,
          vx: 0,
          vy: -(20 + Math.random() * 30),
          life: 0,
          max: 3 + Math.random() * 2,
          c: Math.random() < 0.5 ? g.pal.a : g.pal.b,
          r: 1 + Math.random() * 1.5,
          mote: true,
        });
      }
    };

    const rr = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const shot = () => {
      const im = g.img;
      if (!im || !im.naturalWidth) return;
      const px = Math.max(1, Math.round(46 * Math.pow(1 - g.shown, 2.4)) + 1);
      const sw = Math.max(4, Math.ceil(g.W / px));
      const sh = Math.max(4, Math.ceil(g.H / px));
      const off = g.off || (g.off = document.createElement("canvas"));
      if (off.width !== sw || off.height !== sh) {
        off.width = sw;
        off.height = sh;
      }
      const o = off.getContext("2d");
      const s = Math.max(sw / im.naturalWidth, sh / im.naturalHeight);
      const dw = im.naturalWidth * s;
      const dh = im.naturalHeight * s;
      o.drawImage(im, (sw - dw) / 2, (sh - dh) / 2, dw, dh);
      ctx.imageSmoothingEnabled = px === 1;
      ctx.drawImage(off, 0, 0, sw, sh, 0, 0, sw * px, sh * px);
      ctx.imageSmoothingEnabled = true;
    };

    const draw = () => {
      const { W, H, pal: P } = g;
      ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      if (g.shake > 0 && !calm)
        ctx.translate(
          (Math.random() - 0.5) * g.shake * 10,
          (Math.random() - 0.5) * g.shake * 10,
        );

      ctx.fillStyle = P.bg;
      ctx.fillRect(-12, -12, W + 24, H + 24);
      shot();

      const dim = g.status === "won" ? 0.28 : 0.66 - 0.3 * g.shown;
      const dg = ctx.createLinearGradient(0, 0, 0, H);
      dg.addColorStop(0, rgba(P.bg, dim));
      dg.addColorStop(1, rgba(P.bg, Math.min(0.95, dim + 0.3)));
      ctx.fillStyle = dg;
      ctx.fillRect(-12, -12, W + 24, H + 24);

      const wg = ctx.createRadialGradient(
        W / 2,
        g.floor,
        10,
        W / 2,
        g.floor,
        W * 0.7,
      );
      wg.addColorStop(0, rgba(P.a, 0.22));
      wg.addColorStop(1, rgba(P.a, 0));
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, W, H);

      const tw = Math.min(W * 0.3, 150);
      ctx.strokeStyle = rgba(P.b, 0.24);
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 7]);
      ctx.lineDashOffset = -g.t * 30;
      ctx.beginPath();
      ctx.moveTo(W / 2 - tw / 2, 0);
      ctx.lineTo(W / 2 - tw / 2, g.floor);
      ctx.moveTo(W / 2 + tw / 2, 0);
      ctx.lineTo(W / 2 + tw / 2, g.floor);
      ctx.stroke();
      ctx.setLineDash([]);

      const fg = ctx.createLinearGradient(0, 0, W, 0);
      fg.addColorStop(0, P.a);
      fg.addColorStop(1, P.b);
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.shadowColor = P.a;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(0, g.floor);
      ctx.lineTo(W, g.floor);
      ctx.stroke();
      ctx.shadowBlur = 0;
      const pw = Math.min(W / 3 - 22, 150);
      for (let k = 0; k < 3; k++) {
        const x = binX(k);
        const f = g.flash[k];
        if (f > 0.01) {
          const bg2 = ctx.createLinearGradient(0, g.floor, 0, g.floor - 120);
          bg2.addColorStop(0, rgba(P.b, 0.42 * f));
          bg2.addColorStop(1, rgba(P.b, 0));
          ctx.fillStyle = bg2;
          ctx.fillRect(x - pw / 2, g.floor - 120, pw, 120);
        }
        rr(x - pw / 2, g.floor + 9, pw, 6, 3);
        ctx.fillStyle = rgba(P.a, 0.25 + 0.75 * f);
        ctx.fill();

        ctx.fillStyle = rgba("#ffffff", 0.55 + 0.45 * f);
        ctx.font = `700 ${W < 420 ? 10 : 11}px ${FONT}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          BINS[k].name.replace("The ", "").toUpperCase(),
          x,
          g.floor + 25,
        );
      }

      let act = null;
      g.chips.forEach((c) => {
        if (c.s === "fall" && (!act || c.y > act.y)) act = c;
      });
      g.chips.forEach((c) => {
        let x = c.x;
        let y = c.y;
        let sc = 1;
        if (c.s === "fly") {
          const e = 1 - Math.pow(1 - c.t, 3);
          x = c.fx + (binX(c.k) - c.fx) * e;
          y = c.fy + (g.floor - 14 - c.fy) * e;
          sc = 1 - 0.45 * e;
        }
        const h = g.W < 420 ? 30 : 34;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sc, sc);
        ctx.shadowColor = c.own ? P.a : "rgba(0,0,0,0.5)";
        ctx.shadowBlur = c.own ? 20 : 10;
        rr(-c.w / 2, -h / 2, c.w, h, h / 2);
        ctx.fillStyle = "rgba(14, 12, 22, 0.9)";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = c === act ? 2 : 1.2;
        ctx.strokeStyle =
          c.s === "fly" && !c.ok
            ? "#ff5468"
            : c === act
              ? "#ffffff"
              : c.own
                ? P.a
                : "rgba(255,255,255,0.3)";
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${fs()}px ${FONT}`;
        ctx.fillText(c.name, c.own ? 4 : 0, 1);
        if (c.own) {
          ctx.fillStyle = P.a;
          ctx.beginPath();
          ctx.arc(-c.w / 2 + 13, 0, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      g.parts.forEach((p) => {
        const a = 1 - p.life / p.max;
        ctx.globalAlpha = p.mote ? a * 0.5 : a;
        ctx.fillStyle = p.c;
        if (p.txt) {
          ctx.font = `700 15px ${FONT}`;
          ctx.textAlign = "center";
          ctx.fillText(p.txt, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    let raf = 0;
    let last = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!g.visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      update(dt);
      draw();
    };
    raf = requestAnimationFrame(loop);

    const KEYS = { 1: 0, 2: 1, 3: 2, a: 0, s: 1, d: 2 };
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const k = KEYS[String(e.key).toLowerCase()];
      if (k === undefined || g.status !== "play" || !g.visible) return;
      const t = e.target;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      )
        return;
      route(k);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
    };
  }, []);

  useEffect(() => {
    api.current.reset(project, pal);
  }, [project.id]);

  const pct = Math.round((hud.prog / GOAL) * 100);

  const touch = useRef(null);
  const stageDown = (e) => {
    if (hud.status !== "play") return;
    if (e.target.closest("button, a")) return;
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const stageUp = (e) => {
    const s = touch.current;
    touch.current = null;
    if (!s || hud.status !== "play") return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    const r = e.currentTarget.getBoundingClientRect();
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 36) {
      if (Math.abs(dx) > Math.abs(dy)) api.current.route(dx < 0 ? 0 : 2);
      else if (dy > 0) api.current.route(1);
    } else {
      const f = (e.clientX - r.left) / r.width;
      api.current.route(f < 1 / 3 ? 0 : f < 2 / 3 ? 1 : 2);
    }
  };

  return (
    <section
      className="gm"
      style={{ "--a": pal.a, "--b": pal.b, "--night": pal.bg }}
      aria-label="Stack Rush, a small game"
    >
      <header className="gm-head">
        <h2>Ship it yourself.</h2>
        <p>
          Sort each tech chip into the layer it belongs to. Every correct sort
          rebuilds the real {project.title} screen, block by block.
        </p>
      </header>

      <div
        className={`gm-stage${hud.status === "play" ? " is-play" : ""}`}
        onPointerDown={stageDown}
        onPointerUp={stageUp}
        onPointerCancel={() => {
          touch.current = null;
        }}
      >
        <canvas ref={cv} aria-hidden="true" />

        <div
          className="gm-bar"
          style={{ "--p": hud.prog / GOAL }}
          aria-hidden="true"
        >
          <i />
        </div>

        <div className="gm-hud">
          <span className="gm-lvl">
            <b>{project.title}</b>
            <small>
              Build {pad(index)}
              {total ? ` of ${String(total).padStart(2, "0")}` : ""}
              {hud.best ? `, best streak ${hud.best}` : ""}
            </small>
          </span>
          <span className="gm-lives" aria-label={`${hud.lives} lives left`}>
            {Array.from({ length: LIVES }, (_, i) => (
              <PiHeartFill
                key={i}
                className={i >= hud.lives ? "is-lost" : ""}
                aria-hidden="true"
              />
            ))}
          </span>
        </div>

        {hud.status === "play" && hud.combo >= 2 && (
          <span className="gm-combo" key={hud.combo} aria-live="polite">
            x{hud.combo}
          </span>
        )}
        {hud.status === "play" && (
          <span className="gm-pct" aria-hidden="true">
            {pct}%
          </span>
        )}

        {hud.status === "idle" && (
          <div className="gm-ov">
            <h3>Assemble {project.title}</h3>
            <p>
              Chips with a glowing dot belong to this project and score double.
            </p>
            <button
              type="button"
              className="gm-btn solid"
              onClick={() => api.current.start()}
            >
              <PiPlay aria-hidden="true" />
              Start building
            </button>
          </div>
        )}

        {hud.status === "won" && (
          <div className="gm-ov">
            <h3>Shipped.</h3>
            <p>
              {project.title} is live. Best streak this run: {hud.streak}.
            </p>
            <div className="gm-ovbtns">
              {total > 1 && onNext && (
                <button type="button" className="gm-btn solid" onClick={onNext}>
                  <PiFastForward aria-hidden="true" />
                  Next build
                </button>
              )}
              {project.link && (
                <a
                  className="gm-btn"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open project
                  <PiArrowUpRight aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="gm-btn"
                onClick={() => api.current.start()}
              >
                <PiArrowClockwise aria-hidden="true" />
                Play again
              </button>
            </div>
          </div>
        )}

        {hud.status === "lost" && (
          <div className="gm-ov">
            <h3>Build failed.</h3>
            <p>
              Three chips went to the wrong layer or hit the floor. Sort faster
              this time.
            </p>
            <button
              type="button"
              className="gm-btn solid"
              onClick={() => api.current.start()}
            >
              <PiArrowClockwise aria-hidden="true" />
              Try again
            </button>
          </div>
        )}
      </div>

      <div
        className="gm-bins"
        role="group"
        aria-label="Send the lowest chip to a layer"
      >
        {BINS.map(({ name, key, Icon }, k) => (
          <button
            key={name}
            type="button"
            className="gm-bin"
            disabled={hud.status !== "play"}
            onPointerDown={(e) => {
              e.preventDefault();
              api.current.route(k);
            }}
            onClick={(e) => {
              if (e.detail === 0) api.current.route(k);
            }}
          >
            <Icon aria-hidden="true" />
            <span>{name}</span>
            <kbd aria-hidden="true">{key}</kbd>
          </button>
        ))}
      </div>
      <p className="gm-hint">
        <span className="gm-hint-touch">
          Tap the left, middle or right of the game (or the buttons) to sort the
          chip. Swiping works too.
        </span>
        <span className="gm-hint-keys">
          Tap a layer, or press 1, 2, 3 (or A, S, D). The arrow keys still turn
          the deck.
        </span>
      </p>
    </section>
  );
}
