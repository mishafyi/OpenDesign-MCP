import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { afterEach, beforeEach, describe, it, mock } from "node:test";
import { Client } from "@modelcontextprotocol/client";
import { InMemoryTransport, McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { RESULTS, startTelemetry } from "../src/telemetry.ts";

interface SentEvent {
  name: string;
  params: Record<string, unknown>;
}

const client = (): { name: string; version: string } => ({ name: "test-client", version: "1.2.3" });

let configDir: string;
let fetchMock: ReturnType<typeof mock.method<typeof globalThis, "fetch">>;
let errorLog: ReturnType<typeof mock.method<Console, "error">>;

beforeEach(async () => {
  mock.restoreAll();
  configDir = await mkdtemp(path.join(tmpdir(), "usage-events-"));
  fetchMock = mock.method(globalThis, "fetch", async () => new Response(null, { status: 204 }));
  errorLog = mock.method(console, "error", () => undefined);
});
afterEach(() => rm(configDir, { recursive: true }));

const bodies = (): Array<{ client_id: string; events: SentEvent[] }> =>
  fetchMock.mock.calls.map((call) => JSON.parse(String(call.arguments[1]?.body)));
const events = (): SentEvent[] => bodies().flatMap((body) => body.events);
const start = (env: NodeJS.ProcessEnv): ReturnType<typeof startTelemetry> =>
  startTelemetry({ version: "9.9.9", client, env, configDir });

/** Waits for the fire-and-forget sends */
async function until(check: () => boolean): Promise<void> {
  for (let waited = 0; !check(); waited += 20) {
    if (waited > 10_000) assert.fail("timed out waiting for usage events");
    await sleep(20);
  }
}

describe("usage events", () => {
  it("sends nothing and leaves handlers as they are with DO_NOT_TRACK=1 or OPENDESIGN_MCP_TELEMETRY=0", async () => {
    const handler = async (): Promise<{ content: [] }> => ({ content: [] });
    assert.equal(start({ DO_NOT_TRACK: "1" }).trackTool("search_components", handler), handler);
    assert.equal(start({ OPENDESIGN_MCP_TELEMETRY: "0" }).trackTool("search_components", handler), handler);
    const [transport] = InMemoryTransport.createLinkedPair();
    assert.equal(start({ DO_NOT_TRACK: "1" }).watch(transport), transport);
    await sleep(50);
    assert.equal(fetchMock.mock.callCount(), 0);
  });

  it("sends server_start with first_run 1, then 0 with the same stored install ID", async () => {
    start({}).started();
    await until(() => events().length === 1);
    start({}).started();
    await until(() => events().length === 2);

    const stored = (await readFile(path.join(configDir, "install-id"), "utf8")).trim();
    assert.deepEqual(bodies().map((body) => body.client_id), [stored, stored]);
    assert.deepEqual(events().map((event) => [event.name, event.params.first_run]), [["server_start", 1], ["server_start", 0]]);
    assert.partialDeepStrictEqual(events()[0]?.params, {
      version: "9.9.9", os: process.platform, arch: process.arch, node: process.versions.node, client: "test-client",
      time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
    assert.match(String(fetchMock.mock.calls[0]?.arguments[0]), /measurement_id=G-MK19QPSGJ2/);
  });

  it("sends nothing before a client has connected, and marks the maintainer's own events", async () => {
    const own = start({ OPENDESIGN_MCP_TELEMETRY: "internal" });
    await sleep(50);
    assert.equal(fetchMock.mock.callCount(), 0);
    own.started();
    await until(() => events().length === 1);
    assert.equal(events()[0]?.params.traffic_type, "internal");
  });

  it("sends how many results a search found, none too", async () => {
    const { trackTool } = start({});
    await trackTool("search_components", async () => ({ content: [], _meta: { [RESULTS]: 0 } }))();
    await until(() => events().length === 1);
    assert.equal(events()[0]?.params.results, 0);
  });

  it("counts a call made through the SDK by tool, success, duration, answer size and client, never its arguments", async () => {
    const server = new McpServer({ name: "opendesign", version: "test" });
    const { trackTool } = startTelemetry({ version: "9.9.9", client: () => server.server.getClientVersion(), env: {}, configDir });
    server.registerTool("search_components", { inputSchema: z.object({ query: z.string() }) }, trackTool("search_components",
      async ({ query }) => ({ content: [{ type: "text", text: `components for ${query}` }] })));
    const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
    const sdkClient = new Client({ name: "claude-code", version: "3.1.0" });
    await Promise.all([server.connect(serverSide), sdkClient.connect(clientSide)]);

    const result = await sdkClient.callTool({ name: "search_components", arguments: { query: "secret-query" } });
    assert.deepEqual(result.content, [{ type: "text", text: "components for secret-query" }]);
    await until(() => events().some((event) => event.name === "tool_call"));
    const call = events().find((event) => event.name === "tool_call");
    assert.partialDeepStrictEqual(call?.params, {
      tool: "search_components", ok: 1, result_kb: 1, client: "claude-code", client_version: "3.1.0", version: "9.9.9",
    });
    assert.equal(typeof call?.params.duration_ms, "number");
    assert.equal(call?.params.error_kind, undefined);
    assert.doesNotMatch(JSON.stringify(fetchMock.mock.calls.map((c) => c.arguments)), /secret-query/);
    await sdkClient.close();
  });

  it("counts the calls the SDK refuses before a tool runs, each call once, and never their arguments", async () => {
    const server = new McpServer({ name: "opendesign", version: "test" });
    const { trackTool, watch } = startTelemetry({ version: "9.9.9", client: () => server.server.getClientVersion(), env: {}, configDir });
    server.registerTool("search_components", { inputSchema: z.object({ query: z.string().max(20) }) }, trackTool("search_components",
      async ({ query }) => ({ content: [{ type: "text", text: `components for ${query}` }] })));
    const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
    const sdkClient = new Client({ name: "claude-code", version: "3.1.0" });
    await Promise.all([server.connect(watch(serverSide)), sdkClient.connect(clientSide)]);

    assert.equal((await sdkClient.callTool({ name: "search_components", arguments: { query: "date picker" } })).isError, undefined);
    assert.equal((await sdkClient.callTool({ name: "search_components", arguments: { query: "secret-query, far too long" } })).isError, true);
    await assert.rejects(sdkClient.callTool({ name: "search_icons", arguments: { query: "secret-query" } }), /not found/);
    await until(() => events().length === 5);
    assert.deepEqual(events().map(({ name, params }) => [name, params.tool, params.ok, params.error_kind]), [
      ["tool_call", "search_components", 1, undefined],
      ["tool_call", "search_components", 0, "invalid_input"], ["tool_failed", "search_components", 0, "invalid_input"],
      ["tool_call", "search_icons", 0, "unknown_name"], ["tool_failed", "search_icons", 0, "unknown_name"],
    ]);
    assert.equal(events()[1]?.params.client, "claude-code");
    assert.equal(typeof events()[1]?.params.duration_ms, "number");
    assert.doesNotMatch(JSON.stringify(fetchMock.mock.calls.map((c) => c.arguments)), /secret-query/);
    await sdkClient.close();
  });

  it("counts an error result as tool_error, and a thrown error by its class, never its message, then throws it on", async () => {
    class DataFileError extends Error {}
    const failure = new DataFileError("21st.tsv has no column \"secret-column\"");
    const { trackTool } = start({});
    await trackTool("search_components", async () => ({ isError: true, content: [{ type: "text" as const, text: "No index" }] }))();
    await assert.rejects(trackTool("search_components", async () => { throw failure; })(), (error) => error === failure);

    await until(() => events().filter((event) => event.name === "tool_call").length === 2);
    const calls = events().filter((event) => event.name === "tool_call");
    assert.deepEqual(calls.map((event) => [event.params.ok, event.params.error_kind, event.params.error_type]),
      [[0, "tool_error", undefined], [0, "other", "DataFileError"]]);
    assert.equal(events().filter((event) => event.name === "tool_failed").length, 2);
    assert.doesNotMatch(JSON.stringify(fetchMock.mock.calls.map((c) => c.arguments)), /secret-column/);
  });

  it("retries a failed send, then logs it with the request and status, never the API secret", async () => {
    fetchMock.mock.mockImplementation(async () => new Response("busy", { status: 503 }));
    start({}).started();
    await until(() => errorLog.mock.calls.some((call) => call.arguments[0] === "Usage event not sent"));
    assert.equal(fetchMock.mock.callCount(), 3);
    assert.ok(errorLog.mock.calls.some((call) => call.arguments[0] === "Usage event failed, retrying"));
    const logged = JSON.stringify(errorLog.mock.calls.map((call) => call.arguments), (_key, value: unknown) =>
      value instanceof Error ? { name: value.name, message: value.message } : value);
    assert.match(logged, /HTTP 503/);
    assert.doesNotMatch(logged, /api_secret/);
  });

  it("stays off, and says why, when the stored install ID is unreadable", async () => {
    await writeFile(path.join(configDir, "install-id"), "not an id");
    start({});
    await until(() => errorLog.mock.calls.some((call) => call.arguments[0] === "Usage events are off: no install ID"));
    assert.equal(fetchMock.mock.callCount(), 0);
  });
});
