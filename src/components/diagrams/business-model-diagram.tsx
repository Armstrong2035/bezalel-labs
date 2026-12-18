import { DiagramFrame } from "./frame";

/*
 * Business Model App: a business model canvas. The top row holds partners,
 * activities and resources, value, relationships and channels, and
 * customers. The bottom row holds costs and revenue. The value column is in
 * blue, and the dashed notes are ideas that are not yet tested.
 */

const LEFT = 60;
const TOP = 64;
const WIDTH = 480;
const UPPER_HEIGHT = 180;
const LOWER_HEIGHT = 92;
const COLUMN = WIDTH / 5;
const MIDDLE = TOP + UPPER_HEIGHT / 2;
const BOTTOM = TOP + UPPER_HEIGHT;

type Note = { x: number; y: number; dashed?: boolean };

const NOTES: Note[] = [
  // Key activities
  { x: LEFT + COLUMN + 14, y: TOP + 18 },
  // Value
  { x: LEFT + COLUMN * 2 + 14, y: TOP + 20 },
  { x: LEFT + COLUMN * 2 + 50, y: TOP + 56 },
  { x: LEFT + COLUMN * 2 + 20, y: TOP + 104, dashed: true },
  // Relationships
  { x: LEFT + COLUMN * 3 + 30, y: TOP + 22, dashed: true },
  // Channels
  { x: LEFT + COLUMN * 3 + 16, y: MIDDLE + 22 },
  // Customers
  { x: LEFT + COLUMN * 4 + 14, y: TOP + 20 },
  { x: LEFT + COLUMN * 4 + 48, y: TOP + 50 },
  { x: LEFT + COLUMN * 4 + 22, y: TOP + 100, dashed: true },
  // Costs
  { x: LEFT + 18, y: BOTTOM + 22, dashed: true },
  // Revenue
  { x: LEFT + WIDTH / 2 + 20, y: BOTTOM + 22 },
  { x: LEFT + WIDTH / 2 + 58, y: BOTTOM + 34 },
];

export function BusinessModelDiagram() {
  return (
    <DiagramFrame>
      <rect x={LEFT} y={TOP} width={WIDTH} height={UPPER_HEIGHT + LOWER_HEIGHT} className="fill-plate stroke-ink" />

      {/* Column dividers in the top row */}
      {[1, 2, 3, 4].map((column) => (
        <line
          key={column}
          x1={LEFT + COLUMN * column}
          x2={LEFT + COLUMN * column}
          y1={TOP}
          y2={BOTTOM}
          className="stroke-ink"
        />
      ))}

      {/* Split cells: activities over resources, relationships over channels */}
      <line x1={LEFT + COLUMN} x2={LEFT + COLUMN * 2} y1={MIDDLE} y2={MIDDLE} className="stroke-ink" />
      <line x1={LEFT + COLUMN * 3} x2={LEFT + COLUMN * 4} y1={MIDDLE} y2={MIDDLE} className="stroke-ink" />

      {/* Bottom row: costs and revenue */}
      <line x1={LEFT} x2={LEFT + WIDTH} y1={BOTTOM} y2={BOTTOM} className="stroke-ink" />
      <line x1={LEFT + WIDTH / 2} x2={LEFT + WIDTH / 2} y1={BOTTOM} y2={BOTTOM + LOWER_HEIGHT} className="stroke-ink" />

      {/* The value column */}
      <rect
        x={LEFT + COLUMN * 2 + 4}
        y={TOP + 4}
        width={COLUMN - 8}
        height={UPPER_HEIGHT - 8}
        className="stroke-mark"
      />

      {NOTES.map((note) => (
        <g key={`${note.x}-${note.y}`}>
          <rect
            x={note.x}
            y={note.y}
            width={30}
            height={22}
            strokeDasharray={note.dashed ? "3 3" : undefined}
            className={note.dashed ? "fill-plate stroke-graphite" : "fill-paper stroke-ink"}
          />
          <line x1={note.x + 6} x2={note.x + 22} y1={note.y + 8} y2={note.y + 8} className="stroke-graphite" />
          <line x1={note.x + 6} x2={note.x + 16} y1={note.y + 14} y2={note.y + 14} className="stroke-graphite" />
        </g>
      ))}
    </DiagramFrame>
  );
}
