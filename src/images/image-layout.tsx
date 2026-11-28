import type { ComponentProps, ReactNode } from "react";
import type { ImageGeometry } from "./design";
import { ImageCaption } from "./image-caption";

export function ImageLayout({
  title,
  message,
  theme,
  geometry,
  children,
}: Omit<ComponentProps<typeof ImageCaption>, "bounds"> & {
  geometry: ImageGeometry;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        ...geometry.size,
        backgroundColor: theme.background,
        fontFamily: theme.bodyFont,
        color: theme.text,
      }}
    >
      <ImageCaption title={title} message={message} theme={theme} bounds={geometry.caption} />
      <div style={{ position: "absolute", display: "flex", ...geometry.artwork }}>{children}</div>
    </div>
  );
}
