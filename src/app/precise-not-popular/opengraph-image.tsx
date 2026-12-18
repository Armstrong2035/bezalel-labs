import { ImageResponse } from "next/og";
import { BrandCard, brandCardSize } from "@/lib/brand-card";
import { loadDisplayFont } from "@/lib/brand-image";
import { guide } from "@/content/writing";

export const alt = `${guide.title}: ${guide.subtitle}`;
export const size = brandCardSize;
export const contentType = "image/png";

const display = await loadDisplayFont();

export default function OpenGraphImage() {
  return new ImageResponse(<BrandCard headline={`${guide.title}.`} subline={guide.subtitle} />, {
    ...size,
    fonts: [display],
  });
}
