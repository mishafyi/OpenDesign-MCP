import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

/** What the index held on December 29, 2026, less a tenth: a refresh that lost more has read something wrong */
const LEAST = {
  "shadcn-partners-components.tsv": 180_000,
  "shadcn-registries.tsv": 480,
  "21st-dev-marketplace-components.tsv": 8_800,
  "uiverse-components.tsv": 3_900,
  "swift-packages.tsv": 11_000,
} as const;

test("the data files are whole", () => {
  for (const [file, least] of Object.entries(LEAST)) {
    const [header = "", ...rows] = readFileSync(join(import.meta.dirname, "../data", file), "utf8").replace(/\n$/, "").split("\n");
    assert.ok(rows.length >= least, `${file} has ${rows.length} rows, at least ${least} expected`);
    const cells = header.split("\t").length;
    assert.equal(rows.findIndex((row) => row.split("\t").length !== cells), -1, `${file} has a row of another length`);
  }
});

test("shadcn's own components are in it", () => {
  const rows = readFileSync(join(import.meta.dirname, "../data/shadcn-partners-components.tsv"), "utf8");
  for (const name of ["button", "dialog", "sidebar", "dashboard-01"]) assert.match(rows, new RegExp(`^shadcn\t${name}\t`, "m"));
});
