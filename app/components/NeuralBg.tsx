"use client";
import { useEffect, useRef } from "react";

/**
 * Soft "neural network" of drifting nodes behind the hero — a nod to the ML research.
 * Draws only while visible and the tab is active; disabled for reduced-motion users and small screens.
 */
export default function NeuralBg() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, visible = true, mx = -9999, my = -9999;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    type N = { x: number; y: number; vx: number; vy: number };
    let nodes: N[] = [];
    const accent = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#75d7cb";
    let color = accent();

    const resize = () => {
      const r = c.getBoundingClientRect();
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const max = 130;
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = n.x - mx, dy = n.y - my, d = Math.hypot(dx, dy);
        if (d < 120 && d > 0) { n.x += (dx / d) * 0.8; n.y += (dy / d) * 0.8; }
      }
      ctx.strokeStyle = color; ctx.fillStyle = color;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < max) {
            ctx.globalAlpha = (1 - d / max) * 0.22;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (visible && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const start = () => { cancelAnimationFrame(raf); if (visible && !document.hidden) raf = requestAnimationFrame(draw); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    const mo = new MutationObserver(() => { color = accent(); });
    const onMove = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -9999; };

    resize(); start();
    io.observe(c);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    c.parentElement?.addEventListener("pointermove", onMove);
    c.parentElement?.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      c.parentElement?.removeEventListener("pointermove", onMove);
      c.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return <canvas ref={ref} className="neural-bg" aria-hidden="true" />;
}
