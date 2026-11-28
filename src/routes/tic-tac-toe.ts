import { Effect, Option, Schema } from "effect";
import { HttpMethod, HttpRouter, HttpServerResponse } from "effect/http";
import { HttpApiBuilder } from "effect/http-api";
import { WorkerBindings } from "../bindings";
import { boardClick } from "../tic-tac-toe/board";
import { boardImage } from "../tic-tac-toe/image";
import { IsmapApi, pngContentType, ticTacToePath } from "./api";

const coordinate = Schema.String.check(Schema.isPattern(/^\d{1,3}$/)).pipe(
  Schema.decodeTo(Schema.NumberFromString),
);
const parseClick = Schema.decodeUnknownOption(
  Schema.TemplateLiteralParser(["?", coordinate, ",", coordinate]),
);

const fresh = {
  "Cache-Control": "no-cache, no-store",
  "Cloudflare-CDN-Cache-Control": "no-store",
};

const allowedMethods = Object.values(IsmapApi.groups.ticTacToe.endpoints).map(
  (endpoint) => endpoint.method,
);
const methodNotAllowed = HttpServerResponse.text("Method not allowed", {
  status: 405,
  headers: { ...fresh, Allow: allowedMethods.join(", ") },
});

export const TicTacToeMethodFallback = HttpRouter.addAll(
  [...HttpMethod.all]
    .filter((method) => !allowedMethods.some((allowed) => allowed === method))
    .map((method) => HttpRouter.route(method, ticTacToePath, methodNotAllowed)),
);

export const TicTacToeHandlers = HttpApiBuilder.group(IsmapApi, "ticTacToe", (handlers) =>
  handlers
    .handle("head", () =>
      Effect.succeed(
        HttpServerResponse.empty({
          status: 200,
          headers: { ...fresh, "Content-Type": pngContentType },
        }),
      ),
    )
    .handleRaw("board", ({ request }) =>
      Effect.gen(function* () {
        const env = yield* WorkerBindings;
        const game = env.TIC_TAC_TOE.getByName("profile");
        const click = parseClick(new URL(request.originalUrl).search);
        const mode = request.headers["sec-fetch-mode"];
        const purpose = request.headers["sec-purpose"] ?? request.headers["purpose"];

        if (
          Option.isSome(click) &&
          (mode === undefined || mode === "navigate") &&
          !purpose?.includes("prefetch")
        ) {
          const [, x, , y] = click.value;
          const target = boardClick(x, y);
          if (target) yield* Effect.tryPromise(() => game.click(target));
          return HttpServerResponse.redirect("https://github.com/chingweih", {
            status: 303,
            headers: fresh,
          });
        }

        const board = yield* Effect.tryPromise(() => game.board());
        const image = yield* Effect.tryPromise(() => boardImage(board, fresh));
        return HttpServerResponse.fromWeb(image);
      }).pipe(
        Effect.catch((cause) =>
          Effect.gen(function* () {
            yield* Effect.logError("Tic-tac-toe request failed", cause);
            return HttpServerResponse.text("Could not load the board", {
              status: 500,
              headers: fresh,
            });
          }),
        ),
      ),
    ),
);
