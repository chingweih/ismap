import { captionTextHeight, type ImageGeometry } from "../images/design";

export const gridColumns = 3;

type Mark = "O" | "X";
export type Board = readonly (Mark | null)[];

export const emptyBoard: Board = Array.from({ length: gridColumns ** 2 }, () => null);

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

export function boardClick(
  x: number,
  y: number,
  { artwork, caption }: ImageGeometry,
): BoardClick | undefined {
  const cellSize = artwork.width / gridColumns;
  const column = Math.floor((x - artwork.left) / cellSize);
  const row = Math.floor((y - artwork.top) / cellSize);

  if (column >= 0 && column < gridColumns && row >= 0 && row < gridColumns) {
    return { kind: "cell", index: row * gridColumns + column };
  }

  if (
    x >= caption.left &&
    x < caption.left + caption.width &&
    y >= caption.top &&
    y < caption.top + captionTextHeight
  ) {
    return { kind: "restart" };
  }
}
