import merriweatherBold from "@fontsource/merriweather/files/merriweather-latin-700-normal.woff";
import robotoSlabRegular from "@fontsource/roboto-slab/files/roboto-slab-latin-400-normal.woff";
import robotoSlabBold from "@fontsource/roboto-slab/files/roboto-slab-latin-700-normal.woff";
import { ImageResponse, type FontConfig, type ImageResponseOptions } from "cf-workers-og/workerd";
import type { ReactNode } from "react";
import { imageTheme, type ImageGeometry } from "./design";

const fonts = [
  { name: imageTheme.headingFont, data: merriweatherBold, weight: 700 },
  { name: imageTheme.bodyFont, data: robotoSlabRegular, weight: 400 },
  { name: imageTheme.bodyFont, data: robotoSlabBold, weight: 700 },
] satisfies FontConfig[];

export function renderSvg(
  image: ReactNode,
  headers: NonNullable<ImageResponseOptions["headers"]>,
  size: ImageGeometry["size"],
) {
  return ImageResponse.create(image, { ...size, format: "svg", fonts, headers });
}
