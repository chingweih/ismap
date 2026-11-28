const imageSize = { width: 593, height: 300 };
const pixelRatio = 2;

export function imagePixels(cssPixels: number) {
  return cssPixels * pixelRatio;
}

export const pngSize = {
  width: imagePixels(imageSize.width),
  height: imagePixels(imageSize.height),
};

const inset = { x: 45, y: 39 };
const columnHeight = imageSize.height - 2 * inset.y;

export const captionBounds = {
  left: inset.x,
  top: inset.y,
  width: 156,
  height: columnHeight,
};

export const artworkBounds = {
  left: imageSize.width - inset.x - columnHeight,
  top: inset.y,
  width: columnHeight,
  height: columnHeight,
};

export function pngBounds({ left, top, width, height }: typeof captionBounds) {
  return {
    left: imagePixels(left),
    top: imagePixels(top),
    width: imagePixels(width),
    height: imagePixels(height),
  };
}

export const captionLines = {
  title: 29,
  divider: { height: 1, marginTop: 4, marginBottom: 5 },
  message: 17,
};

export const captionTextHeight =
  captionLines.title +
  captionLines.divider.height +
  captionLines.divider.marginTop +
  captionLines.divider.marginBottom +
  captionLines.message;

export const imageTheme = {
  background: "#f1f1f1",
  ink: "#121212",
  text: "#363636",
  rule: `${imagePixels(1)}px solid #dadada`,
  headingFont: "Merriweather",
  bodyFont: "Roboto Slab",
};
