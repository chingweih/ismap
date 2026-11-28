import { Effect, Option, Schema } from "effect";
import { HttpMethod, HttpRouter, HttpServerResponse } from "effect/http";
import { HttpApiBuilder } from "effect/http-api";
import { WorkerBindings } from "../bindings";
import { darkImageTheme, imageTheme, type ImageTheme } from "../images/design";
import { boardClick } from "../tic-tac-toe/board";
import { boardImage } from "../tic-tac-toe/image";
import { IsmapApi, svgContentType } from "./api";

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

const svgHeaders = {
  ...fresh,
  "Cache-Control": "no-cache, no-store, max-age=0, must-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

const endpoints = Object.values(IsmapApi.groups.ticTacToe.endpoints);
const paths = new Set(endpoints.map((endpoint) => endpoint.path));

export const TicTacToeMethodFallback = HttpRouter.addAll(
  [...paths].flatMap((path) => {
    const allowedMethods = endpoints
      .filter((endpoint) => endpoint.path === path)
      .map((endpoint) => endpoint.method);
    const methodNotAllowed = HttpServerResponse.text("Method not allowed", {
      status: 405,
      headers: { ...fresh, Allow: allowedMethods.join(", ") },
    });
    return [...HttpMethod.all]
      .filter((method) => !allowedMethods.some((allowed) => allowed === method))
      .map((method) => HttpRouter.route(method, path, methodNotAllowed));
  }),
);

const headResponse = Effect.succeed(
  HttpServerResponse.empty({
    status: 200,
    headers: { ...svgHeaders, "Content-Type": svgContentType },
  }),
);

function readBoard(theme: ImageTheme) {
  return Effect.gen(function* () {
    const env = yield* WorkerBindings;
    const game = env.TIC_TAC_TOE.getByName("profile");
    const board = yield* Effect.tryPromise(() => game.board());
    const image = yield* Effect.tryPromise(() => boardImage(board, svgHeaders, theme));
    return HttpServerResponse.fromWeb(image);
  });
}

const recoverBoardRequest = Effect.catch((cause) =>
  Effect.as(
    Effect.logError("Tic-tac-toe request failed", cause),
    HttpServerResponse.text("Could not load the board", { status: 500, headers: fresh }),
  ),
);

export const TicTacToeHandlers = HttpApiBuilder.group(IsmapApi, "ticTacToe", (handlers) =>
  handlers
    .handle("head", () => headResponse)
    .handle("imageHead", () => headResponse)
    .handle("darkImageHead", () => headResponse)
    .handleRaw("image", () => readBoard(imageTheme).pipe(recoverBoardRequest))
    .handleRaw("darkImage", () => readBoard(darkImageTheme).pipe(recoverBoardRequest))
    .handleRaw("board", ({ request }) =>
      Effect.gen(function* () {
        const url = new URL(request.originalUrl);
        const click = parseClick(url.search);
        const mode = request.headers["sec-fetch-mode"];
        const purpose = request.headers["sec-purpose"] ?? request.headers["purpose"];

        if (
          Option.isSome(click) &&
          (mode === undefined || mode === "navigate") &&
          !purpose?.includes("prefetch")
        ) {
          const env = yield* WorkerBindings;
          const game = env.TIC_TAC_TOE.getByName("profile");
          const [, x, , y] = click.value;
          const target = boardClick(x, y);
          const changed = target && (yield* Effect.tryPromise(() => game.click(target)));
          if (changed && url.hostname === "ismap.ethanhuang.me") {
            yield* Effect.tryPromise(async () => {
              const response = await fetch(env.CAMO_IMAGE_URL, {
                method: "PURGE",
                redirect: "error",
                signal: AbortSignal.timeout(2000),
              });
              if (!response.ok) throw new Error(`Camo returned HTTP ${response.status}`);
            }).pipe(Effect.catch((cause) => Effect.logWarning("GitHub image purge failed", cause)));
          }
          return HttpServerResponse.redirect("https://github.com/chingweih", {
            status: 303,
            headers: fresh,
          });
        }

        return yield* readBoard(imageTheme);
      }).pipe(recoverBoardRequest),
    ),
);
