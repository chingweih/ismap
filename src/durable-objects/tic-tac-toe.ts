import { DurableObject } from "cloudflare:workers";
import { boardStatus, emptyBoard, type Board, type BoardClick } from "../tic-tac-toe/board";

export class TicTacToe extends DurableObject<Env> {
  board(): Board {
    return this.ctx.storage.kv.get<Board>("board") ?? emptyBoard;
  }

  click(target: BoardClick): boolean {
    const board = this.board();
    const status = boardStatus(board);

    if (target.kind === "restart") {
      return status.kind !== "turn" && this.ctx.storage.kv.delete("board");
    }

    if (status.kind !== "turn" || board[target.index] !== null) return false;

    const next = board.map((mark, index) => (index === target.index ? status.mark : mark));
    this.ctx.storage.kv.put("board", next);
    return true;
  }
}
