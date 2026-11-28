const wideSize = { width: 593, height: 300 };
const wideInset = { x: 45, y: 39 };
const wideGridSize = wideSize.height - 2 * wideInset.y;

export const wideImageGeometry = {
  size: wideSize,
  caption: { left: wideInset.x, top: wideInset.y, width: 156, height: wideGridSize },
  artwork: {
    left: wideSize.width - wideInset.x - wideGridSize,
    top: wideInset.y,
    width: wideGridSize,
    height: wideGridSize,
  },
};

export type ImageGeometry = typeof wideImageGeometry;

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

const compactSize = { width: 224, height: 300 };
const compactInset = { x: 22, y: 16 };
const compactGridSize = compactSize.width - 2 * compactInset.x;

export const compactImageGeometry = {
  size: compactSize,
  caption: {
    left: compactInset.x,
    top: compactInset.y,
    width: compactGridSize,
    height: compactSize.height - 2 * compactInset.y,
  },
  artwork: {
    left: compactInset.x,
    top: compactInset.y + captionTextHeight + 10,
    width: compactGridSize,
    height: compactGridSize,
  },
} satisfies ImageGeometry;

export const imageTheme = {
  background: "#f1f1f1",
  ink: "#121212",
  text: "#363636",
  rule: "1px solid #dadada",
  headingFont: "Merriweather",
  bodyFont: "Roboto Slab",
};

export type ImageTheme = typeof imageTheme;

export const darkImageTheme: ImageTheme = {
  ...imageTheme,
  background: "#1c1c1c",
  ink: "#f1f1f1",
  text: "#c8c8c8",
  rule: "1px solid #505050",
};
