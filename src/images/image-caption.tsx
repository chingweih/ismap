import { captionBounds, captionLines, imageTheme } from "./design";

export function ImageCaption({ title, message }: { title: string; message: string }) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        ...captionBounds,
      }}
    >
      <div
        style={{
          fontFamily: imageTheme.headingFont,
          fontSize: 23.2,
          fontWeight: 700,
          lineHeight: `${captionLines.title}px`,
          color: imageTheme.ink,
        }}
      >
        {title}
      </div>
      <div style={{ ...captionLines.divider, borderTop: imageTheme.rule }} />
      <div style={{ fontSize: 12.992, lineHeight: `${captionLines.message}px` }}>{message}</div>
      <div style={{ display: "flex", marginTop: "auto", fontSize: 8, lineHeight: "10px" }}>
        ismap.<span style={{ fontWeight: 700 }}>ethanhuang.me</span>
      </div>
    </div>
  );
}
