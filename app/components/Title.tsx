import { Fragment, type CSSProperties } from "react";

/** Section heading whose words slide up out of a mask, one after another, when the parent .reveal enters view. */
export default function Title({ lead, accent, as: Tag = "h2", className = "section-title" }:
  { lead: string; accent: string; as?: "h1" | "h2"; className?: string }) {
  const words = [...lead.split(" ").map((w) => ({ w, em: false })), ...accent.split(" ").map((w) => ({ w, em: true }))];
  return (
    <Tag className={className + " split"} aria-label={`${lead} ${accent}`}>
      {words.map(({ w, em }, i) => (
        <Fragment key={i}>
          <span className="word" aria-hidden="true" style={{ "--w": i } as CSSProperties}>
            <span className={em ? "word-in em" : "word-in"}>{w}</span>
          </span>{i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
