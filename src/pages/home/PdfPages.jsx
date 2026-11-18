// src/pages/home/PdfPages.jsx
// Draws a PDF page by page into canvases, so the resume can be scrolled and read on
// phones and tablets (their browsers cannot show a PDF inside an iframe: they show
// only a download button or the first page).
//
// pdf.js is loaded from cdnjs the first time the resume is opened, so there is nothing
// to install and the main bundle does not grow. If it cannot load (offline, blocked),
// onFail() is called and the Hire pop-up falls back to its Download card.
//
// The styles (.hp-pages, .hp-page) live in HomePanels.css.

import React, { useEffect, useRef } from "react";

const PDFJS_VERSION = "3.11.174";
const CDN = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}`;

let loading = null;
const loadPdfJs = () => {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${CDN}/pdf.worker.min.js`;
    return Promise.resolve(window.pdfjsLib);
  }
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = `${CDN}/pdf.min.js`;
    tag.async = true;
    tag.onload = () => {
      if (!window.pdfjsLib) {
        loading = null;
        reject(new Error("pdf.js did not start"));
        return;
      }
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${CDN}/pdf.worker.min.js`;
      resolve(window.pdfjsLib);
    };
    tag.onerror = () => {
      loading = null; // allow a retry the next time the pop-up opens
      reject(new Error("pdf.js could not be downloaded"));
    };
    document.head.appendChild(tag);
  });
  return loading;
};

const PdfPages = ({ src, onReady, onFail }) => {
  const boxRef = useRef(null);
  const cb = useRef({ onReady, onFail });
  cb.current = { onReady, onFail };

  useEffect(() => {
    const box = boxRef.current;
    let alive = true;
    let shown = false;
    let pdf = null;

    (async () => {
      try {
        const lib = await loadPdfJs();
        pdf = await lib.getDocument({ url: src }).promise;
        if (!alive) return;

        // the pages fill the box (minus its 12px padding on each side)
        const cssWidth = Math.max(240, box.clientWidth - 24);
        const dpr = window.devicePixelRatio || 1;
        // sharp when zoomed, but never an enormous canvas (phones run out of memory)
        const out = Math.max(1, Math.min(dpr * 1.5, 3, 1800 / cssWidth));

        for (let n = 1; n <= pdf.numPages; n += 1) {
          const page = await pdf.getPage(n);
          if (!alive) return;

          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (cssWidth / base.width) * out });

          const wrap = document.createElement("div");
          wrap.className = "hp-page";
          wrap.style.aspectRatio = `${base.width} / ${base.height}`;
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          wrap.appendChild(canvas);
          box.appendChild(wrap);

          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
          if (!alive) return;

          // keep the resume's links (LinkedIn, GitHub, YouTube...) tappable
          try {
            const notes = await page.getAnnotations({ intent: "display" });
            notes.forEach((a) => {
              if (a.subtype !== "Link" || !a.url) return;
              const [x1, y1, x2, y2] = lib.Util.normalizeRect(
                base.convertToViewportRectangle(a.rect)
              );
              const link = document.createElement("a");
              link.href = a.url;
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              link.setAttribute("aria-label", a.url);
              link.style.left = `${(x1 / base.width) * 100}%`;
              link.style.top = `${(y1 / base.height) * 100}%`;
              link.style.width = `${((x2 - x1) / base.width) * 100}%`;
              link.style.height = `${((y2 - y1) / base.height) * 100}%`;
              wrap.appendChild(link);
            });
          } catch (e) {
            /* links are a bonus; the page itself is already drawn */
          }

          page.cleanup();
          if (!shown) {
            shown = true;
            if (cb.current.onReady) cb.current.onReady();
          }
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn("[Resume] could not draw the PDF:", err);
        // once the first page is on screen, keep what we have instead of switching to the card
        if (alive && !shown && cb.current.onFail) cb.current.onFail(err);
      }
    })();

    return () => {
      alive = false;
      try {
        if (pdf && pdf.destroy) pdf.destroy();
      } catch (e) {
        /* nothing to clean up */
      }
      if (box) box.textContent = "";
    };
  }, [src]);

  return (
    <div
      className="hp-pages"
      ref={boxRef}
      tabIndex={0}
      role="document"
      aria-label="My resume. Scroll to read."
    />
  );
};

export default PdfPages;
