import { ImageLayout } from "../images/image-layout";
import { renderPng } from "../images/render-png";
import { BoardGrid } from "./board-grid";
import { boardStatus, type Board } from "./board";

export function boardImage(board: Board, headers: Parameters<typeof renderPng>[1]) {
  const status = boardStatus(board);
  const title =
    status.kind === "turn"
      ? "Your turn."
      : status.kind === "win"
        ? `${status.mark} wins.`
        : "Draw.";
  const message = status.kind === "turn" ? `${status.mark} to move.` : "Click here to play again.";

  return renderPng(
    <ImageLayout title={title} message={message}>
      <BoardGrid board={board} />
    </ImageLayout>,
    headers,
  );
}
