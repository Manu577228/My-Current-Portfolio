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

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  PiArrowUpRight,
  PiTrophy,
  PiCode,
  PiFunction,
  PiTreeStructure,
  PiStack,
  PiYoutubeLogo,
} from "react-icons/pi";
import { PROOF } from "./proofData";
import "./ProofBoard.css";

const DIGITS = "0123456789";

const ICONS = {
  trophy: PiTrophy,
  code: PiCode,
  function: PiFunction,
  tree: PiTreeStructure,
  stack: PiStack,
  youtube: PiYoutubeLogo,
};

const calmMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Flap = ({ ch, run, delay, idx, calm }) => {
  const [cur, setCur] = useState(calm ? ch : " ");
  const [prev, setPrev] = useState(" ");
  const [flip, setFlip] = useState(0);
  const curRef = useRef(calm ? ch : " ");

  useEffect(() => {
    if (calm || !run) return undefined;

    const seq = [];
    if (/\d/.test(ch)) {
      const d = Number(ch);
      const steps = 5 + idx * 3;
      for (let k = 0; k < steps; k++)
        seq.push(DIGITS[(d - (steps - 1) + k + 100) % 10]);
    } else {
      seq.push("7", "3", ch);
    }

    let i = 0;
    let t;
    const tick = () => {
      setPrev(curRef.current);
      curRef.current = seq[i];
      setCur(seq[i]);
      setFlip((f) => f + 1);
      i += 1;
      if (i < seq.length) t = setTimeout(tick, 120);
    };
    t = setTimeout(tick, delay);
    return () => clearTimeout(t);
  }, [run, ch, delay, idx, calm]);

  const narrow = ch === "." ? " is-narrow" : "";
  return (
    <span className={`pf${narrow}`} aria-hidden="true">
      <span className="pf-h pf-top">
        <b>{cur}</b>
      </span>
      <span className="pf-h pf-bot">
        <b>{flip ? prev : cur}</b>
      </span>
      {flip > 0 && (
        <>
          <span key={`f${flip}`} className="pf-h pf-top pf-fold">
            <b>{prev}</b>
          </span>
          <span key={`u${flip}`} className="pf-h pf-bot pf-unfold">
            <b>{cur}</b>
          </span>
        </>
      )}
    </span>
  );
};

const Cell = ({ item, shown, order, calm }) => {
  const [run, setRun] = useState(0);
  const lastRun = useRef(0);

  const replay = () => {
    const now = performance.now();
    if (now - lastRun.current < 1800) return;
    lastRun.current = now;
    setRun((r) => r + 1);
  };

  useEffect(() => {
    if (!shown) return;
    lastRun.current = performance.now();
    setRun((r) => r + 1);
  }, [shown]);

  const cardRef = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
    el.style.setProperty("--sx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--sy", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const Icon = ICONS[item.icon] || PiCode;
  const chars = item.value.split("");
  const body = (
    <>
      <span className="pb-top">
        <span className="pb-badge" aria-hidden="true">
          <Icon />
        </span>
        <span className="pb-label">{item.label}</span>
      </span>
      <span
        className="pb-val"
        role="img"
        aria-label={`${item.value} ${item.label}`}
      >
        {chars.map((c, i) => (
          <Flap
            key={i}
            ch={c}
            idx={i}
            run={run}
            delay={order * 140 + i * 60}
            calm={calm}
          />
        ))}
      </span>
      <span className="pb-sub">{item.sub}</span>
      {(item.href || item.to) && (
        <PiArrowUpRight className="pb-go" aria-hidden="true" />
      )}
    </>
  );

  const cls = `pb-cell${item.hot ? " is-hot" : ""}${item.href || item.to ? " is-link" : ""}`;
  const common = {
    ref: cardRef,
    className: cls,
    style: { "--o": order },
    onPointerEnter: (e) => e.pointerType === "mouse" && replay(),
    onPointerMove: onMove,
    onPointerLeave: onLeave,
  };

  if (item.to) {
    return (
      <Link to={item.to} {...common}>
        {body}
      </Link>
    );
  }
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" {...common}>
        {body}
      </a>
    );
  }
  return (
    <div {...common} onClick={replay}>
      {body}
    </div>
  );
};

const ProofBoard = () => {
  const rootRef = useRef(null);
  const [shown, setShown] = useState(false);
  const calm = calmMotion();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    let t;
    const go = () => {
      t = setTimeout(() => setShown(true), 900);
    };
    if (typeof IntersectionObserver === "undefined") {
      go();
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          go();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  const onBarMove = (e) => {
    const el = rootRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
    el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
  };

  return (
    <div
      className={`pb hx-rise${shown ? " is-live" : ""}`}
      style={{ "--n": 5 }}
      ref={rootRef}
      onPointerMove={onBarMove}
      role="group"
      aria-label="Receipts"
    >
      <div className="pb-info">
        <span className="pb-live">
          <i aria-hidden="true" />
          Now showing
        </span>
        <span className="pb-title">Receipts.</span>
        <span className="pb-note">
          Numbers, not adjectives. Hover a card, or tap to open the proof.
        </span>
      </div>
      <div className="pb-row">
        {PROOF.map((item, i) => (
          <Cell
            key={item.label}
            item={item}
            order={i}
            shown={shown}
            calm={calm}
          />
        ))}
      </div>
    </div>
  );
};

export default ProofBoard;
