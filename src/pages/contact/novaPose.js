// src/pages/contact/novaPose.js
// Moves Nova's picture for one frame: a bob and tilt on the 118 BPM beat, a turn toward the cursor, and a quick
// jolt when she is tapped. It only sets one CSS transform on the element you give it (percent units, so it works
// for the tiny bar face and the big full-screen one alike). Her lips are opened separately by NovaPortrait's ampRef.

/*
  el = the box that wraps <NovaPortrait />
  k = how much she dances (0 still, 1 full), look = head turn toward the cursor (-1..1),
  bump = quick jolt (0..1)
*/
export function poseHead(el, { time, k = 1, look = 0, lookGain = 1, bump = 0, calm = false }) {
  if (!el) return;
  const { sin, abs, exp, floor, PI } = Math;
  const b = (time * 118) / 60;
  const kk = calm ? 0 : k;
  const bounce = abs(sin(PI * b)) * kk;
  const pulse = exp(-(b - floor(b)) * 6) * kk;
  const dx = calm ? 0 : sin(PI * b * 0.5) * 2 * kk + look * 2.5 * lookGain;
  const dy = calm ? 0 : -(bounce * 1.8 + pulse * 1.2) - bump * 2;
  const roll = calm ? 0 : sin(PI * b) * 2.2 * kk + look * 2.5 * lookGain + bump * sin(time * 30) * 5;
  el.style.transform = `translate(${dx.toFixed(2)}%, ${dy.toFixed(2)}%) rotate(${roll.toFixed(2)}deg)`;
}
