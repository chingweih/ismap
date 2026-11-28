import type { CSSProperties } from "react";
import { artworkBounds, type ImageTheme } from "../images/design";
import { grid, type Board } from "./board";

function BoardCell({
  mark,
  index,
  theme,
}: {
  mark: Board[number];
  index: number;
  theme: ImageTheme;
}) {
  const column = index % grid.columns;
  const row = Math.floor(index / grid.columns);

  const style: CSSProperties = {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    left: column * grid.cellSize,
    top: row * grid.cellSize,
    width: grid.cellSize,
    height: grid.cellSize,
    borderRight: theme.rule,
    borderBottom: theme.rule,
    fontFamily: theme.bodyFont,
    fontSize: 38,
    fontWeight: 700,
    color: theme.ink,
  };
  if (row === 0) style.borderTop = theme.rule;
  if (column === 0) style.borderLeft = theme.rule;

  return <div style={style}>{mark}</div>;
}

export function BoardGrid({ board, theme }: { board: Board; theme: ImageTheme }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: artworkBounds.width,
        height: artworkBounds.height,
      }}
    >
      {board.map((mark, index) => (
        <BoardCell key={index} mark={mark} index={index} theme={theme} />
      ))}
    </div>
  );
}
