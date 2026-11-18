import React from "react";

/*
  The one and only Nova (plain SVG, no particles). Dancer.jsx and Novaface.jsx both draw
  her head from here, so the dancer on stage and the portrait are always the same woman:
  red and black twin tails split at a centre parting, smoky winged eyes, red-brown irises,
  a glossy red grin, a beauty mark, stud earrings and a black choker with a red heart.

  Everything is drawn in a 300 x 400 "head space": the face is centred on (150, 150)
  and the neck pivot is (150, 250). Callers place and rotate it with a transform.

  Every element takes an id prefix `p` so two copies can live on one page.
  `rf(key)` gives a ref callback; animateFace() moves the tails, mouth and eyelids.
*/

export const SKIN = "#f6d6c8";
const MIRROR = "translate(300 0) scale(-1 1)";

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
      <ellipse cx={ex + o * 2} cy="138" rx="23" ry="15" fill={`url(#${p}-smoke)`} />
      <ellipse cx={ex} cy="142" rx="15" ry="9.5" fill="#fffaf5" />
      <g clipPath={`url(#${id})`}>
        <circle cx={ex + o * 0.5} cy="142" r="8.2" fill="#b2461f" />
        <circle cx={ex + o * 0.5} cy="142" r="8.2" fill="none" stroke="#6e2410" strokeWidth="1.4" />
        <circle cx={ex + o * 0.5} cy="142" r="3.8" fill="#120c12" />
        <circle cx={ex + o * 3} cy="139" r="2.1" fill="#fff" />
        <circle cx={ex - o * 2} cy="145" r="1" fill="#fff" opacity="0.7" />
      </g>
      {/* eyelid, scaled shut for a blink */}
      <g ref={rf(sd < 0 ? "lidL" : "lidR")}>
        <ellipse cx={ex} cy="141" rx="16.5" ry="10.5" fill={SKIN} />
      </g>
      {/* lash line, wing, lower lash, brow */}
      <path d={`M${inner},143 C${inner + o * 4},130 ${outer - o * 8},129 ${outer},141`} fill="none" stroke="#120c12" strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M${outer},141 Q${outer + o * 8},139 ${outer + o * 15},131`} fill="none" stroke="#120c12" strokeWidth="2.6" strokeLinecap="round" />
      <path d={`M${ex - o * 12},150 Q${ex},154 ${ex + o * 12},149`} fill="none" stroke="#3a1f2e" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
      <path d={`M${ex - o * 17},123 Q${ex - o * 1},110 ${ex + o * 21},117`} fill="none" stroke="#17100f" strokeWidth="3.4" strokeLinecap="round" />
    </g>
  );
};

// one twin tail, drawn for the left side (mirrored for the right)
const Tail = ({ base, shade, strand, tailRef, flip }) => (
  <g transform={flip ? MIRROR : undefined}>
    <g ref={tailRef}>
      <path
        d="M88,66 C58,44 12,78 18,140 C22,184 12,226 34,276 C44,296 62,270 62,236 C62,200 72,170 78,146 C86,120 98,96 88,66 Z"
        fill={base}
      />
      <path d="M88,66 C58,44 12,78 18,140 C22,184 12,226 34,276 C40,250 38,200 44,160 C50,120 70,90 88,66 Z" fill={shade} opacity="0.55" />
      <path d="M72,76 C40,92 30,132 36,178 C40,208 36,236 44,264" fill="none" stroke={strand} strokeWidth="2.2" opacity="0.7" strokeLinecap="round" />
      <path d="M80,92 C60,110 54,150 56,196" fill="none" stroke={strand} strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
      <ellipse cx="85" cy="74" rx="8" ry="11" fill="#ff2038" />
      <ellipse cx="83" cy="70" rx="2.6" ry="4" fill="#fff" opacity="0.45" />
    </g>
  </g>
);

export const mouth = (o) => ({
  inner: `M126,188 Q150,196 174,188 Q150,${204 + o} 126,188 Z`,
  teeth: `M127.5,188.4 Q150,195.6 172.5,188.4 Q150,${201 + o * 0.6} 127.5,188.4 Z`,
  lower: `M124,188 Q150,${214 + o} 176,188 Q150,${204 + o} 124,188 Z`,
});

// gradients and the harlequin diamond patterns. `cell` is the diamond size in pixels.
export const NovaDefs = ({ p = "nv", cell = 30 }) => (
  <defs>
    <linearGradient id={`${p}-skin`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fbe6dc" />
      <stop offset="1" stopColor="#f1c9ba" />
    </linearGradient>
    <radialGradient id={`${p}-smoke`}>
      <stop offset="0" stopColor="#3a1f2e" stopOpacity="0.85" />
      <stop offset="0.55" stopColor="#6b3a4c" stopOpacity="0.45" />
      <stop offset="1" stopColor="#6b3a4c" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${p}-blush`}>
      <stop offset="0" stopColor="#f4808a" stopOpacity="0.55" />
      <stop offset="1" stopColor="#f4808a" stopOpacity="0" />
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

// hair that sits behind the head: twin tails and the back of the hair
export const HeadBack = ({ rf }) => (
  <>
    <Tail base="#e01428" shade="#a80f1f" strand="#ff4a55" tailRef={rf("tailL")} />
    <Tail base="#18131d" shade="#0e0a12" strand="#4b4466" tailRef={rf("tailR")} flip />
    <path d="M150,50 C100,48 74,92 79,158 L150,150 Z" fill="#a80f1f" />
    <path d="M150,50 C200,48 226,92 221,158 L150,150 Z" fill="#0e0a12" />
  </>
);

// ears, face, makeup, grin and fringe
export const HeadFront = ({ p, rf }) => {
  const m0 = mouth(0);
  return (
    <>
      <ellipse cx="89" cy="152" rx="5.5" ry="10" fill="#f1cbbc" />
      <ellipse cx="211" cy="152" rx="5.5" ry="10" fill="#f1cbbc" />
      <circle cx="90" cy="164" r="2.4" fill="#e4ecf4" stroke="#c9d3de" strokeWidth="0.6" />
      <circle cx="210" cy="164" r="2.4" fill="#e4ecf4" stroke="#c9d3de" strokeWidth="0.6" />

      <path d="M88,140 C88,96 114,72 150,72 C186,72 212,96 212,140 C212,182 184,224 150,232 C116,224 88,182 88,140 Z" fill={`url(#${p}-skin)`} />
      <path d="M88,150 C92,196 120,226 150,232 C124,222 104,196 100,160 Z" fill="#e8b9a8" opacity="0.35" />
      <path d="M212,150 C208,196 180,226 150,232 C176,222 196,196 200,160 Z" fill="#e8b9a8" opacity="0.35" />

      <g ref={rf("feat")}>
        <ellipse cx="108" cy="172" rx="17" ry="10" fill={`url(#${p}-blush)`} />
        <ellipse cx="192" cy="172" rx="17" ry="10" fill={`url(#${p}-blush)`} />

        <Eye p={p} sd={-1} rf={rf} />
        <Eye p={p} sd={1} rf={rf} />

        {/* nose */}
        <ellipse cx="150" cy="164" rx="1.8" ry="6" fill="#fff" opacity="0.3" />
        <path d="M146,175 Q150,178.5 154,175" fill="none" stroke="#d49a89" strokeWidth="1.7" strokeLinecap="round" />

        {/* beauty mark */}
        <circle cx="178" cy="196" r="1.7" fill="#17100f" />

        {/* big grin */}
        <path ref={rf("mInner")} d={m0.inner} fill="#3c0a16" />
        <path ref={rf("mTeeth")} d={m0.teeth} fill="#fffaf5" />
        <path ref={rf("mLower")} d={m0.lower} fill="#d4143c" />
        <ellipse ref={rf("mGloss")} cx="150" cy="198.5" rx="8" ry="1.1" fill="#ff7a95" opacity="0.9" />
        <path d="M124,188 Q150,197 176,188 Q164,182.5 150,184.5 Q136,182.5 124,188 Z" fill="#c8102e" />
        <path d="M122,186 Q120,188 122,190 M178,186 Q180,188 178,190" fill="none" stroke="#d49a89" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* fringe, split at the centre parting: red left, black right */}
      <path d="M150,64 C106,62 78,96 82,156 C96,120 124,108 150,90 Z" fill="#e01428" />
      <path d="M150,64 C194,62 222,96 218,156 C204,120 176,108 150,90 Z" fill="#18131d" />
      <path d="M148,70 C112,72 92,100 90,140" fill="none" stroke="#ff4a55" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
      <path d="M152,70 C188,72 208,100 210,140" fill="none" stroke="#4b4466" strokeWidth="2" opacity="0.8" strokeLinecap="round" />
      <path d="M148,82 C122,88 104,108 98,132" fill="none" stroke="#a80f1f" strokeWidth="1.6" opacity="0.6" strokeLinecap="round" />
      <path d="M152,82 C178,88 196,108 202,132" fill="none" stroke="#0e0a12" strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />
    </>
  );
};

// black choker with the red heart gem
export const Choker = () => (
  <>
    <path d="M132,239 Q150,248 168,239 L168,247 Q150,256 132,247 Z" fill="#120c12" />
    <g transform="translate(150 259)">
      <path d="M0,8 C-9,0 -9,-8 -3,-8 C-1,-8 0,-6 0,-5 C0,-6 1,-8 3,-8 C9,-8 9,0 0,8 Z" fill="#ff2038" stroke="#8a1030" strokeWidth="0.8" />
      <ellipse cx="-3" cy="-4" rx="1.8" ry="1.1" fill="#fff" opacity="0.8" />
    </g>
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

// neck, chest, harlequin corset dress with sweetheart neckline, cropped jacket and choker
// (head space, from the neck down to y = 400). Used by the portrait and the About-page face.
export const Bust = ({ p = "nv" }) => (
  <>
    <defs>
      <clipPath id={`${p}-bodice`}>
        <path d="M100,400 L112,304 L119,302 C122,294 140,292 150,310 C160,292 178,294 181,302 L188,304 L200,400 Z" />
      </clipPath>
    </defs>
    <path d="M133,205 L133,262 Q150,270 167,262 L167,205 Z" fill="#f3d0c1" />
    <ellipse cx="150" cy="232" rx="20" ry="9" fill="#d9a592" opacity="0.45" />
    <path d="M132,258 L132,266 C110,272 80,280 64,300 L60,400 L240,400 L236,300 C220,280 190,272 168,266 L168,258 Z" fill={`url(#${p}-skin)`} />
    <path d="M118,286 Q134,282 146,288 M154,288 Q166,282 182,286" fill="none" stroke="#e0b5a3" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    <g clipPath={`url(#${p}-bodice)`}>
      <rect x="90" y="290" width="60" height="110" fill={`url(#${p}-dia-l)`} />
      <rect x="150" y="290" width="60" height="110" fill={`url(#${p}-dia-r)`} />
      <path d="M150,310 L150,400" stroke="#0e0a12" strokeWidth="1.6" />
      {[330, 346, 362, 378].map((y) => (
        <path key={y} d={`M143,${y} L157,${y + 8} M157,${y} L143,${y + 8}`} stroke="#f2c04a" strokeWidth="1.3" strokeLinecap="round" />
      ))}
      <path d="M100,400 L112,304 M200,400 L188,304" stroke="#000" strokeOpacity="0.25" strokeWidth="6" />
    </g>
    <path d="M112,304 L119,302 C122,294 140,292 150,310 C160,292 178,294 181,302 L188,304" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="1.8" strokeLinejoin="round" />
    <Jacket base="#17131c" fold="#332c3d" />
    <Jacket base="#c8142a" fold="#8f0c1c" flip />
    <Choker />
  </>
);

/*
  Moves the parts that are the same everywhere: the twin tails swing a beat behind the head,
  the face shifts a little as the head turns, the mouth opens with her voice, and she blinks.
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
  r.mGloss.setAttribute("cy", (198.5 + open / 2).toFixed(2));

  const bl = r.bl || (r.bl = { at: 1.6, start: -10 });
  if (!reduce && time > bl.at) {
    bl.start = time;
    bl.at = time + 2.4 + Math.random() * 2.6;
  }
  const d = time - bl.start;
  const c = d >= 0 && d < 0.16 ? Math.sin((Math.PI * d) / 0.16) : 0;
  const lid = `translate(0 131) scale(1 ${c.toFixed(3)}) translate(0 -131)`;
  r.lidL.setAttribute("transform", lid);
  r.lidR.setAttribute("transform", lid);
}
