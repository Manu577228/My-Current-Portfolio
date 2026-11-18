// src/pages/home/HomePanels.jsx
// Two pop-ups for the home page.
//
//   <SupportPanel />  a "ticket": the UPI QR on a scan-line tile, the UPI id
//                     with a one-tap copy, and (on phones) a button that opens
//                     the user's UPI app directly.
//   <HirePanel />     a paper sheet holding the resume PDF, with a Download
//                     button. Phones get a compact card instead, because
//                     mobile browsers cannot scroll a PDF inside a page.
//
// On phones and tablets the resume is drawn page by page with pdf.js (PdfPages.jsx),
// because mobile browsers cannot show a PDF inside a page.
// Both grow out of the button that opened them and shrink back into it.
// Values (UPI id, resume path) live in ./panelsData.js. The resume always
// comes from public/resume/Manu-Bharadwaj-Resume.pdf (RESUME_SRC).

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  PiX,
  PiCopy,
  PiCheck,
  PiDownloadSimple,
  PiDeviceMobile,
  PiFilePdf,
  PiArrowUpRight,
} from "react-icons/pi";
import {
  UPI_ID,
  UPI_NAME,
  QR_SRC,
  RESUME_SRC,
  RESUME_FILENAME,
  PAYPAL_HANDLE,
  PAYPAL_URL,
} from "./panelsData";
import PdfPages from "./PdfPages";
import "./HomePanels.css";

const EASE = "cubic-bezier(.2, .8, .2, 1)";

const calmMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// phones and tablets: their browsers cannot scroll a PDF inside an iframe
const isTouch = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

const FOCUSABLE =
  'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/* ------------------------------------------------------------------
   Panel: the shared shell. Lives in <body>, so it copies the page's
   resolved colours first. Opens from the clicked button's rectangle.
   ------------------------------------------------------------------ */
const Panel = ({ themeRef, from, label, className, onClose, children }) => {
  const cardRef = useRef(null);
  const backRef = useRef(null);
  const closing = useRef(false);
  const calm = calmMotion();

  const [theme] = useState(() => {
    const cs = getComputedStyle(themeRef.current);
    const pick = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
    return {
      "--ink": pick("--ink", "#f4f4f4"),
      "--paper": pick("--paper", "#0a0a0a"),
      "--shelf": pick("--shelf", "#2bc4a8"),
      "--shelf-rgb": pick("--shelf-rgb", "43, 196, 168"),
    };
  });

  // how far the card has to travel to sit on the button that opened it
  const origin = useCallback(() => {
    const el = cardRef.current;
    const to = el.getBoundingClientRect();
    if (!from || !to.width) return null;
    return {
      dx: from.left + from.width / 2 - (to.left + to.width / 2),
      dy: from.top + from.height / 2 - (to.top + to.height / 2),
      s: Math.min(1, from.width / to.width),
    };
  }, [from]);

  useLayoutEffect(() => {
    const el = cardRef.current;
    const o = origin();
    let a;
    if (o && !calm) {
      a = el.animate(
        [
          { transform: `translate(${o.dx}px, ${o.dy}px) scale(${o.s})`, opacity: 0 },
          { opacity: 1, offset: 0.35 },
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
        ],
        { duration: 650, easing: EASE, fill: "both" }
      );
    } else {
      a = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm ? 1 : 300, fill: "both" });
    }
    // Once the card has landed, drop the fill. Otherwise a transform stays
    // applied to the card forever, and the PDF plugin inside it renders badly.
    // Cancelling is safe: the natural end state is the same as the last keyframe.
    a.finished.then(() => a.cancel()).catch(() => {});

    const b = backRef.current.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: calm ? 1 : 450,
      fill: "both",
    });
    b.finished.then(() => b.cancel()).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = cardRef.current;
    const o = origin();
    const out =
      o && !calm
        ? el.animate(
            [
              { transform: "translate(0, 0) scale(1)", opacity: 1 },
              { opacity: 0, offset: 0.7 },
              { transform: `translate(${o.dx}px, ${o.dy}px) scale(${o.s})`, opacity: 0 },
            ],
            { duration: 480, easing: EASE, fill: "both" }
          )
        : el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calm ? 1 : 200, fill: "both" });
    backRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: calm ? 1 : 420,
      fill: "both",
    });
    out.finished.then(onClose).catch(onClose);
  }, [onClose, origin, calm]);

  // Esc closes, Tab stays inside, page scroll is locked, focus goes back after
  useEffect(() => {
    const before = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const first = cardRef.current.querySelector("[data-autofocus]");
    if (first) first.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(cardRef.current.querySelectorAll(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null
      );
      if (!items.length) return;
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (before && before.focus) before.focus();
    };
  }, [close]);

  return createPortal(
    <div className="hp" style={theme} role="dialog" aria-modal="true" aria-label={label}>
      <div className="hp-back" ref={backRef} onClick={close} />
      <div className={`hp-card ${className}`} ref={cardRef}>
        {children(close)}
      </div>
    </div>,
    document.body
  );
};

/* ------------------------------------------------------------------
   Support me: the ticket. <SupportTicket> is the content only, so the
   pop-up (SupportPanel) and the standalone /support page share it.
   ------------------------------------------------------------------ */
export const SupportTicket = ({ onClose, showTitle = true }) => {
  const [copied, setCopied] = useState(false);
  const [qrOk, setQrOk] = useState(true);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
    } catch (e) {
      // older browsers / blocked clipboard: select-and-copy fallback
      const t = document.createElement("textarea");
      t.value = UPI_ID;
      t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch (err) {
        /* nothing else to try */
      }
      document.body.removeChild(t);
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const payHref = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&cu=INR`;

  return (
    <>
      {onClose && (
        <button type="button" className="hp-x" onClick={onClose} aria-label="Close" data-autofocus>
          <PiX />
        </button>
      )}

      <p className="hp-eyebrow">Support me</p>
      {showTitle && <h2 className="hp-title">Support my work</h2>}
      <p className="hp-sub">
        If something I built helped you, you can chip in. In India, scan the code with any UPI
        app or copy my UPI ID. Anywhere else, use PayPal.Me.
      </p>

      <div className="hp-qr">
        <i /><i /><i /><i />
        {qrOk ? (
          <img
            src={QR_SRC}
            alt={`UPI QR code for ${UPI_NAME}`}
            onError={() => setQrOk(false)}
            draggable="false"
          />
        ) : (
          <span className="hp-qr-miss">QR image not found. Add it at {QR_SRC}</span>
        )}
        <span className="hp-scan" aria-hidden="true" />
      </div>
      <p className="hp-qr-cap">
        <strong>{UPI_NAME}</strong>
        <small>Scan to pay</small>
      </p>

      <div className="hp-perf" aria-hidden="true" />

      <div className="hp-upi">
        <div className="hp-upi-t">
          <small>UPI ID</small>
          <code>
            {UPI_ID.split("@")[0]}
            <wbr />@{UPI_ID.split("@").slice(1).join("@")}
          </code>
        </div>
        <button type="button" className="hp-btn is-solid" onClick={copy}>
          {copied ? <PiCheck aria-hidden="true" /> : <PiCopy aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      {/* phones only (see CSS): opens GPay, PhonePe, Paytm, BHIM... */}
      <a className="hp-btn hp-pay" href={payHref}>
        <PiDeviceMobile aria-hidden="true" />
        Pay with a UPI app
      </a>

      <p className="hp-or" aria-hidden="true">
        <span>or with PayPal</span>
      </p>

      <div className="hp-upi hp-paypal">
        <div className="hp-upi-t">
          <small>PayPal.Me</small>
          <code>{PAYPAL_HANDLE}</code>
        </div>
        <a
          className="hp-btn is-solid"
          href={PAYPAL_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Open</span>
          <PiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </>
  );
};

export const SupportPanel = ({ themeRef, from, onClose }) => (
  <Panel
    themeRef={themeRef}
    from={from}
    onClose={onClose}
    label="Support me"
    className="hp-support"
  >
    {(close) => <SupportTicket onClose={close} />}
  </Panel>
);

/* ------------------------------------------------------------------
   Hire me: the paper sheet. Preview and Download both use RESUME_SRC
   (public/resume/Manu-Bharadwaj-Resume.pdf). Desktop shows the PDF in an
   iframe; phones and tablets cannot scroll a PDF inside a page, so there it
   is drawn page by page with pdf.js. Only if that fails too does the card
   with the Download button appear.
   ------------------------------------------------------------------ */
export const HirePanel = ({ themeRef, from, onClose, name = "Manu Bharadwaj", role = "" }) => {
  const [first, ...restName] = name.trim().split(/\s+/);
  const rest = restName.join(" ");

  const [loaded, setLoaded] = useState(false);
  const [engine] = useState(() => (isTouch() ? "pdfjs" : "iframe")); // "iframe" | "pdfjs"
  const [pdfFailed, setPdfFailed] = useState(false);
  const readyPdf = useCallback(() => setLoaded(true), []);
  const failPdf = useCallback(() => setPdfFailed(true), []);
  const showCard = engine === "pdfjs" && pdfFailed;

  // Mount the PDF only after the card has finished its open animation (650ms).
  // If the viewer starts while the card is still scaled and moving, it lays the
  // text out at the wrong size and the letters come out scrambled. (pdf.js draws
  // into its own canvases, so on touch devices it can start earlier.)
  const [mountPdf, setMountPdf] = useState(false);
  useEffect(() => {
    const wait = engine === "iframe" ? 800 : 150;
    const t = setTimeout(() => setMountPdf(true), calmMotion() ? 50 : wait);
    return () => clearTimeout(t);
  }, []);

  return (
    <Panel
      themeRef={themeRef}
      from={from}
      onClose={onClose}
      label="My resume"
      className={`hp-hire${showCard ? "" : " has-sheet"}`}
    >
      {(close) => (
        <>
          <header className="hp-bar">
            <div className="hp-bar-t">
              <p className="hp-eyebrow">Hire me</p>
              <h2 className="hp-title hp-name">
                <span>{first}</span>
                {rest && <span>{rest}</span>}
              </h2>
              {role && <p className="hp-sub">{role}</p>}
            </div>

            <div className="hp-bar-a">
              <a
                className="hp-btn is-solid"
                href={RESUME_SRC}
                download={RESUME_FILENAME}
                data-autofocus
              >
                <PiDownloadSimple aria-hidden="true" />
                Download
              </a>
              <button type="button" className="hp-x is-inline" onClick={close} aria-label="Close">
                <PiX />
              </button>
            </div>
          </header>

          {!showCard ? (
            <div className={`hp-sheet${loaded ? " is-loaded" : ""}`}>
              <div className="hp-skel" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
              {mountPdf &&
                (engine === "iframe" ? (
                  <iframe
                    title="Resume, PDF"
                    src={`${RESUME_SRC}#toolbar=0&navpanes=0&view=FitH`}
                    onLoad={readyPdf}
                  />
                ) : (
                  <PdfPages src={RESUME_SRC} onReady={readyPdf} onFail={failPdf} />
                ))}
            </div>
          ) : (
            <div className="hp-fb">
              <PiFilePdf aria-hidden="true" />
              <p>
                The preview could not load on this device. Tap <b>Download</b> to get my resume
                as a PDF.
              </p>
            </div>
          )}
        </>
      )}
    </Panel>
  );
};