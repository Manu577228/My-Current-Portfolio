import React from "react";

/*
  The one and only Nova (plain SVG, no particles). Dancer.jsx and Novaface.jsx both draw
  her head from here, so the dancer on stage and the portrait are always the same woman:
  split-dyed hair (blue on the left, red on the right) in two messy space buns with diamond
  clips, red smoky eye on the left and blue on the right, a small red heart on the cheek,
  a cheeky smirk with glossy red lips, a beauty mark, stud earrings and a gold PUDDIN choker.

  This one file serves EVERY page (loader, About, Contact bar, full-screen Nova), so it exports:
  SKIN, mouth, NovaDefs, HeadBack, HeadFront, Choker, Bust, animateFace, poseHead.

  Everything is drawn in a 300 x 400 "head space": the face is centred on (150, 150)
  and the neck pivot is (150, 250). Callers place and rotate it with a transform.

  Every element takes an id prefix `p` so two copies can live on one page.
  `rf(key)` gives a ref callback; animateFace() moves the buns, mouth, eyelids and winks.
*/

export const SKIN = "#f6d6c8";
const MIRROR = "translate(300 0) scale(-1 1)";
const HEART = "M0,8 C-9,0 -9,-8 -3,-8 C-1,-8 0,-6 0,-5 C0,-6 1,-8 3,-8 C9,-8 9,0 0,8 Z";

// one eye. sd = -1 for the viewer's left eye, +1 for the right. "o" points to the outer corner.
const Eye = ({ p, sd, rf }) => {
  const ex = 150 + sd * 27;
  const o = sd;
  const inner = ex - o * 15;
  const outer = ex + o * 15;
  const id = `${p}-eye${sd < 0 ? "L" : "R"}`;
  return (
    <g>
      <clipPath id={id}>
        <ellipse cx={ex} cy="142" rx="15" ry="9.5" />
      </clipPath>
      <ellipse cx={ex + o * 2} cy="138" rx="25" ry="17" fill={`url(#${p}-smoke${sd < 0 ? "R" : "B"})`} />
      <ellipse cx={ex} cy="142" rx="15" ry="9.5" fill="#fffaf5" />
      <g clipPath={`url(#${id})`}>
        <circle cx={ex + o * 0.5} cy="142" r="8.2" fill="#b2461f" />
        <circle cx={ex + o * 0.5} cy="142" r="8.2" fill="none" stroke="#6e2410" strokeWidth="1.4" />
        <circle cx={ex + o * 0.5} cy="142" r="3.8" fill="#120c12" />
        <circle cx={ex + o * 3} cy="139" r="2.1" fill="#fff" />
        <circle cx={ex - o * 2} cy="145" r="1" fill="#fff" opacity="0.7" />
      </g>
      {/* eyelid: half closed for the sultry look, fully shut for a blink or a wink */}
      <g ref={rf(sd < 0 ? "lidL" : "lidR")}>
        <ellipse cx={ex} cy="141" rx="16.5" ry="10.5" fill={SKIN} />
      </g>
      {/* lash line, wing, extra lash flicks, lower lash, brow */}
      <path d={`M${inner},143 C${inner + o * 4},130 ${outer - o * 8},129 ${outer},141`} fill="none" stroke="#120c12" strokeWidth="3.8" strokeLinecap="round" />
      <path d={`M${outer},141 Q${outer + o * 8},139 ${outer + o * 16},129`} fill="none" stroke="#120c12" strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M${ex + o * 6},131 l${o * 4},-6 M${ex + o * 11},134 l${o * 6},-5 M${ex + o * 1},130 l${o * 2},-6`} fill="none" stroke="#120c12" strokeWidth="2" strokeLinecap="round" />
      <path d={`M${ex - o * 12},150 Q${ex},154 ${ex + o * 12},149`} fill="none" stroke="#3a1f2e" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
      <path d={`M${ex - o * 17},124 Q${ex - o * 1},108 ${ex + o * 22},114`} fill="none" stroke="#17100f" strokeWidth="3.4" strokeLinecap="round" />
      {/* glitter at the outer corner */}
      <circle cx={ex + o * 20} cy="146" r="1.2" fill="#fff" opacity="0.9" />
      <circle cx={ex + o * 24} cy="141" r="0.9" fill="#2bd9e8" opacity="0.95" />
      <circle cx={ex + o * 17} cy="150" r="0.9" fill="#ff7ab8" opacity="0.95" />
    </g>
  );
};

const BLUE = "#2f86d9", BLUE_L = "#8fd0ff", BLUE_D = "#1b4f9a";
const REDH = "#d0182e", RED_L = "#ff6a74", RED_D = "#8f0c1c";

// messy space bun, one loose lock and a diamond clip, drawn for the left side (mirrored for the right)
const Bun = ({ c, l, d, clip, tailRef, flip }) => (
  <g transform={flip ? MIRROR : undefined}>
    <g ref={tailRef}>
      <path d="M94,96 C72,118 64,150 72,186 C76,206 68,224 76,244 C86,226 94,206 92,186 C90,160 98,130 106,104 Z" fill={c} />
      <path d="M88,112 C76,140 76,170 82,200" fill="none" stroke={l} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <ellipse cx="96" cy="52" rx="35" ry="30" fill={c} />
      <ellipse cx="82" cy="46" rx="20" ry="16" fill={d} opacity="0.5" />
      <ellipse cx="110" cy="60" rx="20" ry="15" fill={d} opacity="0.45" />
      <path d="M64,54 C74,30 100,24 122,36" fill="none" stroke={l} strokeWidth="3" opacity="0.85" strokeLinecap="round" />
      <path d="M68,68 C84,48 108,46 128,60" fill="none" stroke={l} strokeWidth="2" opacity="0.6" strokeLinecap="round" />
      <path d="M78,36 C90,28 108,32 116,44" fill="none" stroke={d} strokeWidth="2.4" opacity="0.7" strokeLinecap="round" />
      <path d="M72,28 C66,22 60,26 62,34 M120,24 C128,20 134,26 130,32 M58,56 C50,56 48,64 54,68" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
      <g transform="translate(108 52) rotate(-18)">
        <polygon points="0,-13 8,0 0,13 -8,0" fill={clip} stroke="#fff" strokeWidth="1.2" />
        <polygon points="0,-7 4,0 0,7 -4,0" fill="#fff" opacity="0.55" />
      </g>
    </g>
  </g>
);

// smirk: the right corner sits higher than the left, lips are fuller
export const mouth = (o) => ({
  inner: `M126,189 Q150,195 176,184 Q150,${203 + o} 126,189 Z`,
  teeth: `M128,189 Q150,194.4 173,185.4 Q150,${199 + o * 0.6} 128,189 Z`,
  lower: `M124,189 Q150,${213 + o} 178,183.5 Q150,${203 + o} 124,189 Z`,
});

// gradients and the harlequin diamond patterns. `cell` is the diamond size in pixels.
export const NovaDefs = ({ p = "nv", cell = 30 }) => (
  <defs>
    <linearGradient id={`${p}-skin`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fbe6dc" />
      <stop offset="1" stopColor="#f1c9ba" />
    </linearGradient>
    <radialGradient id={`${p}-smoke`}>
      <stop offset="0" stopColor="#3a1f2e" stopOpacity="0.9" />
      <stop offset="0.55" stopColor="#7a3a5c" stopOpacity="0.5" />
      <stop offset="1" stopColor="#7a3a5c" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${p}-smokeR`}>
      <stop offset="0" stopColor="#8f0c1c" stopOpacity="0.95" />
      <stop offset="0.55" stopColor="#d0182e" stopOpacity="0.55" />
      <stop offset="1" stopColor="#d0182e" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${p}-smokeB`}>
      <stop offset="0" stopColor="#1b4f9a" stopOpacity="0.95" />
      <stop offset="0.55" stopColor="#2f86d9" stopOpacity="0.55" />
      <stop offset="1" stopColor="#2f86d9" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${p}-blush`}>
      <stop offset="0" stopColor="#f4607a" stopOpacity="0.7" />
      <stop offset="1" stopColor="#f4607a" stopOpacity="0" />
    </radialGradient>
    <pattern id={`${p}-dia-l`} width={cell} height={cell} viewBox="0 0 30 30" patternUnits="userSpaceOnUse">
      <rect width="30" height="30" fill="#17131c" />
      <polygon points="15,3 27,15 15,27 3,15" fill="#e3182d" />
    </pattern>
    <pattern id={`${p}-dia-r`} width={cell} height={cell} viewBox="0 0 30 30" patternUnits="userSpaceOnUse">
      <rect width="30" height="30" fill="#e3182d" />
      <polygon points="15,3 27,15 15,27 3,15" fill="#17131c" />
    </pattern>
  </defs>
);

// hair that sits behind the head: the two space buns (blue left, red right) and the back of the hair
export const HeadBack = ({ rf }) => (
  <>
    <Bun c={BLUE} l={BLUE_L} d={BLUE_D} clip="#cfe6ff" tailRef={rf("tailL")} />
    <Bun c={REDH} l={RED_L} d={RED_D} clip="#ff9aa4" tailRef={rf("tailR")} flip />
    <path d="M150,50 C100,48 74,92 79,158 L150,150 Z" fill={BLUE_D} />
    <path d="M150,50 C200,48 226,92 221,158 L150,150 Z" fill={RED_D} />
  </>
);

// ears, face, makeup, smirk and fringe
export const HeadFront = ({ p, rf }) => {
  const m0 = mouth(0);
  return (
    <>
      <ellipse cx="89" cy="152" rx="5.5" ry="10" fill="#f1cbbc" />
      <ellipse cx="211" cy="152" rx="5.5" ry="10" fill="#f1cbbc" />
      <circle cx="90" cy="164" r="2.4" fill="#e4ecf4" stroke="#c9d3de" strokeWidth="0.6" />
      <circle cx="210" cy="164" r="2.4" fill="#e4ecf4" stroke="#c9d3de" strokeWidth="0.6" />
      <circle cx="89" cy="172" r="1.8" fill="#ff2038" />
      <circle cx="211" cy="172" r="1.8" fill="#ff2038" />

      <path d="M88,140 C88,96 114,72 150,72 C186,72 212,96 212,140 C212,182 184,224 150,232 C116,224 88,182 88,140 Z" fill={`url(#${p}-skin)`} />
      <path d="M88,150 C92,196 120,226 150,232 C124,222 104,196 100,160 Z" fill="#e8b9a8" opacity="0.45" />
      <path d="M212,150 C208,196 180,226 150,232 C176,222 196,196 200,160 Z" fill="#e8b9a8" opacity="0.45" />

      <g ref={rf("feat")}>
        <ellipse cx="106" cy="174" rx="18" ry="10" fill={`url(#${p}-blush)`} />
        <ellipse cx="194" cy="174" rx="18" ry="10" fill={`url(#${p}-blush)`} />

        <Eye p={p} sd={-1} rf={rf} />
        <Eye p={p} sd={1} rf={rf} />

        {/* little heart under one eye, sparkle under the other */}
        <g transform="translate(118 166) scale(0.75)">
          <path d={HEART} fill="#e01428" />
        </g>
        <path d="M182,157 L183.4,161.6 L188,163 L183.4,164.4 L182,169 L180.6,164.4 L176,163 L180.6,161.6 Z" fill="#2bd9e8" opacity="0.95" />

        {/* nose */}
        <ellipse cx="150" cy="164" rx="1.8" ry="6" fill="#fff" opacity="0.3" />
        <path d="M146,175 Q150,178.5 154,175" fill="none" stroke="#d49a89" strokeWidth="1.7" strokeLinecap="round" />

        {/* beauty mark */}
        <circle cx="180" cy="195" r="1.7" fill="#17100f" />

        {/* smirk */}
        <path ref={rf("mInner")} d={m0.inner} fill="#3c0a16" />
        <path ref={rf("mTeeth")} d={m0.teeth} fill="#fffaf5" />
        <path ref={rf("mLower")} d={m0.lower} fill="#d4143c" />
        <ellipse ref={rf("mGloss")} cx="152" cy="197.5" rx="8" ry="1.2" fill="#ff7a95" opacity="0.95" />
        {/* upper lip with a cupid's bow */}
        <path d="M124,189 Q150,196 178,183.5 Q166,177.5 152,182.6 Q146,180.4 140,181.2 Q130,181 124,189 Z" fill="#c8102e" />
        <path d="M122,187 Q120,189 122,192 M179,182 Q183,183 182,187" fill="none" stroke="#d49a89" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* fringe, split at the centre parting: blue left, red right */}
      <path d="M150,64 C106,62 78,96 82,156 C96,120 124,108 150,90 Z" fill={BLUE} />
      <path d="M150,64 C194,62 222,96 218,156 C204,120 176,108 150,90 Z" fill={REDH} />
      <path d="M148,70 C112,72 92,100 90,140" fill="none" stroke={BLUE_L} strokeWidth="2" opacity="0.75" strokeLinecap="round" />
      <path d="M152,70 C188,72 208,100 210,140" fill="none" stroke={RED_L} strokeWidth="2" opacity="0.75" strokeLinecap="round" />
      <path d="M148,82 C122,88 104,108 98,132" fill="none" stroke={BLUE_D} strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />
      <path d="M152,82 C178,88 196,108 202,132" fill="none" stroke={RED_D} strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />
    </>
  );
};

// gold PUDDIN choker with a small chain
export const Choker = () => (
  <>
    <path d="M130,239 Q150,249 170,239 L170,248 Q150,258 130,248 Z" fill="#d9a93a" stroke="#8a6414" strokeWidth="0.8" />
    <text x="150" y="250.2" fontSize="6.4" fontWeight="800" textAnchor="middle" fill="#2a1a05" fontFamily="Impact, 'Arial Black', sans-serif" letterSpacing="0.4">PUDDIN</text>
    <path d="M134,252 Q150,268 166,252" fill="none" stroke="#c9d3de" strokeWidth="1.1" strokeDasharray="2 1.2" />
  </>
);

// cropped open jacket, one side (mirrored for the right)
const Jacket = ({ base, fold, flip }) => (
  <g transform={flip ? MIRROR : undefined}>
    <path
      d="M131,266 C108,270 78,276 62,298 C56,330 56,370 58,400 L106,400 C106,362 110,326 119,300 C123,288 128,276 131,266 Z"
      fill={base}
    />
    <path d="M70,300 C66,334 66,368 68,400" fill="none" stroke={fold} strokeWidth="2" opacity="0.8" />
    <path d="M86,288 C82,330 84,366 86,400" fill="none" stroke={fold} strokeWidth="1.6" opacity="0.6" />
    <path d="M131,268 L127,254 C118,258 108,264 102,272 Z" fill={base} stroke={fold} strokeWidth="1" />
    <path d="M131,266 C128,276 123,288 119,300 C110,326 106,362 106,400" fill="none" stroke="#c9d3de" strokeWidth="1.5" />
  </g>
);

// neck, chest, white "Daddy's Lil Monster" tee, open red and black diamond jacket and the gold
// choker (head space, from the neck down to y = 400). Used by the About face, the Contact bar
// and the full-screen Nova.
export const Bust = ({ p = "nv" }) => (
  <>
    <defs>
      <clipPath id={`${p}-bodice`}>
        <path d="M100,400 L112,304 L119,302 C122,294 140,298 150,322 C160,298 178,294 181,302 L188,304 L200,400 Z" />
      </clipPath>
    </defs>
    <path d="M133,205 L133,262 Q150,270 167,262 L167,205 Z" fill="#f3d0c1" />
    <ellipse cx="150" cy="232" rx="20" ry="9" fill="#d9a592" opacity="0.45" />
    <path d="M132,258 L132,266 C110,272 80,280 64,300 L60,400 L240,400 L236,300 C220,280 190,272 168,266 L168,258 Z" fill={`url(#${p}-skin)`} />
    <path d="M118,282 Q134,276 146,282 M154,282 Q166,276 182,282" fill="none" stroke="#e0b5a3" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
    <ellipse cx="96" cy="292" rx="14" ry="4" fill="#fff" opacity="0.22" transform="rotate(-14 96 292)" />
    <ellipse cx="204" cy="292" rx="14" ry="4" fill="#fff" opacity="0.22" transform="rotate(14 204 292)" />
    <g clipPath={`url(#${p}-bodice)`}>
      <rect x="90" y="290" width="120" height="110" fill="#fffaf5" />
      <g fontFamily={'"Brush Script MT","Segoe Script","Snell Roundhand",cursive'} fontStyle="italic" fontWeight="800" fill="#14111a" textAnchor="middle">
        <text x="150" y="346" fontSize="19">Daddy’s</text>
        <text x="150" y="370" fontSize="17">Lil Monster</text>
      </g>
      <path d="M100,400 L112,304 M200,400 L188,304" stroke="#000" strokeOpacity="0.15" strokeWidth="6" />
    </g>
    <Jacket base={`url(#${p}-dia-l)`} fold="#332c3d" />
    <Jacket base={`url(#${p}-dia-r)`} fold="#8f0c1c" flip />
    <Choker />
  </>
);

/*
  Moves the parts that are the same everywhere: the twin tails swing a beat behind the head,
  the face shifts a little as the head turns, the mouth opens with her voice, she keeps a
  sultry half-lid, blinks, and winks every few seconds.
  r = the refs object filled by rf(); st = { time, amp, b, hd, pulse, reduce }
*/
export function animateFace(r, st) {
  const { time, amp, b, hd, pulse, reduce } = st;
  const a = reduce ? 0 : Math.sin(Math.PI * b - 0.9) * 4 - hd * 9 + pulse * 1.5;
  r.tailL.setAttribute("transform", `rotate(${a.toFixed(2)} 86 72)`);
  r.tailR.setAttribute("transform", `rotate(${(-a).toFixed(2)} 86 72)`);
  r.feat.setAttribute("transform", `translate(${(hd * 16).toFixed(2)} 0)`);

  const open = Math.min(1, amp) * 13;
  const m = mouth(open);
  r.mInner.setAttribute("d", m.inner);
  r.mTeeth.setAttribute("d", m.teeth);
  r.mLower.setAttribute("d", m.lower);
  r.mGloss.setAttribute("cy", (197.5 + open / 2).toFixed(2));

  const bl = r.bl || (r.bl = { at: 1.6, start: -10 });
  if (!reduce && time > bl.at) {
    bl.start = time;
    bl.at = time + 2.4 + Math.random() * 2.6;
  }
  const d = time - bl.start;
  const c = d >= 0 && d < 0.16 ? Math.sin((Math.PI * d) / 0.16) : 0;

  const wk = r.wk || (r.wk = { at: 3.2, start: -10 });
  if (!reduce && time > wk.at) {
    wk.start = time;
    wk.at = time + 4.5 + Math.random() * 4;
  }
  const wd = time - wk.start;
  const w = wd >= 0 && wd < 0.6 ? Math.min(1, Math.sin((Math.PI * wd) / 0.6) * 1.8) : 0;

  const droop = 0.28; // sultry half-lid
  const sL = Math.max(droop, c);
  const sR = Math.max(droop, c, w);
  r.lidL.setAttribute("transform", `translate(0 131) scale(1 ${sL.toFixed(3)}) translate(0 -131)`);
  r.lidR.setAttribute("transform", `translate(0 131) scale(1 ${sR.toFixed(3)}) translate(0 -131)`);
}

/*
  Poses the whole figure for one frame: a gentle dance to the beat (k = how much: 0 still,
  1 full), head turn toward `look` (-1..1), a quick jolt for `bump` (0..1), and the face
  (mouth = amp, blink, wink, buns). r needs headBack, body, headFront and everything
  animateFace uses.
*/
export function poseHead(r, { time, amp = 0, k = 1, look = 0, lookGain = 1, bump = 0, calm = false }) {
  const { sin, abs, exp, floor, PI } = Math;
  const b = (time * 118) / 60;
  const kk = calm ? 0 : k;
  const hd = calm ? 0 : sin(PI * b * 0.5) * 0.12 * kk + look * 0.1 * lookGain;
  const sway = sin(PI * b) * 0.05 * kk;
  const pulse = exp(-(b - floor(b)) * 6) * kk;
  const bounce = abs(sin(PI * b)) * kk;
  const roll = (sin(PI * b) * 0.07 * kk + hd * 0.25) * 57.3 + bump * sin(time * 30) * 5;
  const shimmy = calm ? 0 : sin(b * PI * 4) * 1.2 * kk;
  const bx = sway * 40;
  r.body.setAttribute("transform", `translate(${bx.toFixed(2)} ${(bounce * 2 + bump * 3).toFixed(2)}) rotate(${shimmy.toFixed(2)} 150 330)`);
  const headT = `translate(${(bx + hd * 22).toFixed(2)} ${(bounce * 2.5 + pulse * 2 + bump * 6).toFixed(2)}) rotate(${roll.toFixed(2)} 150 250)`;
  r.headBack.setAttribute("transform", headT);
  r.headFront.setAttribute("transform", headT);
  animateFace(r, { time, amp, b, hd, pulse, reduce: calm });
}
