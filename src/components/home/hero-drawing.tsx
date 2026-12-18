import Link from "next/link";
import type { CSSProperties } from "react";
import { guide } from "@/content/writing";

/*
 * The opening drawing: a support workflow cut in section, from chapter 5 of
 * the guide. The symptom shows at the interface. A probe goes down to the
 * cause in the data. The drawing draws itself once, in this order: the
 * three layers, the symptom, the probe, then the cause.
 *
 * The drawing area is 720 × 420 units. Text sits in HTML over the drawing,
 * so it stays readable on a phone.
 */

const W = 720;
const H = 420;

const BAND_X = 24;
const BAND_W = 672;
const LAYERS = [
  { name: "Interface", top: 56, height: 80 },
  { name: "Orchestration", top: 168, height: 80 },
  { name: "Data", top: 280, height: 104 },
];

/** Messages at the interface: [x, width]. The third one waits. */
const MESSAGES: [number, number][] = [
  [172, 70],
  [272, 84],
  [400, 92],
  [530, 64],
];
const MESSAGE_TOP = 86;
const MESSAGE_HEIGHT = 34;

const PROBE_X = 446;
const NODE_Y = 214;
const NODES = [206, 320, PROBE_X, 584];

const ROW_X = 140;
const ROW_W = 500;
const ROW_TOP = 300;
const ROW_HEIGHT = 24;
const COLUMNS = [260, 380, 520];
const CAUSE = { x: 380, y: ROW_TOP + ROW_HEIGHT, width: 140, height: ROW_HEIGHT };

const BALLOONS = [
  { n: 1, x: PROBE_X, y: 26, delay: 1100 },
  { n: 2, x: 600, y: 404, delay: 2050 },
];

function at(x: number, y: number): CSSProperties {
  return { left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` };
}

function delay(ms: number): CSSProperties {
  return { animationDelay: `${ms}ms` };
}

export function HeroDrawing() {
  return (
    <figure className="plate">
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg
          data-diagram
          viewBox={`0 0 ${W} ${H}`}
          fill="none"
          aria-hidden="true"
          focusable="false"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="7" className="stroke-rule" />
            </pattern>
          </defs>

          {/* Interface: the messages */}
          <g className="draw-in" style={delay(0)}>
            <rect x={BAND_X} y={LAYERS[0].top} width={BAND_W} height={LAYERS[0].height} className="fill-plate stroke-ink" />
            {MESSAGES.map(([x, width], index) => (
              <g key={x}>
                <rect
                  x={x}
                  y={MESSAGE_TOP}
                  width={width}
                  height={MESSAGE_HEIGHT}
                  className={index === 2 ? "fill-plate stroke-mark" : "fill-plate stroke-ink"}
                />
                <line x1={x + 8} x2={x + width - 14} y1={MESSAGE_TOP + 12} y2={MESSAGE_TOP + 12} className="stroke-stone" />
                <line x1={x + 8} x2={x + width - 30} y1={MESSAGE_TOP + 22} y2={MESSAGE_TOP + 22} className="stroke-stone" />
              </g>
            ))}
          </g>

          {/* Orchestration: the handoffs. The dashed one is the wait for the warehouse. */}
          <g className="draw-in" style={delay(180)}>
            <rect x={BAND_X} y={LAYERS[1].top} width={BAND_W} height={LAYERS[1].height} className="fill-plate stroke-ink" />
            {NODES.slice(1).map((x, index) => (
              <line
                key={x}
                x1={NODES[index] + 6}
                x2={x - 6}
                y1={NODE_Y}
                y2={NODE_Y}
                strokeDasharray={index === 1 ? "4 4" : undefined}
                className="stroke-ink"
              />
            ))}
            {NODES.map((x) => (
              <circle key={x} cx={x} cy={NODE_Y} r={5} className="fill-plate stroke-ink" />
            ))}
          </g>

          {/* Data: the records, cut in section */}
          <g className="draw-in" style={delay(360)}>
            <rect x={BAND_X} y={LAYERS[2].top} width={BAND_W} height={LAYERS[2].height} className="fill-plate stroke-ink" />
            <rect x={BAND_X} y={LAYERS[2].top} width={BAND_W} height={LAYERS[2].height} fill="url(#hatch)" />
            <rect x={ROW_X} y={ROW_TOP} width={ROW_W} height={ROW_HEIGHT * 3} className="fill-plate stroke-ink" />
            {[1, 2].map((row) => (
              <line
                key={row}
                x1={ROW_X}
                x2={ROW_X + ROW_W}
                y1={ROW_TOP + row * ROW_HEIGHT}
                y2={ROW_TOP + row * ROW_HEIGHT}
                className="stroke-stone"
              />
            ))}
            {COLUMNS.map((x) => (
              <line key={x} x1={x} x2={x} y1={ROW_TOP} y2={ROW_TOP + ROW_HEIGHT * 3} className="stroke-stone" />
            ))}
          </g>

          {/* 1: the symptom */}
          <g className="fade-in" style={delay(BALLOONS[0].delay)}>
            <line x1={PROBE_X} x2={PROBE_X} y1={38} y2={MESSAGE_TOP} className="stroke-mark" />
          </g>

          {/* The probe, from the symptom down to the cause */}
          <g className="draw-down" style={delay(1350)}>
            <line
              x1={PROBE_X}
              x2={PROBE_X}
              y1={MESSAGE_TOP + MESSAGE_HEIGHT}
              y2={CAUSE.y - 2}
              strokeDasharray="5 4"
              className="stroke-mark"
            />
            <polyline
              points={`${PROBE_X - 5},${CAUSE.y - 9} ${PROBE_X},${CAUSE.y - 2} ${PROBE_X + 5},${CAUSE.y - 9}`}
              className="stroke-mark"
            />
          </g>

          {/* 2: the cause */}
          <g className="fade-in" style={delay(BALLOONS[1].delay)}>
            <rect x={CAUSE.x} y={CAUSE.y} width={CAUSE.width} height={CAUSE.height} className="stroke-mark" strokeWidth={2} />
            <line x1={CAUSE.x + CAUSE.width} x2={BALLOONS[1].x - 12} y1={CAUSE.y + CAUSE.height} y2={BALLOONS[1].y - 4} className="stroke-mark" />
          </g>
        </svg>

        {LAYERS.map((layer, index) => (
          <span
            key={layer.name}
            aria-hidden="true"
            className="fade-in face-narrow absolute pt-1 pl-2 text-caption sm:pt-1.5 sm:pl-2.5 sm:text-small"
            style={{ ...at(BAND_X, layer.top), ...delay(200 + index * 180) }}
          >
            {layer.name}
          </span>
        ))}

        {BALLOONS.map((balloon) => (
          <span
            key={balloon.n}
            aria-hidden="true"
            className="fade-in face-note absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-mark bg-plate text-caption not-italic"
            style={{ ...at(balloon.x, balloon.y), ...delay(balloon.delay) }}
          >
            {balloon.n}
          </span>
        ))}
      </div>

      <figcaption className="border-t border-ink bg-plate">
        <ol className="grid gap-x-6 gap-y-2 px-4 py-3 text-small sm:grid-cols-2">
          <li className="flex gap-3">
            <span className="face-note shrink-0 not-italic">1</span>
            <span>
              <span className="face-note">Symptom, at the interface.</span> Customers wait about a day for an answer.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="face-note shrink-0 not-italic">2</span>
            <span>
              <span className="face-note">Cause, in the data.</span> Delivery status is updated only twice a day.
            </span>
          </li>
        </ol>
        <div className="grid border-t border-ink text-small sm:grid-cols-[1fr_auto]">
          <p className="px-4 py-2.5 font-medium">A support workflow, drawn in section</p>
          <p className="border-ink px-4 py-2.5 text-graphite max-sm:border-t sm:border-l">
            From chapter 5 of{" "}
            <Link href={`${guide.path}#chapter-5-find-the-root-cause-not-the-symptom`} className="link text-ink">
              {guide.title}
            </Link>
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
