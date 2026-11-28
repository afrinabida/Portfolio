"use client";
import { useState, type CSSProperties, type MouseEvent } from "react";
import type { Project } from "../data";

const filters = ["All", "Professional", "Academic", "Independent"] as const;

const canTilt = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function onMove(e: MouseEvent<HTMLElement>) {
  if (!canTilt()) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", x * 100 + "%");
  el.style.setProperty("--my", y * 100 + "%");
  el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - 0.5) * 8).toFixed(2)}deg) translateY(-5px)`;
}
const onLeave = (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };

export default function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} className={active === f ? "selected" : ""} aria-pressed={active === f}
                  onClick={() => setActive(f)}>
            {f}
            <span className="count">{f === "All" ? projects.length : projects.filter((p) => p.category === f).length}</span>
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite" key={active}>
        {shown.map((p, i) => (
          <article className="project-card" key={p.name} style={{ "--i": i } as CSSProperties} onMouseMove={onMove} onMouseLeave={onLeave}>
            <div className={"project-visual " + p.color} aria-hidden="true">
              <span className="project-number">{String(i + 1).padStart(2, "0")}</span>
              <span className="project-initial">{p.initial}</span>
              <span className="visual-shape" />
            </div>
            <div className="project-info">
              <p className="project-tag">{p.category} · {p.domain}</p>
              <h3>{p.name}</h3>
              <p className="project-desc">{p.desc}</p>
              <ul className="chips" aria-label="Technologies">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.link ? (
                <a className="project-link" href={p.link} target="_blank" rel="noreferrer noopener">
                  View repository <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <span className="project-link muted">{p.note ?? "Code not public"}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
