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

export function poseHead(
  el,
  { time, k = 1, look = 0, lookGain = 1, bump = 0, calm = false },
) {
  if (!el) return;
  const { sin, abs, exp, floor, PI } = Math;
  const b = (time * 118) / 60;
  const kk = calm ? 0 : k;
  const bounce = abs(sin(PI * b)) * kk;
  const pulse = exp(-(b - floor(b)) * 6) * kk;
  const dx = calm ? 0 : sin(PI * b * 0.5) * 2 * kk + look * 2.5 * lookGain;
  const dy = calm ? 0 : -(bounce * 1.8 + pulse * 1.2) - bump * 2;
  const roll = calm
    ? 0
    : sin(PI * b) * 2.2 * kk +
      look * 2.5 * lookGain +
      bump * sin(time * 30) * 5;
  el.style.transform = `translate(${dx.toFixed(2)}%, ${dy.toFixed(2)}%) rotate(${roll.toFixed(2)}deg)`;
}
