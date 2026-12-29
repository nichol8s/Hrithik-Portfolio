// Interpolate between the two contours of a folded ribbon.
// Closely spaced paths build up the highlights without a blur filter.
function contour(t: number) {
  const bend = Math.sin(t * Math.PI);
  return `M ${340 + 650*t} 1020
    C ${520 + 490*t} ${615 + 210*t} ${1260 + 130*t} ${630 + 110*t} ${1100 + 240*t - 120*bend} ${390 + 110*t}
    C ${970 + 340*t - 180*bend} ${195 - 60*t} ${740 + 450*t} ${330 - 120*t} ${880 + 550*t} ${110 - 210*t}
    S 1460 -180 1700 -260`;
}

export function Linework({ gradient = "silver" }: { gradient?: string }) {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden className="linework" fill="none">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#292929" />
          <stop offset=".34" stopColor="#ebe7df" />
          <stop offset=".55" stopColor="#494949" />
          <stop offset=".73" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#222" />
        </linearGradient>
      </defs>
      {Array.from({ length: 116 }, (_, index) => {
        const t = index / 115;
        const hot = index >= 88 && index <= 93;
        return <path key={index} d={contour((1 - Math.cos(t * Math.PI)) / 2)}
          stroke={hot ? "var(--accent)" : `url(#${gradient})`}
          strokeWidth={hot ? 2.6 : 0.9}
          opacity={hot ? 1 : 0.54 + 0.34 * Math.cos(t * 12)} />;
      })}
    </svg>
  );
}
