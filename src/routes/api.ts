import { Schema } from "effect";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from "effect/http-api";

export const ticTacToePath = "/tic-tac-toe";
export const pngContentType = "image/png";

export const IsmapApi = HttpApi.make("ismap").add(
  HttpApiGroup.make("ticTacToe").add(
    HttpApiEndpoint.get("board", ticTacToePath, {
      success: [
        Schema.Uint8Array.pipe(HttpApiSchema.asUint8Array({ contentType: pngContentType })),
        HttpApiSchema.Empty(303),
      ],
      error: Schema.String.pipe(HttpApiSchema.asText(), HttpApiSchema.status(500)),
    }),
    HttpApiEndpoint.head("head", ticTacToePath, { success: HttpApiSchema.Empty(200) }),
  ),
);
