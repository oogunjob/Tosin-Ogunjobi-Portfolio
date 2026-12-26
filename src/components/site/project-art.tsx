/** Small looping illustrations for the two featured projects. */
export function OdysseyArt() {
  const path = "M20 150 C 90 150, 80 60, 160 60 S 230 140, 300 120 S 370 30, 460 40";
  return (
    <svg viewBox="0 0 480 180" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <path d={path} className="trail" />
      <path d={path} className="trail-walk" pathLength={1} />
      {[[20, 150], [160, 60], [300, 120], [460, 40]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" className="stop" />
      ))}
      <circle r="6" className="walker" style={{ offsetPath: `path("${path}")` }} />
    </svg>
  );
}

export function HrznArt() {
  return (
    <svg viewBox="0 0 480 180" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs>
        <clipPath id="sky"><rect width="480" height="120" /></clipPath>
      </defs>
      <g clipPath="url(#sky)">
        <circle cx="340" cy="120" r="72" className="sun" />
      </g>
      <line x1="0" x2="480" y1="120" y2="120" className="horizon" />
      {[132, 144, 156, 168].map((y, i) => (
        <line key={y} x1={262 + i * 18} x2={418 - i * 18} y1={y} y2={y} className="glint" style={{ animationDelay: `${i * -0.7}s` }} />
      ))}
    </svg>
  );
}
