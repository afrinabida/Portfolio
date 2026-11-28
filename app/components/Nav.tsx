"use client";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";

const links = ["About", "Experience", "Projects", "Research", "Skills", "Education", "Contact"];
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Nav({ cv, view }: { cv: string; view: string }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const ids = ["home", ...links.map((l) => l.toLowerCase())];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "home" ? "" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);

  // Sliding highlight pill that glides to the active link (desktop layout).
  useIso(() => {
    const place = () => {
      const p = pill.current, nav = navRef.current;
      if (!p || !nav) return;
      const a = nav.querySelector<HTMLElement>("a.active");
      if (!a || getComputedStyle(nav).flexDirection === "column") { p.style.opacity = "0"; return; }
      p.style.opacity = "1";
      p.style.width = a.offsetWidth + "px";
      p.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  function toggleTheme(e: MouseEvent<HTMLButtonElement>) {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      setTheme(next);
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
    };
    const d = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!d.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    // Circular "ink spill" reveal of the new theme, starting from the toggle button.
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    d.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  }

  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="wrap nav-inner">
        <a className="logo" href="#home"><span className="logo-mark">A.</span> Abida Afrin</a>
        <nav id="primary-nav" ref={navRef} className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <span className="nav-pill" ref={pill} aria-hidden="true" />
          {links.map((s) => {
            const id = s.toLowerCase();
            return (
              <a key={s} href={"#" + id} onClick={() => setOpen(false)}
                 aria-current={active === id ? "true" : undefined} className={active === id ? "active" : ""}>
                {s}
              </a>
            );
          })}
          <a className="menu-cv" href={cv} download="Abida_Afrin_CV.pdf" onClick={() => setOpen(false)}>Download CV ↓</a>
          <a className="menu-cv alt" href={view} target="_blank" rel="noreferrer noopener" onClick={() => setOpen(false)}>View CV ↗</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn theme-btn" onClick={toggleTheme}
                  aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            <span key={theme} className="theme-icon">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
          <a className="nav-cta" href={cv} download="Abida_Afrin_CV.pdf">Download CV ↓</a>
          <button className={"icon-btn hamburger" + (open ? " is-open" : "")} aria-label="Toggle menu" aria-expanded={open}
                  aria-controls="primary-nav" onClick={() => setOpen(!open)}>
            <span className="bars" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
