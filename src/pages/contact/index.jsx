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
import * as emailjs from "emailjs-com";
import "./style.css";
import "./contact-signal.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta, contactConfig } from "../../content_option";
import { Container } from "react-bootstrap";
import { GooGlyph } from "../../components/liquid";
import { PiBroadcast, PiPulse, PiTextAa } from "react-icons/pi";
import {
  PiArrowUpRight,
  PiBriefcase,
  PiChatCircleText,
  PiEnvelopeSimple,
  PiHandWaving,
  PiHandshake,
  PiPaperPlaneTilt,
  PiQuestion,
  PiUser,
} from "react-icons/pi";
import { Nova, unlockNovaAudio } from "./Nova";
import NovaContact from "./Novacontact";
import { CONTACT_DECK } from "./contactFantasticData";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const TOPICS = [
  {
    label: "Hiring",
    Icon: PiBriefcase,
    starter: "Hi Manu, we have a role I think you would be great for. ",
  },
  {
    label: "Collaboration",
    Icon: PiHandshake,
    starter: "Hi Manu, I would love to build something together. ",
  },
  {
    label: "Question",
    Icon: PiQuestion,
    starter: "Hi Manu, quick question about ",
  },
  { label: "Just saying hi", Icon: PiHandWaving, starter: "Hi Manu, " },
];

const STEPS = [
  { t: "Message sent", d: "Out of your browser and on its way." },
  { t: "Informing Manu", d: "Nova taps him on the shoulder." },
  { t: "In his inbox", d: "Waiting for him to reply to you." },
];
const NODE_DELAY = ["0.1s", "1.3s", "2.5s"];
const SEG_DELAY = ["0.2s", "1.4s"];

const PHASE_LABEL = {
  idle: "Idle",
  draft: "Drafting",
  sending: "Transmitting",
  sent: "Delivered",
};
const NOVA_SAYS = {
  idle: "Whenever you're ready. I'm all ears.",
  draft: "Reading along",
  sending: "Wrapping it up. One second.",
  sent: "Delivered. I'm telling Manu right now.",
};

const HeroTitle = ({ text }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType === "touch" || !ref.current) return;
    ref.current.querySelectorAll(".hero-char").forEach((c) => {
      const r = c.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = 1 - clamp(Math.hypot(dx, dy) / 240);
      c.style.setProperty("--near", near.toFixed(3));
      c.classList.toggle("hot", near > 0.72);
    });
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.querySelectorAll(".hero-char").forEach((c) => {
      c.style.setProperty("--near", 0);
      c.classList.remove("hot");
    });
  };

  return (
    <h1
      className="hero-title"
      aria-label={text}
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <GooGlyph tone="peach" className="liquid-hero-icon"><PiChatCircleText /></GooGlyph>
      {text.split(" ").map((word, wi) => (
        <span className="hero-word" key={wi} aria-hidden="true">
          {word.split("").map((c, ci) => (
            <span className="hero-char" key={ci} style={{ "--i": wi * 6 + ci }}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

const Wave = ({ energy, level }) => {
  const cv = useRef(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return undefined;
    const ctx = c.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let t = 1.2;
    let amp = 0.12;
    let mx = 0.5;
    let hot = 0;
    let inside = 0;
    let last = performance.now();

    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      for (let k = 0; k < 3; k++) {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        if (k === 0) {
          g.addColorStop(0, "rgba(43,196,168,0.95)");
          g.addColorStop(0.55, "rgba(79,227,200,0.95)");
          g.addColorStop(1, "rgba(214,140,70,0.95)");
        } else if (k === 1) {
          g.addColorStop(0, "rgba(214,140,70,0.0)");
          g.addColorStop(0.5, "rgba(214,140,70,0.6)");
          g.addColorStop(1, "rgba(214,140,70,0.0)");
        } else {
          g.addColorStop(0, "rgba(79,227,200,0.0)");
          g.addColorStop(0.5, "rgba(79,227,200,0.5)");
          g.addColorStop(1, "rgba(79,227,200,0.0)");
        }
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const u = x / w;
          const env = Math.pow(Math.sin(Math.PI * u), 1.1);
          const bump = Math.exp(-Math.pow(u - mx, 2) / 0.012) * hot * 0.6;
          const y =
            mid +
            (Math.sin(u * (9 + k * 3) + t * (1.4 + k * 0.5) + k * 1.7) +
              0.5 * Math.sin(u * (23 - k * 4) - t * (2.1 + k * 0.3))) *
              (h * 0.3) *
              amp *
              (env + bump);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = k === 0 ? 2.6 : 1.4;
        ctx.strokeStyle = g;
        ctx.shadowColor = k === 0 ? "rgba(79,227,200,0.7)" : "transparent";
        ctx.shadowBlur = k === 0 ? 12 : 0;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      const target =
        0.12 +
        Math.min(1.6, energy.current) * 0.45 +
        Math.min(1, (level && level.current) || 0) * 0.9;
      energy.current *= Math.pow(0.12, dt);
      amp += (target - amp) * Math.min(1, dt * 9);
      hot += (inside - hot) * 0.1;
      paint();
    };

    const onMove = (e) => {
      const r = c.getBoundingClientRect();
      mx = (e.clientX - r.left) / Math.max(1, r.width);
      inside = e.clientY > r.top - 80 && e.clientY < r.bottom + 80 ? 1 : 0;
    };

    size();
    if (reduce) {
      paint();
    } else {
      raf = requestAnimationFrame(frame);
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    const onResize = () => {
      size();
      if (reduce) paint();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={cv} className="sg-wave" aria-hidden="true" />;
};

const TopicPicker = ({ topic, onPick }) => (
  <div className="cf-topics" role="group" aria-label="What is this about?">
    {TOPICS.map((t) => {
      const on = topic === t.label;
      return (
        <button
          type="button"
          key={t.label}
          className={`ct-topic cf-topic${on ? " on" : ""}`}
          aria-pressed={on}
          onClick={() => onPick(t)}
        >
          <span className="cf-topic-ico" aria-hidden="true">
            <GooGlyph tone="blue" className="liquid-inline"><t.Icon /></GooGlyph>
          </span>
          <span className="cf-topic-label">{t.label}</span>
          <span className="cf-topic-tick" aria-hidden="true" />
        </button>
      );
    })}
  </div>
);

export const ContactUs = () => {
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });
  const [sent, setSent] = useState(false); // stays until the visitor types again
  const [btnDone, setBtnDone] = useState(false); // flips back to "Send" by itself
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState("");
  const [lastSent, setLastSent] = useState(null); // what was just delivered (the form clears on success)
  const [nova, setNova] = useState(null);
  const [cue, setCue] = useState({ key: "", n: 0 });
  const [bandSeen, setBandSeen] = useState(false);
  const novaTimer = useRef(null);
  const btnTimer = useRef(null);

  const cursorRef = useRef(null);
  const lensRef = useRef(null);
  const stageRef = useRef(null);
  const bandRef = useRef(null);
  const energy = useRef(0); // typing / sending excitement, read by the signal line
  const level = useRef(0); // Nova's real voice level, written by the Nova bar
  const rootRef = useRef(null);

  const ping = (key) => setCue((c) => ({ key, n: c.n + 1 }));

  useEffect(
    () => () => {
      clearTimeout(novaTimer.current);
      clearTimeout(btnTimer.current);
    },
    [],
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    unlockNovaAudio(); // unlock sound inside the click so Nova may talk a few seconds later
    energy.current = 1.6;

    setFormdata((prev) => ({ ...prev, loading: true }));
    ping("sending");

    const who = { name: formData.name, email: formData.email };
    const snapshot = {
      message: formData.message,
      name: formData.name,
      email: formData.email,
      topic,
    };

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: topic ? `Portfolio Contact: ${topic}` : "Portfolio Contact",
      message: formData.message,
    };

    emailjs
      .send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        templateParams,
        contactConfig.YOUR_PUBLIC_KEY,
      )
      .then(
        () => {
          setLastSent(snapshot);
          setSent(true);
          setBtnDone(true);
          setTopic("");
          energy.current = 1.6;
          setFormdata({
            email: "",
            name: "",
            message: "",
            loading: false,
            alertmessage: "Sent. Looking forward to reading your email.",
            variant: "success",
            show: false, // Nova delivers the good news, so no toast
          });

          clearTimeout(btnTimer.current);
          btnTimer.current = setTimeout(() => setBtnDone(false), 2800);

          // the delivery line takes 2.6s to reach "In his inbox"; Nova takes over exactly then
          clearTimeout(novaTimer.current);
          novaTimer.current = setTimeout(() => setNova(who), 2600);
        },
        (error) => {
          ping("error");
          setFormdata((prev) => ({
            ...prev,
            loading: false,
            alertmessage: `Failed to send. ${(error && error.text) || "Please try again."}`,
            variant: "danger",
            show: true,
          }));
        },
      );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSent(false);
    setBtnDone(false);
    energy.current = Math.min(1.6, energy.current + 0.5);
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const pickTopic = (t) => {
    setSent(false);
    setBtnDone(false);
    energy.current = Math.min(1.6, energy.current + 0.8);
    const untouched = (msg) =>
      msg.trim() === "" || TOPICS.some((x) => x.starter.trim() === msg.trim());

    if (topic === t.label) {
      setTopic("");
      setFormdata((prev) =>
        untouched(prev.message) ? { ...prev, message: "" } : prev,
      );
      return;
    }
    setTopic(t.label);
    ping(`topic:${t.label}`);
    setFormdata((prev) =>
      untouched(prev.message) ? { ...prev, message: t.starter } : prev,
    );
  };

  /* Nova's voice level -> --lvl on the page root, so the availability dot can pulse with her */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    let raf = 0;
    let last = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = Math.round(clamp(level.current || 0) * 20) / 20;
      if (v === last) return;
      last = v;
      root.style.setProperty("--lvl", v.toFixed(2));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!formData.show) return undefined;
    const t = setTimeout(
      () => setFormdata((prev) => ({ ...prev, show: false })),
      7000,
    );
    return () => clearTimeout(t);
  }, [formData.show, formData.alertmessage]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactConfig.YOUR_EMAIL);
      setCopied(true);
      ping("copy");
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      window.location.href = `mailto:${contactConfig.YOUR_EMAIL}`;
    }
  };

  /* cursor dot + trailing liquid-glass lens + parallax on the stage (desktop only) */
  useEffect(() => {
    const el = cursorRef.current;
    const lens = lensRef.current;
    const stage = stageRef.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!el || reduce || !fine) return undefined;

    let tx = -100,
      ty = -100,
      x = tx,
      y = ty,
      lx = tx,
      ly = ty;
    let tpx = 0,
      tpy = 0,
      px = 0,
      py = 0;
    let raf = 0;
    let running = false;

    const step = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      lx += (tx - lx) * 0.09;
      ly += (ty - ly) * 0.09;
      px += (tpx - px) * 0.06;
      py += (tpy - py) * 0.06;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (lens)
        lens.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
      if (stage) {
        stage.style.setProperty("--px", px.toFixed(3));
        stage.style.setProperty("--py", py.toFixed(3));
      }
      const moving =
        Math.abs(tx - x) > 0.3 ||
        Math.abs(ty - y) > 0.3 ||
        Math.abs(tx - lx) > 0.3 ||
        Math.abs(ty - ly) > 0.3 ||
        Math.abs(tpx - px) > 0.002 ||
        Math.abs(tpy - py) > 0.002;
      if (moving) raf = requestAnimationFrame(step);
      else running = false;
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      tpx = (e.clientX / window.innerWidth) * 2 - 1;
      tpy = (e.clientY / window.innerHeight) * 2 - 1;
      el.classList.add("on");
      if (lens) lens.classList.add("on");
      const big =
        e.target.closest &&
        e.target.closest(
          ".ct-field, .ct-copy, .ct-send, .ct-mail, .hero-title, .ct-topic, .nv-ct-b, .nv-ct-face, .sg-dock",
        );
      el.classList.toggle("big", !!big);
      if (lens) lens.classList.toggle("big", !!big);
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };
    const onOut = (e) => {
      if (!e.relatedTarget) {
        el.classList.remove("on");
        if (lens) lens.classList.remove("on");
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    let raf = 0;
    const paint = () => {
      raf = 0;
      stage.style.setProperty("--sy", window.scrollY.toFixed(0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* the live preview band: when it scrolls out of view, a slim dock keeps the delivery line on screen */
  useEffect(() => {
    const el = bandRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => setBandSeen(e.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const spot = (e) => {
    e.currentTarget.style.setProperty("--sx", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--sy2", `${e.clientY}px`);
  };

  const onGlassMove = (e) => {
    const t = e.target;
    if (!t.closest) return;
    const g = t.closest(".ct-glass");
    const calm =
      e.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    e.currentTarget.querySelectorAll(".ct-glass").forEach((p) => {
      if (p === g && !calm) {
        const amount = Number(p.dataset.tilt) || 2.4;
        const r = p.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        p.style.setProperty("--rx", `${(-ny * amount).toFixed(2)}deg`);
        p.style.setProperty("--ry", `${(nx * amount).toFixed(2)}deg`);
      } else {
        p.style.setProperty("--rx", "0deg");
        p.style.setProperty("--ry", "0deg");
      }
    });

    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--gx", `${e.clientX - r.left}px`);
    g.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  const onGlassLeave = (e) => {
    e.currentTarget.querySelectorAll(".ct-glass").forEach((p) => {
      p.style.setProperty("--rx", "0deg");
      p.style.setProperty("--ry", "0deg");
    });
  };

  const onBtnMove = (e) => {
    if (e.pointerType === "touch") return;
    const b = e.currentTarget;
    const r = b.getBoundingClientRect();
    b.style.setProperty(
      "--bx",
      `${((e.clientX - (r.left + r.width / 2)) * 0.16).toFixed(1)}px`,
    );
    b.style.setProperty(
      "--by",
      `${((e.clientY - (r.top + r.height / 2)) * 0.26).toFixed(1)}px`,
    );
  };
  const onBtnLeave = (e) => {
    e.currentTarget.style.setProperty("--bx", "0px");
    e.currentTarget.style.setProperty("--by", "0px");
  };

  const filled = !!(formData.name || formData.email || formData.message);
  const phase = formData.loading
    ? "sending"
    : sent
      ? "sent"
      : filled
        ? "draft"
        : "idle";
  const btnState = formData.loading ? "is-loading" : btnDone ? "is-sent" : "";
  const view =
    phase === "sent" && lastSent
      ? lastSent
      : {
          message: formData.message,
          name: formData.name,
          email: formData.email,
          topic,
        };
  const dockOn = !bandSeen && phase !== "idle";
  const meter = clamp(formData.message.length / 280).toFixed(3);

  return (
    <HelmetProvider>
      <div
        className="ct-root ct-signal"
        ref={rootRef}
        data-phase={phase}
        onPointerMove={spot}
      >
        <div className="ct-cursor" ref={cursorRef} aria-hidden="true">
          <span />
        </div>
        <div className="ct-lens" ref={lensRef} aria-hidden="true" />

        <div className="sg-stage" ref={stageRef} aria-hidden="true">
          <i className="sg-blob b1" />
          <i className="sg-blob b2" />
          <i className="sg-blob b3" />
          <i className="sg-dots" />
          <i className="sg-rings" />
        </div>

        <Container
          className="ct-page"
          onPointerMove={onGlassMove}
          onPointerLeave={onGlassLeave}
        >
          <Helmet>
            <meta charSet="utf-8" />
            <title>{meta.title} | Contact</title>
            <meta name="description" content={meta.description} />
          </Helmet>

          <div className="cf-topbar">
            <div className="cf-brand">
              <span className="cf-mark" aria-hidden="true">MB</span>
              <span className="cf-brand-copy">
                <b>Signal Desk</b>
                <small>{CONTACT_DECK.code}</small>
              </span>
            </div>
            <span className="cf-topbar-note">{CONTACT_DECK.edition}</span>
          </div>

          <header className="sg-head">
            <p className="sg-eyebrow">
              <i aria-hidden="true" />
              Open channel
            </p>
            <HeroTitle text="Let’s talk." />
            <div className="cf-wave-frame">
              <span className="cf-wave-label" aria-hidden="true">
                {CONTACT_DECK.signalLabel}
              </span>
              <Wave energy={energy} level={level} />
            </div>
            <div className="cf-lede-row">
              <p className="sg-lede">
                Pick a channel, write your note, and watch it travel. The line
                above moves with your typing, and with Nova&rsquo;s voice.
              </p>
              <span className="cf-availability">
                <i aria-hidden="true" />
                {CONTACT_DECK.availability}
              </span>
            </div>
          </header>

          <section className="cf-deck" aria-label="Contact dashboard">
            <article className="cf-widget cf-widget--lead">
              <span className="cf-k"><GooGlyph tone="lime"><PiEnvelopeSimple /></GooGlyph>{CONTACT_DECK.deskCode}</span>
              <strong>{CONTACT_DECK.deskNote}</strong>
              <small>{CONTACT_DECK.ledeNote}</small>
            </article>
            <article className="cf-widget">
              <span className="cf-k"><GooGlyph tone="violet"><PiBroadcast /></GooGlyph>{CONTACT_DECK.channelCode}</span>
              <strong>{topic || "Open line"}</strong>
              <small>{CONTACT_DECK.channelNote}</small>
            </article>
            <article className="cf-widget" style={{ "--fill": meter }}>
              <span className="cf-k"><GooGlyph tone="blue"><PiTextAa /></GooGlyph>{CONTACT_DECK.messageCode}</span>
              <strong>
                {formData.message.length}
                <em className="cf-of"> chars</em>
              </strong>
              <i className="cf-meter" aria-hidden="true" />
              <small>{CONTACT_DECK.messageNote}</small>
            </article>
            <article className="cf-widget cf-widget--status" data-phase={phase}>
              <span className="cf-k"><GooGlyph tone="peach"><PiPulse /></GooGlyph>{CONTACT_DECK.statusCode}</span>
              <strong aria-live="polite">
                <i className="cf-state" aria-hidden="true" />
                {PHASE_LABEL[phase]}
              </strong>
              <small>{CONTACT_DECK.statusNote}</small>
            </article>
          </section>

          {/* Nova hosts the page; she goes quiet once the full-screen Nova opens */}
          <NovaContact cue={cue} hush={!!nova} levelRef={level} />

          <div className="sg-grid">
            {/* 01: channel + direct line */}
            <section
              className="ct-glass sg-card sg-channel"
              data-tilt="2.4"
              aria-label="Channel and direct email"
            >
              <h3 className="sg-h">
                <span className="sg-step" aria-hidden="true">
                  01
                </span>
                Choose a channel
              </h3>
              <TopicPicker topic={topic} onPick={pickTopic} />

              <div className="sg-direct">
                <p className="sg-kicker">Or go direct</p>
                <address className="ct-address">
                  <a
                    className="ct-mail"
                    href={`mailto:${contactConfig.YOUR_EMAIL}`}
                  >
                    <PiEnvelopeSimple aria-hidden="true" /> {contactConfig.YOUR_EMAIL}
                  </a>
                </address>
                <button
                  type="button"
                  className={`ct-copy ${copied ? "is-copied" : ""}`}
                  onClick={copyEmail}
                  aria-live="polite"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {copied ? (
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    ) : (
                      <>
                        <rect x="9" y="9" width="11" height="11" rx="3" />
                        <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                      </>
                    )}
                  </svg>
                  <span>{copied ? "Copied" : "Copy email"}</span>
                </button>
                <p className="ct-note">{contactConfig.description}</p>
              </div>
            </section>

            {/* 02: the form */}
            <section
              className="ct-glass sg-card sg-form"
              data-tilt="0.9"
              aria-label="Write your message"
            >
              <div className="sg-form-top">
                <h3 className="sg-h">
                  <span className="sg-step" aria-hidden="true">
                    02
                  </span>
                  Write it here
                </h3>
                <span className={`sg-chan${topic ? " on" : ""}`}>
                  {topic ? `Channel: ${topic}` : "No channel yet"}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="contact__form">
                <div className="sg-two">
                  <div className="ct-field">
                    <input
                      className="form-control"
                      id="ct-name"
                      name="name"
                      placeholder=" "
                      value={formData.name}
                      type="text"
                      autoComplete="name"
                      required
                      onChange={handleChange}
                      onFocus={() => ping("field:name")}
                    />
                    <label htmlFor="ct-name">Name</label>
                    <PiUser className="ct-fi" aria-hidden="true" />
                  </div>

                  <div className="ct-field">
                    <input
                      className="form-control"
                      id="ct-email"
                      name="email"
                      placeholder=" "
                      type="email"
                      value={formData.email}
                      autoComplete="email"
                      required
                      onChange={handleChange}
                      onFocus={() => ping("field:email")}
                    />
                    <label htmlFor="ct-email">Email</label>
                    <PiEnvelopeSimple className="ct-fi" aria-hidden="true" />
                  </div>
                </div>

                <div className="ct-field ct-field-area">
                  <textarea
                    className="form-control"
                    id="ct-message"
                    name="message"
                    placeholder=" "
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => ping("field:message")}
                    required
                  ></textarea>
                  <label htmlFor="ct-message">Message</label>
                  <PiChatCircleText className="ct-fi top" aria-hidden="true" />
                  {formData.message.length > 0 && (
                    <span
                      className="ct-count"
                      style={{ "--fill": meter }}
                      aria-hidden="true"
                    >
                      <b>{formData.message.length}</b>
                    </span>
                  )}
                </div>

                <button
                  className={`ct-send ${btnState}`}
                  type="submit"
                  disabled={formData.loading}
                  onPointerMove={onBtnMove}
                  onPointerLeave={onBtnLeave}
                >
                  <span className="ct-send-label">
                    {formData.loading
                      ? "Sending"
                      : btnDone
                        ? "Sent"
                        : "Send it"}
                  </span>
                  <svg
                    className="ct-send-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {btnDone && !formData.loading ? (
                      <path className="ct-tick" d="M5 12.5l4.5 4.5L19 7.5" />
                    ) : (
                      <path d="M4 12L20 4l-5 16-3.5-6.5L4 12z" />
                    )}
                  </svg>
                </button>
              </form>
            </section>
          </div>

          {/* 03: the live transmission, a chat preview and the delivery line */}
          <section
            className="ct-glass sg-card sg-band"
            ref={bandRef}
            data-tilt="1.2"
            aria-label="Live delivery preview"
          >
            <div className="sg-chat">
              <header className="sg-chat-head" aria-hidden="true">
                <span className="sg-av">MB</span>
                <div>
                  <b>Manu Bharadwaj</b>
                  <small>
                    {view.topic ? `Channel · ${view.topic}` : "Direct line"}
                  </small>
                </div>
                <span className={`sg-chip is-${phase}`}>
                  {PHASE_LABEL[phase]}
                </span>
              </header>

              <div className="sg-msgs" aria-hidden="true">
                <div
                  className={`sg-bub sg-out${view.message ? " has-ink" : ""}${phase === "sent" ? " is-away" : ""}`}
                >
                  {view.message || "Your words land here as you write them."}
                </div>
                <p className="sg-meta">
                  {view.name || "Your name"} <i>·</i>{" "}
                  {view.email || "you@email.com"}
                  {phase === "sent" && <em> ✓ Delivered</em>}
                </p>
                <div className="sg-bub sg-in">
                  <span className="sg-who">Nova</span>
                  {NOVA_SAYS[phase]}
                  {phase === "draft" && (
                    <span className="sg-typing">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </div>
              </div>
            </div>

            <ol className="sg-pipe" aria-label="Delivery progress">
              {STEPS.map((s, i) => (
                <li
                  key={s.t}
                  style={{
                    "--dl": NODE_DELAY[i],
                    "--sd": SEG_DELAY[i] || "0s",
                  }}
                >
                  <span className="sg-pn">{i + 1}</span>
                  <div>
                    <b>{s.t}</b>
                    <small>{s.d}</small>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Container>

        {/* a slim dock that follows you while the preview is off screen */}
        <button
          type="button"
          className={`sg-dock${dockOn ? " on" : ""}`}
          onClick={() =>
            bandRef.current &&
            bandRef.current.scrollIntoView({
              behavior: "smooth",
              block: "center",
            })
          }
          tabIndex={dockOn ? 0 : -1}
          aria-hidden={!dockOn}
          aria-label="Show the live delivery preview"
        >
          <i className="sg-dock-dot" aria-hidden="true" />
          <span className="sg-dock-txt">
            <b>{PHASE_LABEL[phase]}</b>
            {view.message ? ` · ${view.message}` : ""}
          </span>
          <span className="sg-dock-rail" aria-hidden="true">
            <i className="d" style={{ "--dl": NODE_DELAY[0] }} />
            <i className="s" style={{ "--sd": SEG_DELAY[0] }} />
            <i className="d" style={{ "--dl": NODE_DELAY[1] }} />
            <i className="s" style={{ "--sd": SEG_DELAY[1] }} />
            <i className="d" style={{ "--dl": NODE_DELAY[2] }} />
          </span>
          <PiArrowUpRight aria-hidden="true" />
        </button>

        {formData.show && (
          <div
            className={`ct-toast ${formData.variant}`}
            role={formData.variant === "danger" ? "alert" : "status"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {formData.variant === "danger" ? (
                <path d="M12 7v6M12 17v.01" />
              ) : (
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              )}
            </svg>
            <p>{formData.alertmessage}</p>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setFormdata((prev) => ({ ...prev, show: false }))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        )}

        {/* Nova: shows up full screen once a message has been sent */}
        {nova && (
          <Nova
            onClose={() => setNova(null)}
            name={nova.name}
            topic={lastSent && lastSent.topic}
            message={lastSent && lastSent.message}
          />
        )}
      </div>

      <div className={formData.loading ? "loading-bar" : "d-none"}></div>
    </HelmetProvider>
  );
};
