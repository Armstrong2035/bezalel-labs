import { ImageResponse } from "next/og";
import { IconMark } from "@/lib/brand-card";
import { loadDisplayFont } from "@/lib/brand-image";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const display = await loadDisplayFont();

/** The tab icon. See IconMark in src/lib/brand-card.tsx. */
export default function Icon() {
  return new ImageResponse(<IconMark size={size.width} />, { ...size, fonts: [display] });
}
