      m.y = e.clientY;
      dot.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      root.classList.add("on");
      kick();
    };

    const onOver = (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      const mo = t.closest(MORPH);
      if (t.closest(TEXT)) setMode("text");
      else if (mo) {
        const b = mo.getBoundingClientRect();
        // only small controls get wrapped; anything bigger keeps the normal small ring
        if (b.width > 280 || b.height > 90) setMode("idle");
        else setMode("morph", mo);
      } else setMode("idle");
      kick();
    };

    const onDown = (e) => {
      root.classList.add("is-press");
      if (reduce) return;
      const s = document.createElement("span");
      s.className = "nm-ripple";
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.addEventListener("animationend", () => s.remove());
      rip.appendChild(s);
    };
    const onUp = () => root.classList.remove("is-press");
    const onOut = (e) => {
      if (!e.relatedTarget) root.classList.remove("on");
    };
    const onBlur = () => root.classList.remove("on", "is-press");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerout", onOut);
    window.addEventListener("blur", onBlur);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <div className="nm-root" ref={rootRef} aria-hidden="true">
      <style>{CURSOR_CSS}</style>
      <div className="nm-ripples" ref={ripRef} />
      <div className="nm-ringpos" ref={ringPosRef}>
        <div className="nm-ring" ref={ringRef} />
      </div>
      <div className="nm-dotpos" ref={dotRef}>
        <i className="nm-dot" />
      </div>
    </div>
  );
}

/* ---------- everything that needs to know the current route ---------- */
function Shell() {
  const [ready, finishLoader] = useReady();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {/* One global cursor for every route, including during the loader. */}
      <Cursor />

      {!ready ? (
        <Loader onEnter={finishLoader} />
      ) : (
        <>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <ScrollProgress watch={pathname} />

          {/* One curtain lifts after the loader and on every page change. */}
          <div key={pathname} className="route-curtain" aria-hidden="true" />

          <Headermain />
          <main id="main" tabIndex={-1} key={pathname}>
            <AppRoutes />
          </main>
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Shell />
      <Analytics />
    </Router>
  );
}