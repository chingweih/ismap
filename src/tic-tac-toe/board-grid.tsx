import type { CSSProperties } from "react";
import { artworkBounds, imageTheme } from "../images/design";
import { grid, type Board } from "./board";

function BoardCell({ mark, index }: { mark: Board[number]; index: number }) {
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
    borderRight: imageTheme.rule,
    borderBottom: imageTheme.rule,
    fontFamily: imageTheme.bodyFont,
    fontSize: 38,
    fontWeight: 700,
    color: imageTheme.ink,
  };
  if (row === 0) style.borderTop = imageTheme.rule;
  if (column === 0) style.borderLeft = imageTheme.rule;

  return <div style={style}>{mark}</div>;
}

export function BoardGrid({ board }: { board: Board }) {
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
        <BoardCell key={index} mark={mark} index={index} />
      ))}
    </div>
  );
}
