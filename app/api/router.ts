import { authRouter } from "./auth-router";
import { piasaRouter } from "./piasa-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  piasa: piasaRouter,
});

export type AppRouter = typeof appRouter;
