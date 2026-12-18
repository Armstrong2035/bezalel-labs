import { ImageResponse } from "next/og";
import { BrandCard, brandCardSize } from "@/lib/brand-card";
import { loadDisplayFont } from "@/lib/brand-image";
import { site } from "@/content/site";

export const alt = `${site.name}, an applied AI studio`;
export const size = brandCardSize;
export const contentType = "image/png";

const display = await loadDisplayFont();

export default function OpenGraphImage() {
  return new ImageResponse(<BrandCard headline="Applied AI studio." />, { ...size, fonts: [display] });
}
