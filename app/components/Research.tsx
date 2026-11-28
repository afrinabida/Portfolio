"use client";
import { useState, type CSSProperties } from "react";
import type { Paper } from "../data";

const filters = ["All", "Published", "Accepted", "Presented"] as const;
const LIMIT = 6;

/** Filterable, expandable publication list. Rows re-animate in when the filter changes. */
export default function Research({ papers }: { papers: Paper[] }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [all, setAll] = useState(false);
  const list = f === "All" ? papers : papers.filter((p) => p.status === f);
  const shown = all ? list : list.slice(0, LIMIT);
  const count = (s: string) => (s === "All" ? papers.length : papers.filter((p) => p.status === s).length);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter research by status">
        {filters.map((s) => (
          <button key={s} className={f === s ? "selected" : ""} aria-pressed={f === s} data-status={s}
                  onClick={() => { setF(s); setAll(false); }}>
            {s}<span className="count">{count(s)}</span>
          </button>
        ))}
      </div>
      <ol className="research-list" key={f + all} aria-live="polite">
        {shown.map((r, i) => (
          <li className="research-item" style={{ "--i": i } as CSSProperties} key={r.title}>
            <span className="research-no">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>
                {r.link ? (
                  <a href={r.link} target="_blank" rel="noreferrer noopener">
                    {r.title} <span aria-hidden="true" className="ext">↗</span><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : r.title}
              </h3>
              <p>
                {r.venue}{r.publisher && <> · <span className="publisher">{r.publisher}</span></>}
                {r.firstAuthor && <span className="first-author">First author</span>}
              </p>
            </div>
            <span className="research-status" data-status={r.status}>{r.status}</span>
          </li>
        ))}
      </ol>
      {list.length > LIMIT && (
        <button className="ghost-btn more-btn" onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${list.length} papers`} <span aria-hidden="true" className={all ? "chev up" : "chev"}>↓</span>
        </button>
      )}
    </>
  );
}
