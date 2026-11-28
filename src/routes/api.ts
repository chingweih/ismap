import { Schema } from "effect";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from "effect/http-api";

export const ticTacToePath = "/tic-tac-toe";
export const ticTacToeImagePath = "/tic-tac-toe.svg";
export const ticTacToeDarkImagePath = "/tic-tac-toe-dark.svg";
const compactBoardPath = "/tic-tac-toe/compact";
const compactImagePath = `${compactBoardPath}.svg`;
const compactDarkImagePath = `${compactBoardPath}-dark.svg`;
export const svgContentType = "image/svg+xml";

const boardSvg = Schema.String.pipe(HttpApiSchema.asText({ contentType: svgContentType }));
const boardReadError = Schema.String.pipe(HttpApiSchema.asText(), HttpApiSchema.status(500));
const boardResponse = { success: [boardSvg, HttpApiSchema.Empty(303)], error: boardReadError };
const imageResponse = { success: boardSvg, error: boardReadError };
const headResponse = { success: HttpApiSchema.Empty(200) };

export const IsmapApi = HttpApi.make("ismap").add(
  HttpApiGroup.make("ticTacToe").add(
    HttpApiEndpoint.get("board", ticTacToePath, boardResponse),
    HttpApiEndpoint.head("head", ticTacToePath, headResponse),
    HttpApiEndpoint.get("image", ticTacToeImagePath, imageResponse),
    HttpApiEndpoint.head("imageHead", ticTacToeImagePath, headResponse),
    HttpApiEndpoint.get("darkImage", ticTacToeDarkImagePath, imageResponse),
    HttpApiEndpoint.head("darkImageHead", ticTacToeDarkImagePath, headResponse),
    HttpApiEndpoint.get("compactBoard", compactBoardPath, boardResponse),
    HttpApiEndpoint.head("compactHead", compactBoardPath, headResponse),
    HttpApiEndpoint.get("compactImage", compactImagePath, imageResponse),
    HttpApiEndpoint.head("compactImageHead", compactImagePath, headResponse),
    HttpApiEndpoint.get("compactDarkImage", compactDarkImagePath, imageResponse),
    HttpApiEndpoint.head("compactDarkImageHead", compactDarkImagePath, headResponse),
  ),
);
