import type { ComponentProps, ReactNode } from "react";
import { artworkBounds, imageTheme, pngBounds, pngSize } from "./design";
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
        ...pngSize,
        backgroundColor: imageTheme.background,
        fontFamily: imageTheme.bodyFont,
        color: imageTheme.text,
      }}
    >
      <ImageCaption title={title} message={message} />
      <div style={{ position: "absolute", display: "flex", ...pngBounds(artworkBounds) }}>
        {children}
      </div>
    </div>
  );
}
