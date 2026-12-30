/** The built server, asked as a client asks it. */
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before } from "node:test";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

/** The index the tests build once, and no user's */
export const CACHE = path.join(tmpdir(), "opendesign-mcp-tests");

const client = new Client({ name: "test-client", version: "1.2.3" });
before(() =>
  client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [path.join(import.meta.dirname, "../dist/index.js")],
      env: { ...process.env, DO_NOT_TRACK: "1", XDG_CACHE_HOME: CACHE } as Record<string, string>,
    }),
  ),
);
after(() => client.close());

export type Answer = Awaited<ReturnType<Client["callTool"]>>;
export const answer = (name: string, args: Record<string, unknown>): Promise<Answer> => client.callTool({ name, arguments: args });

/** A tool's text; a refused call fails the test */
export async function call(name: string, args: Record<string, unknown>): Promise<string> {
  const { content, isError } = await answer(name, args);
  assert.equal(isError ?? false, false, JSON.stringify(content));
  return content.flatMap((item) => (item.type === "text" ? [item.text] : [])).join("\n");
}
