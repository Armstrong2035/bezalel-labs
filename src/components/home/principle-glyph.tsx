import type { Glyph } from "@/content/home";

/*
 * Small drawings for the principles, 120 × 64 units. Blue marks the idea:
 * the target on a measure, the probe through the layers, the knowledge on
 * the page, and the lowest rung that solves the problem.
 */

function Measure() {
  return (
    <>
      <line x1={12} x2={12} y1={14} y2={50} className="stroke-ink" />
      <line x1={76} x2={76} y1={14} y2={50} className="stroke-mark" />
      <line x1={76} x2={108} y1={32} y2={32} strokeDasharray="3 3" className="stroke-stone" />
      <line x1={14} x2={74} y1={32} y2={32} className="stroke-mark" />
      <polyline points="20,28 14,32 20,36" className="stroke-mark" />
      <polyline points="68,28 74,32 68,36" className="stroke-mark" />
    </>
  );
}

function Section() {
  return (
    <>
      {[8, 26, 44].map((y) => (
        <rect key={y} x={12} y={y} width={96} height={12} className="fill-plate stroke-ink" />
      ))}
      <line x1={70} x2={70} y1={14} y2={48} strokeDasharray="3 2" className="stroke-mark" />
      <circle cx={70} cy={50} r={3} className="fill-mark" />
    </>
  );
}

function Record() {
  return (
    <>
      <circle cx={26} cy={32} r={13} className="stroke-ink" />
      <line x1={44} x2={62} y1={32} y2={32} className="stroke-ink" />
      <polyline points="57,28 62,32 57,36" className="stroke-ink" />
      <rect x={70} y={8} width={38} height={48} className="fill-plate stroke-ink" />
      {[18, 26, 34, 42].map((y, index) => (
        <line key={y} x1={76} x2={index === 3 ? 92 : 102} y1={y} y2={y} className="stroke-mark" />
      ))}
    </>
  );
}

function Ladder() {
  const rungs = [52, 42, 32, 22, 12];
  return (
    <>
      <line x1={40} x2={40} y1={4} y2={60} className="stroke-ink" />
      <line x1={80} x2={80} y1={4} y2={60} className="stroke-ink" />
      {rungs.map((y, index) => (
        <line key={y} x1={40} x2={80} y1={y} y2={y} className={index === 1 ? "stroke-mark" : "stroke-stone"} />
      ))}
      <circle cx={92} cy={42} r={3} className="fill-mark" />
    </>
  );
}

export function PrincipleGlyph({ glyph }: { glyph: Glyph }) {
  return (
    <svg
      data-diagram
      viewBox="0 0 120 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-16 w-[7.5rem]"
    >
      {glyph === "measure" ? <Measure /> : null}
      {glyph === "section" ? <Section /> : null}
      {glyph === "record" ? <Record /> : null}
      {glyph === "ladder" ? <Ladder /> : null}
    </svg>
  );
}
