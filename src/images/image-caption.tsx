import { captionLines, type ImageGeometry, type ImageTheme } from "./design";

export function ImageCaption({
  title,
  message,
  theme,
  bounds,
}: {
  title: string;
  message: string;
  theme: ImageTheme;
  bounds: ImageGeometry["caption"];
}) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        ...bounds,
      }}
    >
      <div
        style={{
          fontFamily: theme.headingFont,
          fontSize: 23.2,
          fontWeight: 700,
          lineHeight: `${captionLines.title}px`,
          color: theme.ink,
        }}
      >
        {title}
      </div>
      <div style={{ ...captionLines.divider, borderTop: theme.rule }} />
      <div style={{ fontSize: 12.992, lineHeight: `${captionLines.message}px` }}>{message}</div>
      <div style={{ display: "flex", marginTop: "auto", fontSize: 8, lineHeight: "10px" }}>
        ismap.<span style={{ fontWeight: 700 }}>ethanhuang.me</span>
      </div>
    </div>
  );
}
