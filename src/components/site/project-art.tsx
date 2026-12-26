/** Small looping illustrations for the featured projects. */
export function CompassArt() {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="dial">
        {Array.from({ length: 48 }, (_, i) => (
          <line
            key={i}
            x1="240"
            x2="240"
            y1="26"
            y2={i % 12 === 0 ? 50 : i % 4 === 0 ? 42 : 35}
            className={i % 12 === 0 ? "tick tick-main" : "tick"}
            transform={`rotate(${i * 7.5} 240 150)`}
          />
        ))}
        <circle cx="240" cy="150" r="84" className="ring" />
      </g>
      <g className="needle">
        <path d="M240 62 L258 150 H222 Z" className="north" />
        <path d="M240 238 L258 150 H222 Z" className="south" />
        <circle cx="240" cy="150" r="7" className="pivot" />
      </g>
    </svg>
  );
}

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
