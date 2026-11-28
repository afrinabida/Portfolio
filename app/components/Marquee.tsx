/** Infinite, seamless technology ticker. The duplicate row is hidden from assistive tech. */
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label="Technologies I use">
      <div className="marquee-track">{row()}{row(true)}</div>
    </div>
  );
}
