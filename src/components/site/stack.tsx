import { DATA } from "@/data/resume";

export function Stack() {
  const half = Math.ceil(DATA.skills.length / 2);
  const rows = [DATA.skills.slice(0, half), DATA.skills.slice(half)];
  return (
    <div className="stack">
      {rows.map((row, r) => (
        <div className="belt" key={r}>
          {/* The copies make the loop seamless; only the first is read aloud. */}
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0}>
              {row.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
