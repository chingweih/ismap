import { ImageLayout } from "../images/image-layout";
import type { ImageGeometry, ImageTheme } from "../images/design";
import { renderSvg } from "../images/render-svg";
import { BoardGrid } from "./board-grid";
import { boardStatus, type Board } from "./board";

export function boardImage(
  board: Board,
  headers: Parameters<typeof renderSvg>[1],
  theme: ImageTheme,
  geometry: ImageGeometry,
) {
  const status = boardStatus(board);
  const title =
    status.kind === "turn"
      ? "Your turn."
      : status.kind === "win"
        ? `${status.mark} wins.`
        : "Draw.";
  const message = status.kind === "turn" ? `${status.mark} to move.` : "Click here to play again.";

  return renderSvg(
    <ImageLayout title={title} message={message} theme={theme} geometry={geometry}>
      <BoardGrid board={board} theme={theme} bounds={geometry.artwork} />
    </ImageLayout>,
    headers,
    geometry.size,
  );
}
