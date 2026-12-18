import type { ReactNode } from "react";

/** The drawing area for all project diagrams: 600 × 400 units, a 3:2 ratio. */
export const DIAGRAM_WIDTH = 600;
export const DIAGRAM_HEIGHT = 400;

/**
 * The SVG frame for a project diagram. The figure caption describes the
 * diagram, so screen readers skip the drawing itself.
 */
export function DiagramFrame({ children }: { children: ReactNode }) {
  return (
    <svg
      data-diagram
      viewBox={`0 0 ${DIAGRAM_WIDTH} ${DIAGRAM_HEIGHT}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 h-full w-full"
    >
      {children}
    </svg>
  );
}
