import type { CSSProperties } from "react";
import type { ImageGeometry, ImageTheme } from "../images/design";
import { gridColumns, type Board } from "./board";

function BoardCell({
  mark,
  index,
  theme,
  cellSize,
}: {
  mark: Board[number];
  index: number;
  theme: ImageTheme;
  cellSize: number;
}) {
  const column = index % gridColumns;
  const row = Math.floor(index / gridColumns);

  const style: CSSProperties = {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    left: column * cellSize,
    top: row * cellSize,
    width: cellSize,
    height: cellSize,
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

export function BoardGrid({
  board,
  theme,
  bounds,
}: {
  board: Board;
  theme: ImageTheme;
  bounds: ImageGeometry["artwork"];
}) {
  const cellSize = bounds.width / gridColumns;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: bounds.width,
        height: bounds.height,
      }}
    >
      {board.map((mark, index) => (
        <BoardCell key={index} mark={mark} index={index} theme={theme} cellSize={cellSize} />
      ))}
    </div>
  );
}
