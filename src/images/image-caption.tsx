import { captionBounds, captionLines, imagePixels, imageTheme, pngBounds } from "./design";

export function ImageCaption({ title, message }: { title: string; message: string }) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        ...pngBounds(captionBounds),
      }}
    >
      <div
        style={{
          fontFamily: imageTheme.headingFont,
          fontSize: imagePixels(23.2),
          fontWeight: 700,
          lineHeight: `${imagePixels(captionLines.title)}px`,
          color: imageTheme.ink,
        }}
      >
        {title}
      </div>
      <div
        style={{
          height: imagePixels(captionLines.divider.height),
          marginTop: imagePixels(captionLines.divider.marginTop),
          marginBottom: imagePixels(captionLines.divider.marginBottom),
          borderTop: imageTheme.rule,
        }}
      />
      <div
        style={{
          fontSize: imagePixels(12.992),
          lineHeight: `${imagePixels(captionLines.message)}px`,
        }}
      >
        {message}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: "auto",
          fontSize: imagePixels(8),
          lineHeight: `${imagePixels(10)}px`,
        }}
      >
        ismap.<span style={{ fontWeight: 700 }}>ethanhuang.me</span>
      </div>
    </div>
  );
}
