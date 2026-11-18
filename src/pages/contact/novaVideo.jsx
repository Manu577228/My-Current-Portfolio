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

const BASE =
  typeof process !== "undefined" && process.env && process.env.PUBLIC_URL
    ? process.env.PUBLIC_URL
    : "";
const FOLDER = "videos";
export const NOVA_CLIPS = 4;
const urlFor = (i) => `${BASE}/${FOLDER}/nova-sent-${i + 1}.mp4`;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* ---------------------------------------------------------- */
/*  The shared video element                                   */
/* ---------------------------------------------------------- */
let shared = null;
export const getNovaVideo = () => {
  if (!shared) {
    const v = document.createElement("video");
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.preload = "auto";
    shared = v;
  }
  return shared;
};

/* ---------------------------------------------------------- */
/*  Preloading: every clip is downloaded before it is needed   */
/* ---------------------------------------------------------- */
const loads = [];
const fetchClip = async (i) => {
  try {
    const r = await fetch(urlFor(i));
    const type = r.headers.get("content-type") || "";
    if (!r.ok || type.includes("text/html")) return null; // a dev server answers missing files with the app's html
    const blob = await r.blob();
    if (blob.size < 1000) return null;
    const typed = blob.type.startsWith("video/")
      ? blob
      : new Blob([blob], { type: "video/mp4" });
    return URL.createObjectURL(typed);
  } catch (e) {
    return null;
  }
};

export const preloadNovaClips = () => {
  for (let i = 0; i < NOVA_CLIPS; i++) {
    if (!loads[i]) {
      loads[i] = fetchClip(i).then((u) => {
        if (!u) loads[i] = null; // allow a retry next time
        return u;
      });
    }
  }
};

// resolves to a playable address for clip i, or null if the file does not exist
export const novaClip = (i) => {
  preloadNovaClips();
  return loads[i] || Promise.resolve(null);
};

// Call inside the Send click. It starts the downloads and unlocks sound for the shared video,
// so the browser lets Nova talk a few seconds later, once the message has really been sent.
// Nothing is shown or heard here: the clip is silenced and paused straight away.
export const unlockNovaVideo = () => {
  preloadNovaClips();
  try {
    const v = getNovaVideo();
    v.muted = false;
    v.volume = 0;
    v.src = urlFor(0);
    const p = v.play();
    if (p && p.then) {
      p.then(() => {
        v.pause();
        try {
          v.currentTime = 0;
        } catch (e) {
          /* ignore */
        }
        v.volume = 1;
      }).catch(() => {
        v.volume = 1;
      });
    }
  } catch (e) {
    /* sound stays locked; Nova asks for a tap instead */
  }
};

/* ---------------------------------------------------------- */
/*  Background remover (same as the loader)                    */
/* ---------------------------------------------------------- */
// KEY_LO: colour distance under which a pixel is pure background (transparent)
// KEY_HI: colour distance over which a pixel is the subject (opaque)
const KEY_LO = 34;
const KEY_HI = 78;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function sampleCorners(video) {
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const g = c.getContext("2d", { willReadFrequently: true });
  const w = video.videoWidth;
  const h = video.videoHeight;
  const n = 6;
  return [
    [0, 0],
    [w - n, 0],
    [0, h - n],
    [w - n, h - n],
  ].map(([x, y]) => {
    g.drawImage(video, x, y, n, n, 0, 0, 1, 1);
    const d = g.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  });
}

function bgAt(corners, u, v, out) {
  const [tl, tr, bl, br] = corners;
  for (let k = 0; k < 3; k++) {
    const top = tl[k] + (tr[k] - tl[k]) * u;
    const bot = bl[k] + (br[k] - bl[k]) * u;
    out[k] = top + (bot - top) * v;
  }
}

function buildMask(d, w, h, corners) {
  const bg = [0, 0, 0];
  const near = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      bgAt(corners, x / (w - 1), y / (h - 1), bg);
      const i = (y * w + x) * 4;
      const dist = Math.hypot(d[i] - bg[0], d[i + 1] - bg[1], d[i + 2] - bg[2]);
      if (dist < KEY_HI) near[y * w + x] = 1;
    }
  }
  const mask = new Uint8Array(w * h);
  const stack = new Int32Array(w * h);
  let sp = 0;
  const push = (p) => {
    if (near[p] && !mask[p]) {
      mask[p] = 1;
      stack[sp++] = p;
    }
  };
  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }
  while (sp) {
    const p = stack[--sp];
    const x = p % w;
    if (x > 0) push(p - 1);
    if (x < w - 1) push(p + 1);
    if (p >= w) push(p - w);
    if (p < w * (h - 1)) push(p + w);
  }
  return mask;
}

function paintKeyed(video, canvas, ctx, state) {
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) return;
  if (!state.corners) {
    const scale = Math.min(1, state.res / Math.max(vw, vh));
    const w = Math.round(vw * scale);
    const h = Math.round(vh * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    state.corners = sampleCorners(video);
    // a (nearly) black background needs no keying: it already matches the black stage
    const lum = state.corners.reduce((a, c) => a + c[0] + c[1] + c[2], 0) / 12;
    state.skip = lum < 14;
    state.mask = null;
  }
  const w = canvas.width;
  const h = canvas.height;
  ctx.drawImage(video, 0, 0, w, h);
  if (state.skip) return;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  if (!state.mask) state.mask = buildMask(d, w, h, state.corners);
  const bg = [0, 0, 0];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      if (!state.mask[p]) continue;
      bgAt(state.corners, x / (w - 1), y / (h - 1), bg);
      const i = p * 4;
      const dist = Math.hypot(d[i] - bg[0], d[i + 1] - bg[1], d[i + 2] - bg[2]);
      const a = smooth(KEY_LO, KEY_HI, dist);
      if (a >= 1) continue;
      if (a > 0.02) {
        d[i] = clamp((d[i] - bg[0] * (1 - a)) / a, 0, 255);
        d[i + 1] = clamp((d[i + 1] - bg[1] * (1 - a)) / a, 0, 255);
        d[i + 2] = clamp((d[i + 2] - bg[2] * (1 - a)) / a, 0, 255);
      }
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
}

/* ---------------------------------------------------------- */
/*  Paints every new video frame; dissolves between clips      */
/* ---------------------------------------------------------- */
// canvas: where the face is painted. ghost: a second canvas on top that holds the last frame of the
// previous clip and fades out once the first frame of the next clip is painted.
// Call painter.swap() right BEFORE you change video.src.
export function makeFacePainter({ video, canvas, ghost, res = 560 }) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const k = {
    res,
    corners: null,
    mask: null,
    skip: false,
    dirty: true,
    fade: false,
  };
  let raf = 0;
  let last = -1;

  const onLoaded = () => {
    k.corners = null;
    k.dirty = true;
  };
  const onSeeked = () => {
    k.dirty = true;
  };
  video.addEventListener("loadeddata", onLoaded);
  video.addEventListener("seeked", onSeeked);

  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (video.readyState < 2 || !video.videoWidth) return;
    if (!k.dirty && video.currentTime === last) return;
    last = video.currentTime;
    k.dirty = false;
    try {
      paintKeyed(video, canvas, ctx, k);
      if (k.fade) {
        k.fade = false;
        if (ghost) {
          ghost.style.transition = "opacity 320ms ease-out";
          ghost.style.opacity = "0";
        }
      }
    } catch (e) {
      k.skip = true;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
  };
  raf = requestAnimationFrame(loop);

  return {
    swap() {
      if (ghost && canvas.width) {
        ghost.width = canvas.width;
        ghost.height = canvas.height;
        ghost.getContext("2d").drawImage(canvas, 0, 0);
        ghost.style.transition = "none";
        ghost.style.opacity = "1";
        k.fade = true;
      }
      k.dirty = true;
    },
    dispose() {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("seeked", onSeeked);
    },
  };
}
