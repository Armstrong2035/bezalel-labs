import { ImageResponse } from "next/og";
import { IconMark } from "@/lib/brand-card";
import { loadDisplayFont } from "@/lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const display = await loadDisplayFont();

/** The home-screen icon. See IconMark in src/lib/brand-card.tsx. */
export default function AppleIcon() {
  return new ImageResponse(<IconMark size={size.width} />, { ...size, fonts: [display] });
}
