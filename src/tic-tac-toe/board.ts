import { artworkBounds, captionBounds, captionTextHeight } from "../images/design";

const columns = 3;
export const grid = { columns, cellSize: artworkBounds.width / columns };

type Mark = "O" | "X";
export type Board = readonly (Mark | null)[];

export const emptyBoard: Board = Array.from({ length: grid.columns ** 2 }, () => null);

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

export function boardStatus(board: Board) {
  for (const [a, b, c] of winningLines) {
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return { kind: "win", mark } as const;
    }
  }

  const moves = board.filter((mark) => mark !== null).length;
  if (moves === board.length) return { kind: "draw" } as const;
  return { kind: "turn", mark: moves % 2 === 0 ? "O" : "X" } as const;
}

export type BoardClick = { kind: "cell"; index: number } | { kind: "restart" };

export function boardClick(x: number, y: number): BoardClick | undefined {
  const column = Math.floor((x - artworkBounds.left) / grid.cellSize);
  const row = Math.floor((y - artworkBounds.top) / grid.cellSize);

  if (column >= 0 && column < grid.columns && row >= 0 && row < grid.columns) {
    return { kind: "cell", index: row * grid.columns + column };
  }

  if (
    x >= captionBounds.left &&
    x < captionBounds.left + captionBounds.width &&
    y >= captionBounds.top &&
    y < captionBounds.top + captionTextHeight
  ) {
    return { kind: "restart" };
  }
}
