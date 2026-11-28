"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/** Portrait with mouse-parallax (desktop pointers only, never for reduced-motion users). */
export default function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const leave = () => { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, []);
  return (
    <div className="hero-art" ref={ref}>
      <div className="portrait-frame">
        <Image src="/profile.png" alt="Portrait of Abida Afrin" width={500} height={500} priority
               sizes="(max-width: 700px) 275px, 355px" />
      </div>
      <div className="float-card">
        <span className="float-icon" aria-hidden="true">✦</span>
        <div><strong>Developer &amp; Researcher</strong><small>Building with purpose</small></div>
      </div>
      <div className="decor decor-one" aria-hidden="true" />
      <div className="decor decor-two" aria-hidden="true" />
    </div>
  );
}
