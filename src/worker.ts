import { Context, Layer, Scheduler } from "effect";
import { FindMyWay, HttpRouter, HttpServer, HttpServerResponse } from "effect/http";
import { HttpApiBuilder } from "effect/http-api";
import { WorkerBindings } from "./bindings";
import { IsmapApi } from "./routes/api";
import { TicTacToeHandlers, TicTacToeMethodFallback } from "./routes/tic-tac-toe";

export { TicTacToe } from "./durable-objects/tic-tac-toe";

const { handler } = HttpRouter.toWebHandler(
  Layer.mergeAll(
    HttpApiBuilder.layer(IsmapApi).pipe(Layer.provide(TicTacToeHandlers)),
    TicTacToeMethodFallback,
    HttpRouter.add("*", "/*", HttpServerResponse.text("Not found", { status: 404 })),
  ).pipe(
    Layer.provide(HttpServer.layerServices),
    Layer.provideMerge(Layer.succeed(Scheduler.Scheduler, new Scheduler.MixedScheduler("sync"))),
  ),
  { routerConfig: FindMyWay.strictConfig, disableLogger: true },
);

export default {
  fetch(request, env) {
    return handler(request, Context.make(WorkerBindings, env));
  },
} satisfies ExportedHandler<Env>;
