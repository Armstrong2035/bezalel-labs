import { DiagramFrame } from "./frame";

/*
 * Curl Concierge: four questions on the left lead into one assessment in
 * the centre. The assessment leads to a routine of ordered steps on the right.
 */

const QUESTION_X = 84;
const QUESTION_YS = [116, 168, 220, 272];
const QUESTION_LINES = [92, 72, 100, 64];

const ASSESSMENT = { x: 326, y: 194, r: 20 };

const ROUTINE_X = 424;
const STEP_YS = [134, 174, 214, 254];
const STEP_LINES = [84, 68, 92, 60];

export function ConciergeDiagram() {
  const spineX = ROUTINE_X - 16;

  return (
    <DiagramFrame>
      {/* The questions */}
      {QUESTION_YS.map((y, index) => {
        const lineEnd = QUESTION_X + 16 + QUESTION_LINES[index];
        return (
          <g key={y}>
            <circle cx={QUESTION_X} cy={y} r={5} className="fill-plate stroke-ink" />
            <line x1={QUESTION_X + 16} x2={lineEnd} y1={y} y2={y} className="stroke-ink" />
            <path
              d={`M ${lineEnd + 10} ${y} C ${lineEnd + 70} ${y}, ${ASSESSMENT.x - 70} ${ASSESSMENT.y}, ${
                ASSESSMENT.x - ASSESSMENT.r - 6
              } ${ASSESSMENT.y}`}
              className="stroke-stone"
            />
          </g>
        );
      })}

      {/* The assessment */}
      <circle cx={ASSESSMENT.x} cy={ASSESSMENT.y} r={ASSESSMENT.r} className="fill-plate stroke-mark" />
      <circle cx={ASSESSMENT.x} cy={ASSESSMENT.y} r={4} className="fill-mark" />
      <line
        x1={ASSESSMENT.x + ASSESSMENT.r + 6}
        x2={spineX}
        y1={ASSESSMENT.y}
        y2={ASSESSMENT.y}
        className="stroke-mark"
      />

      {/* The routine */}
      <line x1={spineX} x2={spineX} y1={STEP_YS[0]} y2={STEP_YS[STEP_YS.length - 1]} className="stroke-mark" />
      {STEP_YS.map((y, index) => (
        <g key={y}>
          <line x1={spineX} x2={ROUTINE_X - 2} y1={y} y2={y} className="stroke-mark" />
          <rect x={ROUTINE_X} y={y - 6} width={12} height={12} className="fill-plate stroke-ink" />
          <line x1={ROUTINE_X + 24} x2={ROUTINE_X + 24 + STEP_LINES[index]} y1={y} y2={y} className="stroke-ink" />
        </g>
      ))}
    </DiagramFrame>
  );
}
