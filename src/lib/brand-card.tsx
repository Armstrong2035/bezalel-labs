import { brandColors, DISPLAY_FONT } from "@/lib/brand-image";
import { site } from "@/content/site";

export const brandCardSize = { width: 1200, height: 630 };

/** The square grid of a figure sheet, as an image background. */
const sheetGrid = {
  backgroundColor: brandColors.plate,
  backgroundImage: `linear-gradient(to bottom, ${brandColors.grid} 1px, transparent 1px), linear-gradient(to right, ${brandColors.grid} 1px, transparent 1px)`,
  backgroundSize: "24px 24px",
};

type BrandCardProps = {
  headline: string;
  /** A line in the title block, for example the subtitle of a guide. */
  subline?: string;
};

/**
 * The layout of the Open Graph images: a drawing sheet on the notebook
 * page, with the headline in condensed letters and a title block at the
 * bottom.
 */
export function BrandCard({ headline, subline }: BrandCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 40,
        background: brandColors.paper,
        color: brandColors.ink,
        fontFamily: DISPLAY_FONT,
      }}
    >
      <div
        style={{
          ...sheetGrid,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          border: `3px solid ${brandColors.ink}`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexGrow: 1,
            alignItems: "flex-end",
            padding: "0 44px 36px",
            fontSize: 140,
            lineHeight: 0.9,
            letterSpacing: "-0.01em",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            display: "flex",
            borderTop: `3px solid ${brandColors.ink}`,
            background: brandColors.plate,
            fontSize: 36,
            lineHeight: 1,
          }}
        >
          <div style={{ display: "flex", padding: "22px 28px", borderRight: `3px solid ${brandColors.ink}` }}>
            {site.name}
          </div>
          <div style={{ display: "flex", padding: "22px 28px", color: brandColors.graphite }}>
            {subline ?? `An applied AI studio in ${site.basedIn}`}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The app icon: a condensed "B" on blue-black ink, with a blue rule under it. */
export function IconMark({ size }: { size: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: brandColors.ink,
        color: brandColors.plate,
        fontFamily: DISPLAY_FONT,
        fontSize: size * 0.78,
        lineHeight: 1,
      }}
    >
      <div style={{ display: "flex", marginTop: size * 0.04 }}>B</div>
      <div style={{ display: "flex", width: size * 0.34, height: Math.max(2, size * 0.05), background: brandColors.markOnInk }} />
    </div>
  );
}
