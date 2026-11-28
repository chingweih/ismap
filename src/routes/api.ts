import { Schema } from "effect";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from "effect/http-api";

export const ticTacToePath = "/tic-tac-toe";
export const ticTacToeImagePath = "/tic-tac-toe.svg";
export const ticTacToeDarkImagePath = "/tic-tac-toe-dark.svg";
export const svgContentType = "image/svg+xml";

const boardSvg = Schema.String.pipe(HttpApiSchema.asText({ contentType: svgContentType }));
const boardReadError = Schema.String.pipe(HttpApiSchema.asText(), HttpApiSchema.status(500));

export const IsmapApi = HttpApi.make("ismap").add(
  HttpApiGroup.make("ticTacToe").add(
    HttpApiEndpoint.get("board", ticTacToePath, {
      success: [boardSvg, HttpApiSchema.Empty(303)],
      error: boardReadError,
    }),
    HttpApiEndpoint.head("head", ticTacToePath, { success: HttpApiSchema.Empty(200) }),
    HttpApiEndpoint.get("image", ticTacToeImagePath, {
      success: boardSvg,
      error: boardReadError,
    }),
    HttpApiEndpoint.head("imageHead", ticTacToeImagePath, { success: HttpApiSchema.Empty(200) }),
    HttpApiEndpoint.get("darkImage", ticTacToeDarkImagePath, {
      success: boardSvg,
      error: boardReadError,
    }),
    HttpApiEndpoint.head("darkImageHead", ticTacToeDarkImagePath, {
      success: HttpApiSchema.Empty(200),
    }),
  ),
);
