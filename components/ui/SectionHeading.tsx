export function SectionHeading({ number, children }: { number: string; children: string }) {
  return (
    <h2 className="chapter mono-meta">
      <span className="chapter-num">Chapter {number}</span>
      {children}
    </h2>
  );
}
