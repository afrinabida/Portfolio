"use client";
import { useEffect, useRef, useState } from "react";

/** Top reading-progress bar + floating back-to-top button. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.current?.style.setProperty("--p", (h > 0 ? window.scrollY / h : 0).toFixed(4));
        setShow(window.scrollY > 700);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <a href="#home" className={"to-top" + (show ? " show" : "")} aria-label="Back to top" tabIndex={show ? 0 : -1}>↑</a>
    </>
  );
}
