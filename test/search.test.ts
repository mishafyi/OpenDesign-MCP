import assert from "node:assert/strict";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const client = new Client({ name: "test-client", version: "1.2.3" });
before(() =>
  client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [path.join(import.meta.dirname, "../dist/index.js")],
      env: { ...process.env, DO_NOT_TRACK: "1" } as Record<string, string>,
    }),
  ),
);
after(() => client.close());

async function search(args: Record<string, string>): Promise<string> {
  const { content, isError } = await client.callTool({ name: "search_components", arguments: args });
  const [item] = content;
  assert.equal(isError ?? false, false, JSON.stringify(content));
  return item?.type === "text" ? item.text : "";
}

describe("search_components", () => {
  it("finds components by every word of the query, in any case and order", async () => {
    assert.match(await search({ query: "Picker date RANGE", source: "shadcn" }), /[\d,]+ matches/);
  });

  it("takes the signs of a regular expression as they are", async () => {
    assert.match(await search({ query: "(.*" }), /shadcn partner registries: no matches/);
  });

  it("finds Swift packages, most starred first, only when asked for them", async () => {
    assert.match(await search({ query: "confetti", source: "swift" }), /\n- https:\/\/github\.com\/simibac\/ConfettiSwiftUI · [\d,]+ stars/);
    assert.doesNotMatch(await search({ query: "confetti" }), /Swift packages/);
  });
});
