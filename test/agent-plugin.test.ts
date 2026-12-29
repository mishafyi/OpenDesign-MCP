import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { COPIES, FILES, ROOT, written } from "../scripts/agent-plugin.ts";

test("what the plugin stores read is up to date: node scripts/agent-plugin.ts", () => {
  for (const [file, content] of Object.entries(FILES)) assert.equal(readFileSync(join(ROOT, file), "utf8"), written(content), file);
  for (const [from, to] of Object.entries(COPIES)) {
    const listed = statSync(join(ROOT, from)).isDirectory() ? readdirSync(join(ROOT, from), { recursive: true, encoding: "utf8" }).filter((path) => path.includes(".")) : [""];
    for (const path of listed) assert.ok(readFileSync(join(ROOT, to, path)).equals(readFileSync(join(ROOT, from, path))), join(to, path));
  }
});
