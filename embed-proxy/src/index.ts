import { Hono } from "hono";
import v1 from "./v1";
import v2, { embedPage } from "./v2";
import info from "./info";
import { blackPng } from "./placeholder";

export type AppT = {
  Bindings: {
    Host: string;
    Slugs: KVNamespace;
  };
};

const app = new Hono<AppT>({
  strict: false,
});

app.get("/placeholder.png", async (c) => {
  const dim = (v?: string) =>
    Math.min(Math.max(Number.parseInt(v ?? "", 10) || 1, 1), 2048);
  return c.body(
    await blackPng(dim(c.req.query("w")), dim(c.req.query("h"))),
    200,
    {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  );
});

app.route("/v1", v1);
app.route("/v2", v2);

app.get("/", (c) => {
  if (c.req.query("src") && c.req.query("width") && c.req.query("height")) {
    const url = new URL(c.req.url);
    return c.redirect("/v1/?" + url.searchParams.toString());
  }

  return info(c);
});

app.get("/:slug{[a-z]+-[a-z]+-[0-9a-z]+}", (c) =>
  embedPage(c, c.req.param("slug")),
);

export default app;
