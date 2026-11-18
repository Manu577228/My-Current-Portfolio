// src/pages/about/novaCore.js
// Nova as a dotted line portrait on a 200 x 200 grid. Pure functions only:
// build the particles, step them, paint them. No DOM, no React.

export const SIZE = 200;
export const PIVOT = { tl: [46, 94], tr: [154, 94] };

const EYES = [
  [85, 103],
  [115, 103],
];
const MOUTH = [100, 138];

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const mx = (x) => SIZE - x;

// small seeded random so the stipple is identical on every load
const seeded = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const bez = (p0, p1, p2, p3) => (t) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

const arc = (cx, cy, rx, ry, a0, a1) => (t) => {
  const a = (a0 + (a1 - a0) * t) * Math.PI;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
};

export const buildFace = () => {
  const rand = seeded(7);
  const pts = [];

  // lay dots at even spacing along any curve
  const trace = (fn, part, { gap = 4.2, r = 1.15, a = 0.95 } = {}) => {
    const N = 120;
    const line = [];
    for (let i = 0; i <= N; i++) line.push(fn(i / N));
    let carry = 0;
    for (let i = 1; i < line.length; i++) {
      const [x0, y0] = line[i - 1];
      const [x1, y1] = line[i];
      const seg = Math.hypot(x1 - x0, y1 - y0);
      let pos = carry;
      while (pos <= seg) {
        const k = seg ? pos / seg : 0;
        pts.push({
          part,
          hx: x0 + (x1 - x0) * k,
          hy: y0 + (y1 - y0) * k,
          x: 0, y: 0, vx: 0, vy: 0,
          d: rand() * 0.6,
          r, a,
        });
        pos += gap;
      }
      carry = pos - seg;
    }
  };

  const both = (fn, part, o) => {
    trace(fn, part, o);
  };

  // ----- hair: layered arcs over the head, a side parting, strands -----
  trace(arc(100, 98, 50, 54, 0.97, 2.03), "hair", { r: 1.3 });
  trace(arc(100, 99, 45, 48, 1.04, 1.96), "hair", { a: 0.8 });
  trace(arc(100, 100, 40, 42, 1.12, 1.88), "hair", { a: 0.6 });
  // fringe sweeping from the parting down each temple
  both(bez([97, 58], [78, 58], [60, 74], [61, 104]), "hair", { r: 1.3 });
  both(bez([97, 58], [116, 60], [138, 76], [139, 104]), "hair", { r: 1.3 });
  // a few strands that follow the sweep
  both(bez([97, 58], [84, 64], [72, 80], [70, 100]), "hair", { a: 0.55 });
  both(bez([97, 58], [112, 66], [126, 82], [129, 100]), "hair", { a: 0.55 });
  // the parting itself
  trace((t) => [97 - t * 2, 50 + t * 8], "hair", { gap: 3.2, a: 0.8 });

  // ----- twin pigtails, tied high at each side -----
  const tail = (m, part) => {
    const X = (x) => (m ? mx(x) : x);
    const P = (x, y) => [X(x), y];
    trace(bez(P(46, 94), P(24, 98), P(16, 128), P(28, 156)), part, { r: 1.3 });
    trace(bez(P(46, 94), P(58, 112), P(50, 138), P(28, 156)), part, { r: 1.3 });
    trace(bez(P(46, 94), P(38, 110), P(32, 132), P(28, 156)), part, { a: 0.55 });
    trace(bez(P(46, 96), P(30, 106), P(26, 128), P(32, 146)), part, { a: 0.5 });
    // the tie
    trace(arc(X(46), 94, 6, 5, 0, 2), part, { gap: 3, r: 1.4 });
  };
  tail(false, "tl");
  tail(true, "tr");

  // ----- face: jaw, brows, nose -----
  trace(arc(100, 108, 36, 47, 0.04, 0.96), "face", { r: 1.3 });
  trace(bez([78, 94], [84, 88], [92, 88], [97, 92]), "face", { gap: 3.4 });
  trace(bez([123, 94], [116, 88], [108, 88], [103, 92]), "face", { gap: 3.4 });
  trace(bez([100, 106], [98, 114], [96, 119], [101, 121]), "face", { gap: 3.4, a: 0.8 });

  // soft stipple inside the face for depth
  for (let i = 0; i < 150; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand());
    const x = 100 + Math.cos(a) * 33 * rr;
    const y = 112 + Math.sin(a) * 41 * rr;
    if (y < 80) continue;
    if (EYES.some(([ex, ey]) => Math.hypot(x - ex, (y - ey) * 1.6) < 12)) continue;
    if (Math.hypot(x - MOUTH[0], (y - MOUTH[1]) * 1.4) < 17) continue;
    if (Math.hypot(x - 100, y - 114) < 6) continue;
    pts.push({
      part: "face", hx: x, hy: y, x: 0, y: 0, vx: 0, vy: 0,
      d: rand() * 0.6, r: 0.7, a: 0.35,
    });
  }

  // ----- neck and shoulders -----
  trace(bez([86, 150], [87, 160], [86, 168], [80, 174]), "body", { a: 0.8 });
  trace(bez([114, 150], [113, 160], [114, 168], [120, 174]), "body", { a: 0.8 });
  trace(bez([80, 174], [56, 178], [34, 186], [22, 204]), "body", { a: 0.8 });
  trace(bez([120, 174], [144, 178], [166, 186], [178, 204]), "body", { a: 0.8 });
  trace(bez([86, 176], [94, 184], [106, 184], [114, 176]), "body", { a: 0.5, gap: 3.6 });

  return pts;
};

// ----- motion: springs toward home, voice jitter, pointer repel -----
export const scatter = (pts, now) => {
  pts.forEach((p) => {
    const a = Math.random() * Math.PI * 2;
    const d = 110 + Math.random() * 120;
    p.x = 100 + Math.cos(a) * d;
    p.y = 100 + Math.sin(a) * d;
    p.vx = 0;
    p.vy = 0;
    p.d = Math.random() * 0.8;
  });
  return now;
};

export const step = (pts, s) => {
  // s: { t, el, lvl, mouse:{x,y} }  (mouse in 200 x 200 grid units)
  const bob = Math.sin(s.t / 1100) * 1.6 + Math.sin(s.t / 120) * s.lvl * 1.2;
  const sc = 1 + s.lvl * 0.012;
  const aL = Math.sin(s.t / 900) * (0.035 + s.lvl * 0.1);
  const aR = Math.sin(s.t / 900 + 1.7) * (0.035 + s.lvl * 0.1);

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    let hx = p.hx;
    let hy = p.hy;
    if (p.part === "tl" || p.part === "tr") {
      const [px, py] = PIVOT[p.part];
      const a = p.part === "tl" ? aL : aR;
      const dx = hx - px;
      const dy = hy - py;
      hx = px + dx * Math.cos(a) - dy * Math.sin(a);
      hy = py + dx * Math.sin(a) + dy * Math.cos(a);
    }
    hx = 100 + (hx - 100) * sc;
    hy = 100 + (hy - 100) * sc + (p.part === "body" ? bob * 0.4 : bob);

    const k = s.el > p.d ? 0.1 : 0.004;
    p.vx += (hx + (Math.random() - 0.5) * s.lvl * 1.4 - p.x) * k;
    p.vy += (hy + (Math.random() - 0.5) * s.lvl * 1.4 - p.y) * k;

    if (s.mouse) {
      const dx = p.x - s.mouse.x;
      const dy = p.y - s.mouse.y;
      const d = Math.hypot(dx, dy);
      if (d < 26 && d > 0.1) {
        const f = ((26 - d) / 26) * 0.9;
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      }
    }
    p.vx *= 0.8;
    p.vy *= 0.8;
    p.x += p.vx;
    p.y += p.vy;
  }
  return bob;
};

// ----- painting -----
export const paint = (ctx, pts, s, ink) => {
  ctx.fillStyle = ink;
  // on a small avatar the dots need to be fatter to stay visible
  const boost = s.boost || 1;
  const dot = (x, y, r) => {
    ctx.beginPath();
    ctx.arc(x, y, r * boost, 0, Math.PI * 2);
    ctx.fill();
  };

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    ctx.globalAlpha = p.a;
    dot(p.x, p.y, p.r);
  }

  const bob = s.bob || 0;
  ctx.globalAlpha = 1;

  // eyes: follow the pointer, blink now and then
  const lookX = s.mouse ? clamp((s.mouse.x - 100) / 100, -1, 1) * 2.2 : 0;
  const lookY = s.mouse ? clamp((s.mouse.y - 103) / 100, -1, 1) * 1.4 : 0;
  const blink = s.t % 4300 < 150 ? 0.12 : 1;
  EYES.forEach(([ex, ey]) => {
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      dot(ex + Math.cos(a) * 7.5, ey + bob + Math.sin(a) * 3.8 * blink, 1.15);
    }
    dot(ex + lookX, ey + bob + lookY * blink, 2.1 * blink + 0.4);
  });

  // mouth opens with the voice
  const open = clamp(s.lvl, 0, 1);
  const rx = 8.5 + open * 2;
  const ry = 1.1 + open * 5.2;
  for (let k = 0; k < 30; k++) {
    const a = (k / 30) * Math.PI * 2;
    dot(MOUTH[0] + Math.cos(a) * rx, MOUTH[1] + bob + Math.sin(a) * ry, 1.25);
  }
  ctx.globalAlpha = 1;
};