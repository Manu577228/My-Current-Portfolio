import React, { useEffect, useRef } from "react";
import "./Jaguar.css";

// The jaguar on the header pill.
//  1. he walks along the TOP EDGE of the whole bar, left end to right end (with a stop or two,
//     sometimes sitting above the About link)
//  2. then he comes back, hops DOWN INTO the bar and rests right next to the name text
//  3. after a rest he hops back out and patrols again, forever
//
// Pictures (both in public/images/):
//   jaguar.png       the resting picture (transparent PNG, facing right)
//   jaguar-walk.png  sprite sheet: 8 walk-cycle frames, the standing frame, a lying-down frame and a sleeping frame, side by side.
//                    While he walks the frames play (legs swing, paws lift); if this file is
//                    missing he falls back to the single picture bobbing along.
// Size:    --jag-h and --jag-w in Jaguar.css (keep w about 2.33 x h). Walk speed: SPEED here; the legs follow the distance he covers (STRIDE).
// Props:   barRef   ref of the .bx-bar element
//          getAbout function returning the About <li> (optional patrol stop)
//          src      picture url
//          facing   which way he looks in the picture: "right" (default) or "left"
//          respectReducedMotion  true = he only rests if the OS asks for less motion (default false)

const SPEED = 38; // px per second: a slow, calm patrol
const STRIDE = 15; // px he travels per full leg cycle: the legs are driven by distance, so paws never slide or flicker
const FRAME = { stand: 8, half: 9, sleep: 10 }; // frames in jaguar-walk.png (0-7 are the steps)
const EDGE = 22; // how close to the bar ends he walks
const FEET_ON_EDGE = 2; // paws sink into the top border by this much
const REST_GAP = 6; // px between the word "Manu" and his tail
const TWEEN = 0.7; // seconds for the hop in / out
const HOP_ARC = 10; // px he jumps up during the hop

const PUB = (typeof process !== "undefined" && process.env && process.env.PUBLIC_URL) || "";
const DEFAULT_SRC = `${PUB}/images/jaguar.png`;
const DEFAULT_WALK = `${PUB}/images/jaguar-walk.png`;

const rand = (a, b) => a + Math.random() * (b - a);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeIO = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

// the pill has round ends, so near the ends the top edge curves down
const edgeY = (x, W, H) => {
  const R = H / 2;
  const d = Math.min(x, W - x);
  if (d >= R) return 0;
  return R - Math.sqrt(Math.max(0, R * R - (R - d) * (R - d)));
};

const far = (m) => m.W - EDGE;
const frac = (f) => (m) => m.home + f * (far(m) - m.home);
const HOME = { x: (m) => m.home, home: true };

const patrol = () => {
  const route = [{ x: far, sit: rand(0.9, 1.8) }];
  if (Math.random() < 0.6) route.push({ x: frac(rand(0.6, 0.85)), sit: rand(1.5, 3) });
  route.push(
    Math.random() < 0.5
      ? { x: (m) => (m.about != null ? m.about : frac(0.5)(m)), sit: rand(2.5, 4) }
      : { x: frac(rand(0.2, 0.45)), sit: rand(1.5, 3) }
  );
  return route;
};

const Jaguar = ({ barRef, getAbout, src, walkSrc, facing = "right", respectReducedMotion = false }) => {
  const root = useRef(null);
  const imgRef = useRef(null);
  const sizeRef = useRef(null);
  const hopTimer = useRef(0);
  const url = src || DEFAULT_SRC;
  const walkUrl = walkSrc || DEFAULT_WALK;

  useEffect(() => {
    const el = root.current;
    const bar = barRef && barRef.current;
    const img = sizeRef.current; // wrapper: same size whichever picture is showing
    if (!el || !bar || !img) return undefined;

    // is the walk sheet there? if not, fall back to the single picture
    let ready = false; // he only appears once the sheet has loaded, so nothing flashes in
    const probe = new Image();
    probe.onload = () => {
      ready = true;
    };
    probe.onerror = () => {
      ready = true;
      el.classList.add("no-sheet");
      // eslint-disable-next-line no-console
      console.warn(`Jaguar: could not load ${walkUrl}. Put jaguar-walk.png in public/images/ for the leg animation.`);
    };
    probe.src = walkUrl;

    const calm =
      respectReducedMotion &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const S = { t: 0, x: EDGE, y: 0, dir: 1, v: 0, phase: "walk", leg: HOME, route: [], until: 0, t0: 0, rt0: 0, stage: "", ph: 0, fr: -1, init: false };

    const setFrame = (n) => {
      if (n === S.fr) return;
      S.fr = n;
      el.style.setProperty("--jf", n);
    };
    const pose = (walk) => {
      el.classList.toggle("is-walk", walk);
      el.classList.toggle("is-sit", !walk);
      if (!walk) setFrame(FRAME[S.stage || "stand"]);
    };
    const squash = () => {
      el.classList.remove("settle");
      void el.offsetWidth;
      el.classList.add("settle");
    };
    const nextLeg = () => {
      S.leg = S.route.length ? S.route.shift() : HOME;
      S.phase = "walk";
      pose(true);
    };
    // resting poses: "stand" (jaguar.png), "half" (lying down), "sleep" (curled low, z z z)
    const setStage = (name) => {
      if (S.stage === name) return;
      S.stage = name;
      el.classList.toggle("pose-half", name === "half");
      el.classList.toggle("pose-sleep", name === "sleep");
      if (!el.classList.contains("is-walk")) setFrame(FRAME[name]);
    };
    const startHop = (phase) => {
      S.phase = phase; // "down" or "up"
      S.t0 = S.t;
      S.v = 0;
      setStage("stand");
      pose(false);
    };
    const measure = () => {
      const b = bar.getBoundingClientRect();
      if (!b.width) return null;
      const w = img.offsetWidth || 56;
      const h = img.offsetHeight || 24;
      const ab = getAbout && getAbout();
      const ar = ab && ab.offsetParent ? ab.getBoundingClientRect() : null;

      // rest spot: the gap to the right of "Manu" (line 1), standing on top of "Bharadwaj" (line 2)
      const lines = bar.querySelectorAll(".hx-line");
      let textRight = 0;
      let feet = b.height / 2 + h / 2;
      if (lines.length >= 2) {
        const letters = lines[0].querySelectorAll(".hx-l");
        const lastL = letters[letters.length - 1];
        if (lastL) textRight = lastL.getBoundingClientRect().right - b.left;
        feet = lines[1].getBoundingClientRect().top - b.top + 4; // paws on the top of the letters
      } else {
        const name = bar.querySelector(".hx-name") || bar.querySelector(".bx-logo");
        const nr = name ? name.getBoundingClientRect() : null;
        if (nr && nr.width) textRight = nr.right - b.left;
      }
      return {
        W: b.width,
        H: b.height,
        home: (textRight || 120) + REST_GAP + w / 2, // centre x where he rests
        rest: feet, // feet y when he rests
        about: ar ? ar.left - b.left + ar.width / 2 : null,
      };
    };

    let raf = 0;
    let last = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;

      const m = measure();
      if (!m) return;

      if (!S.init) {
        S.init = true;
        if (calm) {
          S.x = m.home;
          S.y = m.rest;
          S.dir = -1;
          S.phase = "rest";
          S.until = Infinity;
          S.rt0 = 0;
          pose(false);
        } else {
          S.x = EDGE;
          S.dir = 1;
          S.route = [{ x: far }]; // first walk: whole bar, then home
          nextLeg();
        }
      }

      // frozen while the tab is hidden, the menu is open, or the bar is scrolled away
      const away =
        document.hidden || bar.classList.contains("is-open") || bar.classList.contains("is-hidden");
      const step = away ? 0 : dt;
      S.t += step;

      const topY = (x) => edgeY(x, m.W, m.H) + FEET_ON_EDGE;

      if (S.phase === "walk") {
        const tx = Math.max(EDGE, Math.min(m.W - EDGE, S.leg.x(m)));
        const dx = tx - S.x;
        // ease in from a stop, ease out when arriving, so he never starts or stops with a jerk
        const want = SPEED * Math.max(0.3, Math.min(1, Math.abs(dx) / 40));
        S.v += (want - S.v) * Math.min(1, step * 5);
        const x0 = S.x;
        const stp = S.v * step;
        if (Math.abs(dx) <= Math.max(stp, 0.25)) {
          S.x = tx;
          if (S.leg.home) startHop("down");
          else if (S.leg.sit) {
            S.v = 0;
            S.phase = "sit";
            S.until = S.t + S.leg.sit;
            pose(false);
            squash();
          } else nextLeg();
        } else {
          S.x += Math.sign(dx) * stp;
          S.dir = Math.sign(dx);
        }
        if (S.phase === "walk") {
          // legs follow the ground he covers: 8 frames per STRIDE px
          S.ph += Math.abs(S.x - x0) / STRIDE;
          setFrame(Math.floor(S.ph * 8) % 8);
        }
        S.y = topY(S.x) - (S.phase === "walk" ? 0.8 * Math.abs(Math.sin(S.ph * Math.PI * 2)) : 0);
      } else if (S.phase === "sit") {
        S.y = topY(S.x);
        if (S.t > S.until) nextLeg();
      } else if (S.phase === "down" || S.phase === "up") {
        const k = clamp01((S.t - S.t0) / TWEEN);
        const from = topY(m.home);
        const e = easeIO(k);
        const base = S.phase === "down" ? from + (m.rest - from) * e : m.rest + (from - m.rest) * e;
        S.x = m.home;
        S.y = base - Math.sin(Math.PI * k) * HOP_ARC;
        if (k >= 1) {
          if (S.phase === "down") {
            S.phase = "rest";
            S.dir = -1; // faces the name
            S.rt0 = S.t;
            S.until = S.t + rand(14, 20);
            squash();
          } else {
            S.dir = 1;
            S.route = patrol();
            squash();
            nextLeg();
          }
        }
      } else {
        // rest: right next to the name
        const k = Math.min(1, dt * 8);
        S.x += (m.home - S.x) * k;
        S.y += (m.rest - S.y) * k;
        // stand -> lie down -> sleep ... then wake: half up -> stand -> hop out
        const u = S.t - S.rt0;
        const left = S.until - S.t;
        if (u < 0.7 || left < 0.6) setStage("stand");
        else if (u < 1.2 || left < 1.3) setStage("half");
        else setStage("sleep");
        if (!calm && S.t > S.until) startHop("up");
      }

      el.style.transform = `translate3d(${S.x.toFixed(1)}px, ${S.y.toFixed(1)}px, 0)`;
      el.classList.toggle("is-flip", S.dir < 0 !== (facing === "left"));
      if (ready) el.classList.add("is-in");
    };
    raf = requestAnimationFrame(frame);

    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line
  }, []);

  useEffect(() => () => clearTimeout(hopTimer.current), []);

  const hop = () => {
    const el = root.current;
    if (!el) return;
    clearTimeout(hopTimer.current);
    el.classList.remove("hop");
    void el.offsetWidth;
    el.classList.add("hop");
    hopTimer.current = setTimeout(() => el.classList.remove("hop"), 650);
  };

  return (
    <div className="jg is-sit" ref={root} aria-hidden="true">
      <div className="jg-in" onClick={hop}>
        <span className="jg-z"><i>z</i><i>z</i><i>z</i></span>
        <div className="jg-flip" ref={sizeRef}>
          <div className="jg-walk" style={{ backgroundImage: `url(${walkUrl})` }} />
          <img
            ref={imgRef}
            className="jg-img jg-rest"
            src={url}
            alt=""
            draggable="false"
            onError={() =>
              // eslint-disable-next-line no-console
              console.warn(`Jaguar: could not load ${url}. Put the picture at public/images/jaguar.png`)
            }
          />
        </div>
      </div>
    </div>
  );
};

export { Jaguar };
export default Jaguar;
