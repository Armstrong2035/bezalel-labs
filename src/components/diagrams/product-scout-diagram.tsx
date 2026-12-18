import { DiagramFrame } from "./frame";

/*
 * Product Scout: a shopper's need on the left and a store's catalogue on the
 * right. Blue lines lead to the three products that fit. Each match has a
 * second blue line under its name: the reason it fits.
 */

const QUERY_Y = 200;
const QUERY_START = 74;
const QUERY_END = 214;

const ROW_X = 330;
const ROW_TOP = 44;
const ROW_STEP = 42;
const THUMB = 28;
const TEXT_X = ROW_X + THUMB + 14;

/** The width of each product name. */
const NAMES = [150, 120, 170, 140, 110, 160, 130, 150];

/** Pairs of [catalogue row, width of the reason line] for each match. */
const MATCHES: [number, number][] = [
  [1, 120],
  [4, 140],
  [6, 100],
];

export function ProductScoutDiagram() {
  const fanX = QUERY_END + 8;
  const markerX = ROW_X - 8;

  return (
    <DiagramFrame>
      {/* The shopper's need, in their own words */}
      <circle cx={QUERY_START - 18} cy={QUERY_Y} r={3} className="fill-ink" />
      <line x1={QUERY_START} x2={QUERY_END} y1={QUERY_Y} y2={QUERY_Y} strokeWidth={2} className="stroke-ink" />

      {/* The catalogue */}
      {NAMES.map((width, row) => {
        const top = ROW_TOP + row * ROW_STEP;
        const match = MATCHES.find(([matchRow]) => matchRow === row);
        return (
          <g key={row}>
            <rect
              x={ROW_X}
              y={top}
              width={THUMB}
              height={THUMB}
              className={match ? "fill-plate stroke-mark" : "fill-plate stroke-stone"}
            />
            <line
              x1={TEXT_X}
              x2={TEXT_X + width}
              y1={top + 9}
              y2={top + 9}
              className={match ? "stroke-ink" : "stroke-stone"}
            />
            {match ? (
              <line
                x1={TEXT_X}
                x2={TEXT_X + match[1]}
                y1={top + 20}
                y2={top + 20}
                className="stroke-mark"
              />
            ) : null}
          </g>
        );
      })}

      {/* The matches */}
      {MATCHES.map(([row]) => {
        const y = ROW_TOP + row * ROW_STEP + THUMB / 2;
        return (
          <g key={row}>
            <path
              d={`M ${fanX} ${QUERY_Y} C ${fanX + 50} ${QUERY_Y}, ${markerX - 50} ${y}, ${markerX - 5} ${y}`}
              className="stroke-mark"
            />
            <circle cx={markerX} cy={y} r={3.5} className="fill-mark" />
          </g>
        );
      })}
    </DiagramFrame>
  );
}
