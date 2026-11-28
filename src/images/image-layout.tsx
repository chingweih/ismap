import type { ComponentProps, ReactNode } from "react";
import { artworkBounds, imageSize, imageTheme } from "./design";
import { ImageCaption } from "./image-caption";

export function ImageLayout({
  title,
  message,
  children,
}: ComponentProps<typeof ImageCaption> & { children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        ...imageSize,
        backgroundColor: imageTheme.background,
        fontFamily: imageTheme.bodyFont,
        color: imageTheme.text,
      }}
    >
      <ImageCaption title={title} message={message} />
      <div style={{ position: "absolute", display: "flex", ...artworkBounds }}>{children}</div>
    </div>
  );
}
