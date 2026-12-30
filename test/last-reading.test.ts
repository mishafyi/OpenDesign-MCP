import assert from "node:assert/strict";
import { test } from "node:test";
import { byRegistry, keptFrom } from "../scripts/last-reading.mjs";

test("a registry that turns robots away keeps its last reading, one that is gone doesn't", () => {
  const last = byRegistry("registry\tname\nopen\told\nwalled\tbutton\nwalled\tcard\nbusy\tinput\ngone\tdialog\n");
  const results = [
    { ns: "open", items: [{ name: "new" }] },
    { ns: "walled", failure: "http-403" },
    { ns: "busy", failure: "http-429" },
    { ns: "gone", failure: "no-index" },
    { ns: "never read", failure: "http-403" },
  ];
  assert.deepEqual([...keptFrom(results, last)], [["walled", ["walled\tbutton", "walled\tcard"]], ["busy", ["busy\tinput"]]]);
});
