import { serve } from "@hono/node-server";
import app from "../app/index";

const server = serve(app, ({ port }) => {
  console.log(`http://127.0.0.1:${port}`);
});

process.on("SIGINT", () => {
  server.close();
});

process.on("SIGTERM", () => {
  server.close();
});
