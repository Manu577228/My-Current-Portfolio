import React, { useEffect, useRef } from 'react';
import NameParticles from './NameParticles';
import './BrightFace.css';

const BASE = process.env.PUBLIC_URL || '';
const clipUrl = i => `${BASE}/videos/nova-${i + 1}.mp4`;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = t => t * t * (3 - 2 * t);
const COUNT = 3;
// the lettering behind her says something different in every scene (one scene per Nova line)
const WORDS = [
  // scene 1: she lets you in
  ['ACCESS GRANTED', 'IDENTITY VERIFIED', 'SESSION OPEN', 'WELCOME'],
  // scene 2: the real stack, one row per layer
  ['REACT · ANGULAR · NEXT.JS · REDUX', 'SPRING BOOT · DJANGO · EXPRESS · GRAPHQL', 'JAVA · PYTHON · TYPESCRIPT · JAVASCRIPT',
    'MYSQL · MONGODB · REDIS · KAFKA', 'DOCKER · AWS · JENKINS · GITHUB ACTIONS'],
  // scene 3: the hand-over to the name
  ['FULL-STACK ENGINEER', 'BUILD · SHIP · SCALE', 'FRONT END TO BACK END', 'NOW WATCH THIS']
];
// the next clip takes over this many seconds before the current one ends, so there is no
// stall between clips and the three videos play like one continuous film
const HANDOFF = 0.05;
// where the face fade starts on the loader timeline (Loader.js drives the same number)
const FADE_FROM = 0.855;

/*
  ONE shared player for the whole loader.

    - 3 <video> elements, one per clip, all preloaded and kept in a hidden box. The next clip is
      started just before the current one ends, so the three clips behave like one video.
    - Each new video frame is drawn ONCE per visible canvas with drawImage (GPU), nothing else.
    - The black video background disappears through CSS mix-blend-mode: screen (BrightFace.css).
    - The soft edge of the picture is drawn into the canvas itself (black = invisible under
      "screen"), so no CSS mask is needed on the moving layer.
  Shared state lives in ampRef (same fields as before, so Assistant.jsx and Loader.js still work).
*/
const P = { vids: null, box: null, amp: null, raf: 0, active: -1, view: 0, targets: new Set(), lastKey: '', dirty: true, env: 0, handed: -1 };
const blobs = {};
const loading = {};

function onEnded(i) {
  const a = P.amp;
  if (!a || P.active !== i) return;
  a.time = a.duration || a.time;
  a.videoEnded = i;
  const nx = i + 1;
  // gapless: start the next clip right now instead of waiting for React
  if (!a.skipped && nx < COUNT && nx < (a.total ?? COUNT)) {
    a.clipIndex = nx;
    switchTo(nx);
  }
}

function ensureVideos() {
  if (P.vids) return;
  const box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;overflow:hidden;z-index:-1';
  P.vids = Array.from({ length: COUNT }, (_, i) => {
    const v = document.createElement('video');
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.disableRemotePlayback = true;
    v.preload = 'auto';
    v.muted = true;
    v.src = blobs[i] || clipUrl(i);
    v.onloadedmetadata = () => {
      if (!v.dataset.used && v.currentTime < 0.01) { try { v.currentTime = 0.001; } catch (e) { /* ignore */ } }
      P.dirty = true;
    };
    v.onloadeddata = () => { P.dirty = true; };
    v.onseeked = () => { P.dirty = true; };
    v.onerror = () => { if (P.amp && P.amp.clipIndex === i) P.amp.videoError = `Cannot load ${v.currentSrc || v.src}`; };
    v.onended = () => onEnded(i);
    box.appendChild(v);
    return v;
  });
  document.body.appendChild(box);
  P.box = box;
}

// Download all clips while the gate screen is showing, then point the videos at the in-memory copy.
export function preloadClips(count = COUNT) {
  ensureVideos();
  for (let i = 0; i < count; i++) {
    if (blobs[i] || loading[i]) continue;
    loading[i] = fetch(clipUrl(i))
      .then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then(b => {
        blobs[i] = URL.createObjectURL(b);
        const v = P.vids && P.vids[i];
        if (v && !v.dataset.used) { v.src = blobs[i]; v.load(); }
      })
      .catch(() => { loading[i] = null; }); // keeps the normal URL
  }
}

// Called inside the "Enter" click: lets every clip play with sound later (needed on iPhone / Safari).
export function unlockNova() {
  ensureVideos();
  P.vids.forEach((v, i) => {
    if (v.dataset.used) return;
    v.muted = false;
    v.volume = 0;
    const pr = v.play();
    if (pr && pr.then) {
      pr.then(() => {
        v.volume = 1;
        if (!v.dataset.used && P.active !== i) { v.pause(); try { v.currentTime = 0.001; } catch (e) { /* ignore */ } }
      }).catch(() => { v.volume = 1; v.muted = true; });
    }
  });
}

export function disposeNova() {
  cancelAnimationFrame(P.raf);
  P.raf = 0;
  if (P.vids) P.vids.forEach(v => { v.onended = null; v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); });
  if (P.box && P.box.parentNode) P.box.parentNode.removeChild(P.box);
  if (P.amp) delete P.amp.setMuted;
  P.vids = null; P.box = null; P.amp = null; P.active = -1; P.view = 0; P.env = 0; P.handed = -1; P.lastKey = ''; P.dirty = true;
  Object.keys(loading).forEach(k => { loading[k] = null; });
}

function startClip(i) {
  const a = P.amp;
  const v = P.vids[i];
  v.dataset.used = '1';
  if (v.currentTime > 0.05) { try { v.currentTime = 0; } catch (e) { /* ignore */ } }
  v.muted = !!a.muted;
  v.volume = 1;
  a.time = 0;
  a.duration = 0;
  v.play()
    .then(() => { if (P.amp === a) a.needsSound = v.muted && !a.userMuted; })
    .catch(err => {
      if (!v.muted) {
        // sound blocked: play muted (captions still run) and ask for the first tap
        v.muted = true; a.muted = true; a.needsSound = true;
        return v.play().catch(e2 => { a.videoError = `Playback failed: ${e2 && e2.message ? e2.message : 'unknown error'}`; });
      }
      a.videoError = `Playback failed: ${err && err.message ? err.message : 'unknown error'}`;
      return undefined;
    });
}

function switchTo(want) {
  if (!P.vids) return;
  const prev = P.active;
  if (prev >= 0 && prev !== want) P.vids[prev].pause();
  P.active = want;
  if (want < 0) { P.vids.forEach(v => v.pause()); return; }
  P.view = want;
  startClip(want);
}

// black fades in at the four edges of the picture (invisible under mix-blend-mode: screen)
function feather(t, w, h) {
  if (t.fw !== w || t.fh !== h) {
    const stops = g => { g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.06, 'rgba(0,0,0,0)'); g.addColorStop(0.94, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); return g; };
    t.gx = stops(t.ctx.createLinearGradient(0, 0, w, 0));
    t.gy = stops(t.ctx.createLinearGradient(0, 0, 0, h));
    t.fw = w; t.fh = h;
  }
  t.ctx.fillStyle = t.gx; t.ctx.fillRect(0, 0, w, h);
  t.ctx.fillStyle = t.gy; t.ctx.fillRect(0, 0, w, h);
}

function paint(v) {
  if (!P.targets.size || v.readyState < 2 || !v.videoWidth) return;
  const key = `${P.view}|${v.currentTime}`;
  if (!P.dirty && key === P.lastKey) return; // no new frame
  P.dirty = false;
  P.lastKey = key;
  const vw = v.videoWidth;
  const vh = v.videoHeight;
  P.targets.forEach(t => {
    const s = Math.min(1, t.max / Math.max(vw, vh));
    const w = Math.round(vw * s);
    const h = Math.round(vh * s);
    if (t.el.width !== w || t.el.height !== h) { t.el.width = w; t.el.height = h; }
    t.ctx.drawImage(v, 0, 0, w, h);
    if (t.feather) feather(t, w, h);
  });
}

function loop(now) {
  P.raf = requestAnimationFrame(loop);
  const a = P.amp;
  if (!a || !P.vids) return;
  if (a.skipped) {
    if (P.active !== -1) switchTo(-1);
    a.clipIndex = -1;
    a.amp = 0;
    return;
  }
  if (a.clipIndex !== P.active) switchTo(a.clipIndex);
  const v = P.vids[P.view];
  const live = P.active >= 0 && !v.paused && !v.ended && v.readyState > 2;
  let target = 0;
  if (live) {
    a.time = v.currentTime;
    if (Number.isFinite(v.duration)) a.duration = v.duration;
    // film-style cut: hand over to the next clip a moment before this one ends
    const nx = P.active + 1;
    if (P.handed !== P.active && nx < COUNT && nx < (a.total ?? COUNT) &&
      Number.isFinite(v.duration) && v.duration - v.currentTime < HANDOFF) {
      P.handed = P.active;
      onEnded(P.active);
    }
    const t = now / 1000;
    // speech-shaped loudness for the glow and the equaliser
    target = clamp(0.25 + 0.75 * Math.abs(Math.sin(t * 11.3) * Math.cos(t * 4.7)) + 0.15 * Math.sin(t * 27));
  }
  P.env += (target - P.env) * 0.3;
  a.amp = P.env;
  paint(P.vids[P.view]);
}

function startNova(ampRef) {
  if (!ampRef) return;
  P.amp = ampRef;
  ensureVideos();
  ampRef.setMuted = m => {
    ampRef.muted = m;
    ampRef.userMuted = m;
    ampRef.needsSound = false;
    if (P.vids) P.vids.forEach(v => { v.muted = m; });
  };
  if (!P.raf) P.raf = requestAnimationFrame(loop);
}

function FaceCanvas({ ampRef, max, soft }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    startNova(ampRef);
    const t = { el, ctx: el.getContext('2d', { alpha: false }), max, feather: !!soft };
    t.ctx.imageSmoothingQuality = 'high';
    P.targets.add(t);
    P.dirty = true;
    return () => { P.targets.delete(t); };
  }, [ampRef, max, soft]);
  return <canvas ref={ref} className="bf-speaking-video" />;
}

export default function BrightFace({ pRef, ampRef, name = 'Manu Bharadwaj', scene = 0 }) {
  const fig = useRef(null);
  const root = useRef(null);
  const bgText = useRef(null);
  // sharp on big and retina screens, light on phones: the canvas matches the size she is shown at
  const max = (() => {
    if (typeof window === 'undefined') return 640;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const side = window.innerWidth <= 640 ? window.innerWidth : window.innerHeight * 0.76;
    return Math.round(Math.max(480, Math.min(960, side * dpr)));
  })();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf;
    let gone = false;
    const loopFn = now => {
      raf = requestAnimationFrame(loopFn);
      const el = fig.current;
      if (!el || gone) return;
      const p = reduce ? 1 : pRef?.current || 0;
      // 1) face + NOVA lettering fade to pure black, 2) a short beat of darkness, 3) the name particles
      const fade = ease(clamp((p - FADE_FROM) / 0.03));
      const mm = ease(clamp((p - 0.89) / 0.11));
      const arrive = ease(clamp((now - start) / 1200));
      const rt = root.current || (root.current = el.closest('.loader-container'));
      if (rt) { rt.style.setProperty('--mm', mm.toFixed(3)); rt.toggleAttribute('data-name', mm > 0.01); }
      const o = (arrive * (1 - fade)).toFixed(3);
      if (fade > 0.995) {
        // fully faded: remove the face and the lettering from the screen for good
        gone = true;
        el.style.display = 'none';
        if (bgText.current) bgText.current.style.display = 'none';
        return;
      }
      if (bgText.current) bgText.current.style.opacity = o;
      el.style.opacity = o;
      el.style.translate = `0 ${((1 - arrive) * 40).toFixed(1)}px`;
    };
    raf = requestAnimationFrame(loopFn);
    return () => cancelAnimationFrame(raf);
  }, [pRef]);

  // filled and outlined rows, drifting in opposite directions (fewer rows = much lighter to draw)
  const words = WORDS[Math.min(Math.max(scene, 0), WORDS.length - 1)];
  const rows = Array.from({ length: 7 }, (_, r) => {
    const w = words[r % words.length];
    return (
      <div key={`${scene}-${r}`} className={`bf-bgrow ${r % 2 ? 'is-line' : ''}`}
        style={{
          animationDuration: `${52 + ((r * 7) % 30)}s`,
          animationDirection: r % 2 ? 'reverse' : 'normal',
          animationDelay: `${-((r * 13) % 40)}s`
        }}>
        {Array.from({ length: Math.max(2, Math.ceil(44 / w.length)) }, (_, i) => <span key={i}>{w}</span>)}
      </div>
    );
  });

  return <div className="dn-stage" aria-hidden="true">
    <div className="bf-bgtext" ref={bgText}><div className="bf-glow"><div className="bf-rays" /></div>{rows}</div>
    <div className="bf-fig" ref={fig}>
      <div className="bf-pop"><div className="bf-head"><FaceCanvas ampRef={ampRef} max={max} soft /></div></div>
    </div>
    <NameParticles pRef={pRef} name={name} />
  </div>;
}

export const BrightPortrait = ({ ampRef, open }) => (
  <div className={`nv ${open ? 'is-in' : ''}`} role="img" aria-label="Nova">
    <div className="nv-inner"><FaceCanvas ampRef={ampRef} max={300} /></div>
  </div>
);
