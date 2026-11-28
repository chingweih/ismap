import { DurableObject } from "cloudflare:workers";
import { boardStatus, emptyBoard, type Board, type BoardClick } from "../tic-tac-toe/board";

export class TicTacToe extends DurableObject<Env> {
  board(): Board {
    return this.ctx.storage.kv.get<Board>("board") ?? emptyBoard;
  }

  click(target: BoardClick): void {
    const board = this.board();
    const status = boardStatus(board);

    if (target.kind === "restart") {
      if (status.kind !== "turn") this.ctx.storage.kv.delete("board");
      return;
    }

    if (status.kind === "turn" && board[target.index] === null) {
      const next = board.map((mark, index) => (index === target.index ? status.mark : mark));
      this.ctx.storage.kv.put("board", next);
    }
  }
}
