"use client";
import { useEffect, useState } from "react";

/** Typewriter that cycles through phrases. Static (first phrase) for reduced-motion users / no JS. */
export default function Typed({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let p = 0, n = phrases[0].length, dir = -1;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const cur = phrases[p];
      n += dir;
      setText(cur.slice(0, n));
      let delay = dir < 0 ? 35 : 70;
      if (dir > 0 && n === cur.length) { dir = -1; delay = 1700; }
      else if (dir < 0 && n === 0) { dir = 1; p = (p + 1) % phrases.length; delay = 260; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, [phrases]);
  return (
    <span className="typed" aria-hidden="true">
      {text}<span className="caret" />
    </span>
  );
}
