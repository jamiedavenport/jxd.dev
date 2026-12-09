// The site is static assets. This Worker runs only for /borough/* (run_worker_first in
// wrangler.jsonc): Borough's route, which takes the browser's records and sends them on with
// BOROUGH_KEY.
import { routes } from "@boroughjs/server/fetch";
import { start } from "@boroughjs/server/telemetry";
import { env as bindings } from "cloudflare:workers";

start({ app: "jxd/server", key: bindings.BOROUGH_KEY, environment: bindings.BOROUGH_ENV });
const borough = routes();

export default {
  fetch(request, env, ctx) {
    if (new URL(request.url).pathname.startsWith("/borough/")) {
      return borough(request, {
        address: request.headers.get("CF-Connecting-IP") ?? undefined,
        waitUntil: (sending) => ctx.waitUntil(sending),
      });
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
