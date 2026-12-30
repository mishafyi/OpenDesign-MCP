import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { call } from "./client.ts";

const search = (args: Record<string, string | number>): Promise<string> => call("search_components", args);
/** What the results install, in their order */
const items = (answer: string): string[] => [...answer.matchAll(/^- (\S+)/gm)].map(([, item]) => item ?? "");
const authorOf = (item: string): string => item.split("/")[0] ?? "";

describe("search_components", () => {
  it("finds components by every word of the query, in any case and order", async () => {
    assert.match(await search({ query: "Picker date RANGE", source: "shadcn" }), /[\d,]+ matches/);
  });

  it("takes the signs of a search language as they are", async () => {
    assert.match(await search({ query: "(.*" }), /shadcn registries: no matches/);
    assert.match(await search({ query: 'button" OR "', source: "shadcn" }), /@shadcn\/button/);
  });

  it("puts shadcn's own first, then the most starred", async () => {
    assert.equal(items(await search({ query: "button", source: "shadcn" }))[0], "@shadcn/button");
    assert.equal(items(await search({ query: "sidebar", source: "shadcn" }))[0], "@shadcn/sidebar");
    assert.equal(items(await search({ query: "dialog", source: "shadcn" }))[0], "@shadcn/dialog");
    assert.equal(items(await search({ query: "marquee", source: "shadcn" }))[0], "@magicui/marquee");
    assert.ok(items(await search({ query: "command palette", source: "shadcn" })).includes("@shadcn/command"));
  });

  it("doesn't start with an example of something else", async () => {
    assert.doesNotMatch(items(await search({ query: "pricing", source: "shadcn" }))[0] ?? "", /example|showcase|demo/);
  });

  it("lists each item once, under its own registry", async () => {
    assert.doesNotMatch(await search({ query: "shadcn button", source: "shadcn", limit: 50 }), /@registrydirectory\/shadcn\//);
  });

  it("gives one author at most three places, unless the query names the author", async () => {
    const places = Object.values(Object.groupBy(items(await search({ query: "pricing", source: "shadcn" })), authorOf)).map((of) => of?.length ?? 0);
    assert.ok(Math.max(...places) <= 3, places.join());
    assert.ok(items(await search({ query: "magicui", source: "shadcn" })).slice(0, 5).every((item) => authorOf(item) === "@magicui"));
  });

  it("understands a whole sentence", async () => {
    const answer = await search({ query: "animated pricing cards with a toggle for yearly billing", source: "shadcn" });
    assert.ok(items(answer).length === 10, answer);
    assert.ok(items(answer).slice(0, 5).every((item) => /pric|billing/.test(item)), answer);
  });

  it("finds a name whether it is written as one word or two", async () => {
    assert.match(await search({ query: "datepicker", source: "shadcn", limit: 50 }), /@[\w-]+\/date-picker/);
    assert.match(await search({ query: "react-aria date picker", source: "shadcn" }), /@react-aria\/[\w-]*datepicker/);
  });

  it("says where to look at an item", async () => {
    assert.match(await search({ query: "marquee", source: "shadcn" }), /@magicui\/marquee · .* · see https:\/\/magicui\.design\//);
    assert.match(await search({ query: "hero", source: "21st" }), /see https:\/\/21st\.dev\/@/);
  });

  it("finds Swift packages, most starred first, only when asked for them", async () => {
    assert.match(await search({ query: "confetti", source: "swift" }), /\n- https:\/\/github\.com\/simibac\/ConfettiSwiftUI · [\d,]+ stars/);
    assert.doesNotMatch(await search({ query: "confetti" }), /Swift packages/);
  });
});
