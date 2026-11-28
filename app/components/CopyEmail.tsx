"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      window.location.href = "mailto:" + email;
    }
  }
  return (
    <button className="ghost-btn" onClick={copy} aria-live="polite">
      {done ? "Copied ✓" : "Copy email"}
    </button>
  );
}
