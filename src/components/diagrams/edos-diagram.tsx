import { DIAGRAM_WIDTH, DiagramFrame } from "./frame";

/*
 * Edos: a transcript drawn as a row of ticks. The blue ticks are the main
 * ideas, and the arcs join ideas that relate across the whole transcript.
 * Below, the dashed lines put the ideas in a new order, one per slide.
 */

const BASELINE = 190;
const LEFT = 48;
const RIGHT = 552;
const TICK_COUNT = 72;
const IDEA_HEIGHT = 40;

/** The ticks that stand for the main ideas. */
const IDEAS = [6, 19, 33, 47, 61];
/** Pairs of related ideas, as positions in IDEAS. */
const LINKS: [number, number][] = [
  [0, 1],
  [1, 3],
  [2, 4],
  [0, 4],
  [3, 4],
];
/** The idea on each slide, in slide order, as positions in IDEAS. */
const SLIDE_IDEAS = [2, 0, 3, 1, 4];

const SLIDE_WIDTH = 60;
const SLIDE_HEIGHT = 76;
const SLIDE_GAP = 16;
const SLIDE_TOP = 288;
const SLIDES_LEFT = (DIAGRAM_WIDTH - (SLIDE_IDEAS.length * (SLIDE_WIDTH + SLIDE_GAP) - SLIDE_GAP)) / 2;

/** Tick heights from a fixed seed, so the drawing is the same on every render. */
const TICK_HEIGHTS = (() => {
  let seed = 11;
  return Array.from({ length: TICK_COUNT }, () => {
    seed = (seed * 16807) % 2147483647;
    return 6 + (seed % 21);
  });
})();

function tickX(index: number) {
  return LEFT + (index * (RIGHT - LEFT)) / (TICK_COUNT - 1);
}

function slideX(position: number) {
  return SLIDES_LEFT + position * (SLIDE_WIDTH + SLIDE_GAP);
}

export function EdosDiagram() {
  const arcY = BASELINE - IDEA_HEIGHT / 2 - 6;

  return (
    <DiagramFrame>
      {/* The transcript */}
      {TICK_HEIGHTS.map((height, index) =>
        IDEAS.includes(index) ? null : (
          <line
            key={index}
            x1={tickX(index)}
            x2={tickX(index)}
            y1={BASELINE - height / 2}
            y2={BASELINE + height / 2}
            className="stroke-stone"
          />
        ),
      )}

      {/* The relations between ideas */}
      {LINKS.map(([from, to]) => {
        const x1 = tickX(IDEAS[from]);
        const x2 = tickX(IDEAS[to]);
        const rx = (x2 - x1) / 2;
        const ry = Math.min(rx * 0.62, 118);
        return (
          <path key={`${from}-${to}`} d={`M ${x1} ${arcY} A ${rx} ${ry} 0 0 1 ${x2} ${arcY}`} className="stroke-mark" />
        );
      })}

      {/* The main ideas */}
      {IDEAS.map((index) => (
        <line
          key={index}
          x1={tickX(index)}
          x2={tickX(index)}
          y1={BASELINE - IDEA_HEIGHT / 2}
          y2={BASELINE + IDEA_HEIGHT / 2}
          strokeWidth={1.5}
          className="stroke-mark"
        />
      ))}

      {/* Each slide takes one idea, in the order of the story */}
      {SLIDE_IDEAS.map((idea, position) => (
        <line
          key={`leader-${position}`}
          x1={tickX(IDEAS[idea])}
          y1={BASELINE + IDEA_HEIGHT / 2 + 6}
          x2={slideX(position) + SLIDE_WIDTH / 2}
          y2={SLIDE_TOP - 6}
          strokeDasharray="2 4"
          className="stroke-stone"
        />
      ))}

      {SLIDE_IDEAS.map((_, position) => {
        const x = slideX(position);
        return (
          <g key={`slide-${position}`}>
            <rect x={x} y={SLIDE_TOP} width={SLIDE_WIDTH} height={SLIDE_HEIGHT} className="fill-plate stroke-ink" />
            {[36, 30, 20].map((width, line) => (
              <line
                key={line}
                x1={x + 10}
                x2={x + 10 + width}
                y1={SLIDE_TOP + 18 + line * 9}
                y2={SLIDE_TOP + 18 + line * 9}
                className="stroke-ink"
              />
            ))}
            <line
              x1={x + 10}
              x2={x + 18}
              y1={SLIDE_TOP + SLIDE_HEIGHT - 12}
              y2={SLIDE_TOP + SLIDE_HEIGHT - 12}
              className="stroke-stone"
            />
          </g>
        );
      })}
    </DiagramFrame>
  );
}
