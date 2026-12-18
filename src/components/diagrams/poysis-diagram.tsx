import { DiagramFrame } from "./frame";

/*
 * Poysis: a column of source documents on the left and an answer on the
 * right. Each blue marker in the answer leads back to the source it cites.
 */

const DOC_X = 84;
const DOC_WIDTH = 52;
const DOC_HEIGHT = 64;
const DOC_TOPS = [52, 124, 196, 268];
const DOC_LINES = [32, 26, 34, 20, 28];

const ANSWER_X = 316;
const ANSWER_TOP = 140;
const LINE_STEP = 20;
/** Line lengths of the answer. Zero is the break between paragraphs. */
const ANSWER_LINES = [208, 196, 208, 140, 0, 208, 180, 112];

/** Pairs of [answer line, source document] for each citation. */
const CITATIONS: [number, number][] = [
  [0, 0],
  [3, 2],
  [6, 3],
];

export function PoysisDiagram() {
  const markerX = ANSWER_X - 18;

  return (
    <DiagramFrame>
      {/* The sources */}
      {DOC_TOPS.map((top, doc) => {
        const cited = CITATIONS.some(([, source]) => source === doc);
        return (
          <g key={top}>
            <rect
              x={DOC_X}
              y={top}
              width={DOC_WIDTH}
              height={DOC_HEIGHT}
              className={cited ? "fill-plate stroke-mark" : "fill-plate stroke-ink"}
            />
            {DOC_LINES.map((width, line) => (
              <line
                key={line}
                x1={DOC_X + 9}
                x2={DOC_X + 9 + width}
                y1={top + 14 + line * 9}
                y2={top + 14 + line * 9}
                className="stroke-stone"
              />
            ))}
          </g>
        );
      })}

      {/* The question */}
      <circle cx={markerX} cy={96} r={3} className="fill-ink" />
      <line x1={ANSWER_X} x2={ANSWER_X + 150} y1={96} y2={96} strokeWidth={2} className="stroke-ink" />

      {/* The answer */}
      {ANSWER_LINES.map((width, line) =>
        width === 0 ? null : (
          <line
            key={line}
            x1={ANSWER_X}
            x2={ANSWER_X + width}
            y1={ANSWER_TOP + line * LINE_STEP}
            y2={ANSWER_TOP + line * LINE_STEP}
            className="stroke-ink"
          />
        ),
      )}

      {/* The citations */}
      {CITATIONS.map(([line, doc]) => {
        const y = ANSWER_TOP + line * LINE_STEP;
        const docY = DOC_TOPS[doc] + DOC_HEIGHT / 2;
        const docRight = DOC_X + DOC_WIDTH + 6;
        return (
          <g key={line}>
            <path
              d={`M ${markerX - 6} ${y} C ${markerX - 70} ${y}, ${docRight + 70} ${docY}, ${docRight} ${docY}`}
              className="stroke-mark"
            />
            <circle cx={markerX} cy={y} r={3.5} className="fill-mark" />
          </g>
        );
      })}
    </DiagramFrame>
  );
}
