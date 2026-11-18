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

import { useEffect, useRef } from "react";

const PDFJS_VERSION = "3.11.174";
const CDN = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}`;

let loading = null;
const loadPdfJs = () => {
  if (typeof window === "undefined")
    return Promise.reject(new Error("no window"));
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
      loading = null;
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

        const cssWidth = Math.max(240, box.clientWidth - 24);
        const dpr = window.devicePixelRatio || 1;

        const out = Math.max(1, Math.min(dpr * 1.5, 3, 1800 / cssWidth));

        for (let n = 1; n <= pdf.numPages; n += 1) {
          const page = await pdf.getPage(n);
          if (!alive) return;

          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({
            scale: (cssWidth / base.width) * out,
          });

          const wrap = document.createElement("div");
          wrap.className = "hp-page";
          wrap.style.aspectRatio = `${base.width} / ${base.height}`;
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          wrap.appendChild(canvas);
          box.appendChild(wrap);

          await page.render({
            canvasContext: canvas.getContext("2d"),
            viewport,
          }).promise;
          if (!alive) return;

          try {
            const notes = await page.getAnnotations({ intent: "display" });
            notes.forEach((a) => {
              if (a.subtype !== "Link" || !a.url) return;
              const [x1, y1, x2, y2] = lib.Util.normalizeRect(
                base.convertToViewportRectangle(a.rect),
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
          } catch (e) {}

          page.cleanup();
          if (!shown) {
            shown = true;
            if (cb.current.onReady) cb.current.onReady();
          }
        }
      } catch (err) {
        console.warn("[Resume] could not draw the PDF:", err);

        if (alive && !shown && cb.current.onFail) cb.current.onFail(err);
      }
    })();

    return () => {
      alive = false;
      try {
        if (pdf && pdf.destroy) pdf.destroy();
      } catch (e) {}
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
