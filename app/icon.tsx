import {
  BRAND_ICON_CONTENT_TYPE,
  BRAND_ICON_SIZE,
  renderBrandIconSvg,
} from "@/components/ui/brand-mark";

export const size = BRAND_ICON_SIZE;
export const contentType = BRAND_ICON_CONTENT_TYPE;

export default function Icon() {
  return new Response(renderBrandIconSvg(), {
    headers: {
      "Content-Type": contentType,
    },
  });
}
