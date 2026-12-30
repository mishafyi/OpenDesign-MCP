import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pageOf } from "../dist/show.js";
import { answer } from "./client.ts";

const item = {
  id: 1, source: "shadcn", author: "a", slug: "b", title: "", kind: "registry:ui", description: '<script>alert("x")</script>',
  popularity: 1234, page: "https://a.example/b?x=1&y=2", picture: "", note: "",
} as const;

describe("show_components", () => {
  it("shows a picture where there is one, the live page where it lets itself be framed, and else a link", () => {
    const page = pageOf([{ item: { ...item, picture: "https://cdn.21st.dev/p.png" }, framed: true, problem: "" }, { item, framed: true, problem: "" }, { item, framed: false, problem: "" }]);
    assert.equal(page.match(/<img /g)?.length, 1);
    assert.equal(page.match(/<iframe /g)?.length, 1);
    assert.equal(page.match(/href="https:\/\/a\.example\/b\?x=1&amp;y=2"/g)?.length, 3);
    assert.match(page, /npx shadcn@latest add @a\/b/);
  });

  it("writes what strangers wrote as text", () => {
    const page = pageOf([{ item, framed: false, problem: "" }]);
    assert.doesNotMatch(page, /<script>alert/);
    assert.match(page, /&lt;script&gt;alert\(&quot;x&quot;\)/);
  });

  it("names the items it doesn't know", async () => {
    const { isError, content } = await answer("show_components", { items: ["@nobody/nothing", "@shadcn/button"] });
    assert.equal(isError, true);
    assert.match(JSON.stringify(content), /@nobody\/nothing isn't in the index/);
  });
});
