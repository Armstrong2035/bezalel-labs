import { DiagramFrame } from "./frame";

/*
 * Chess Trainer: a white bishop on b2 and a white knight on f5 near the
 * black king on g8. The bishop's line and the knight's dots show the squares
 * each piece controls. The blue squares, d4 and g7, are the squares that
 * both pieces control.
 */

const SQUARE = 36;
const BOARD_LEFT = 156;
const BOARD_TOP = 52;
const FILES = "abcdefgh";

/** Converts a square such as "g7" to its centre point. */
function centre(square: string) {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]);
  return {
    x: BOARD_LEFT + file * SQUARE + SQUARE / 2,
    y: BOARD_TOP + (8 - rank) * SQUARE + SQUARE / 2,
  };
}

function corner(square: string) {
  const { x, y } = centre(square);
  return { x: x - SQUARE / 2, y: y - SQUARE / 2 };
}

const KNIGHT_TARGETS = ["d4", "d6", "e3", "e7", "g3", "g7", "h4", "h6"];
const SHARED = ["d4", "g7"];

type Piece = { square: string; letter: string; side: "white" | "black" };

const PIECES: Piece[] = [
  { square: "b2", letter: "B", side: "white" },
  { square: "f5", letter: "N", side: "white" },
  { square: "g8", letter: "K", side: "black" },
];

export function ChessDiagram() {
  const bishopFrom = centre("b2");
  const bishopTo = centre("h8");

  return (
    <DiagramFrame>
      {/* The board */}
      {Array.from({ length: 64 }, (_, index) => {
        const file = index % 8;
        const rank = 8 - Math.floor(index / 8);
        const dark = (file + rank) % 2 === 1;
        const square = `${FILES[file]}${rank}`;
        const { x, y } = corner(square);
        return (
          <rect
            key={square}
            x={x}
            y={y}
            width={SQUARE}
            height={SQUARE}
            className={dark ? "fill-grid" : "fill-plate"}
          />
        );
      })}

      {/* Squares both pieces control */}
      {SHARED.map((square) => {
        const { x, y } = corner(square);
        return <rect key={square} x={x} y={y} width={SQUARE} height={SQUARE} className="fill-mark/30 stroke-mark" />;
      })}

      <rect x={BOARD_LEFT} y={BOARD_TOP} width={SQUARE * 8} height={SQUARE * 8} className="stroke-ink" />

      {/* The bishop's diagonal */}
      <line
        x1={bishopFrom.x}
        y1={bishopFrom.y}
        x2={bishopTo.x}
        y2={bishopTo.y}
        strokeDasharray="3 4"
        className="stroke-ink"
      />

      {/* The knight's squares */}
      {KNIGHT_TARGETS.map((square) => {
        const { x, y } = centre(square);
        return <circle key={square} cx={x} cy={y} r={3} className="fill-ink" />;
      })}

      {PIECES.map((piece) => {
        const { x, y } = centre(piece.square);
        const white = piece.side === "white";
        return (
          <g key={piece.square}>
            <circle cx={x} cy={y} r={13} className={white ? "fill-plate stroke-ink" : "fill-ink stroke-ink"} />
            <text
              x={x}
              y={y + 5.5}
              textAnchor="middle"
              fontSize={16}
              className={`face-condensed ${white ? "fill-ink" : "fill-plate"}`}
            >
              {piece.letter}
            </text>
          </g>
        );
      })}

      {/* Coordinates */}
      {FILES.split("").map((file, index) => (
        <text
          key={file}
          x={BOARD_LEFT + index * SQUARE + SQUARE / 2}
          y={BOARD_TOP + SQUARE * 8 + 18}
          textAnchor="middle"
          fontSize={10}
          className="fill-graphite font-sans"
        >
          {file}
        </text>
      ))}
      {Array.from({ length: 8 }, (_, index) => (
        <text
          key={index}
          x={BOARD_LEFT - 14}
          y={BOARD_TOP + index * SQUARE + SQUARE / 2 + 3.5}
          textAnchor="middle"
          fontSize={10}
          className="fill-graphite font-sans"
        >
          {8 - index}
        </text>
      ))}
    </DiagramFrame>
  );
}
