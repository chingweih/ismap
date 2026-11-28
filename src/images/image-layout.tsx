import type { ComponentProps, ReactNode } from "react";
import { artworkBounds, imageSize } from "./design";
import { ImageCaption } from "./image-caption";

export function ImageLayout({
  title,
  message,
  theme,
  children,
}: ComponentProps<typeof ImageCaption> & { children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        ...imageSize,
        backgroundColor: theme.background,
        fontFamily: theme.bodyFont,
        color: theme.text,
      }}
    >
      <ImageCaption title={title} message={message} theme={theme} />
      <div style={{ position: "absolute", display: "flex", ...artworkBounds }}>{children}</div>
    </div>
  );
}
