import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { answer, call } from "./client.ts";

describe("match_parts", () => {
  it("names registries that have every part, each part by its own item", async () => {
    const text = await call("match_parts", { parts: ["hero", "pricing", "faq", "footer"] });
    const sets = text.split("\n## ").slice(1);
    assert.equal(sets.length, 5, text);
    for (const set of sets) {
      const author = /^@[\w.-]+/.exec(set)?.[0] ?? "";
      const items = [...set.matchAll(/^- (hero|pricing|faq|footer): (@[\w.-]+)\/(\S+)/gm)];
      assert.deepEqual(items.map(([, part]) => part), ["hero", "pricing", "faq", "footer"], set);
      assert.ok(items.every(([, part, of, name]) => of === author && name?.toLowerCase().includes(part ?? "")), set);
    }
  });

  it("says which part is missing when no registry has them all", async () => {
    const text = await call("match_parts", { parts: ["hero", "pricing", "periodic table of elements"] });
    assert.match(text, /No registry has every part/);
    assert.match(text, /without periodic table of elements/);
  });

  it("takes two parts or more", async () => {
    assert.equal((await answer("match_parts", { parts: ["hero"] })).isError, true);
  });
});
