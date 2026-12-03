// Logomarca Ascenda: arcos + nome. Usa a cor do texto (currentColor).
const PATHS = [
  "M3 320 L152.07 41.50 Q170 8 187.93 41.50 L337 320",
  "M38 320 L154.18 115.81 Q170 88 185.82 115.81 L302 320",
  "M68 320 L155.99 175.08 Q170 152 184.01 175.08 L272 320",
  "M94 320 L157.34 229.99 Q170 212 182.66 229.99 L246 320",
];

export function Arcos({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="-10 -10 360 340" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
      {PATHS.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export default function Logo({ size = 34 }) {
  return (
    <span className="marca-ascenda">
      <Arcos size={size} />
      <span className="nome">Ascenda</span>
    </span>
  );
}
