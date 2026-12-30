import { Hono } from "hono";

export const page = new Hono().get("/", (c) => {
  return c.render(<p>page</p>);
});
