// Rebuilds data/21st-dev-marketplace-components.tsv: every component on the 21st.dev marketplace with its likes,
// bookmarks, downloads and views, most bookmarked first. 21st.dev publishes no registry index, so this reads
// demos.list, the tRPC endpoint its pages call: {sortBy, limit, cursor}, sortBy one of date, bookmarks, likes,
// downloads and recommended, at most 200 items an answer. The recommended order reaches components the date order
// misses (285 of 9,867 on 2026-11-29); bookmarks, likes and downloads reached none beyond those two, so date and
// recommended are swept, each until it stops adding.
//
//   node scripts/fetch-21st-dev-marketplace.mjs

import fs from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import got from "got";
import * as z from "zod";

const OUT = `${import.meta.dirname}/../data/21st-dev-marketplace-components.tsv`;
const LIMIT = 200;
const PAUSE_MS = 1000;

// got retries 408, 413, 429 and 5xx answers and network errors twice with backoff, honoring Retry-After.
const http = got.extend({
  prefixUrl: "https://21st.dev/api/trpc/",
  timeout: { request: 60_000 },
  hooks: {
    beforeRetry: [(error, retryCount) => console.warn("retrying", { url: String(error.options.url), retryCount, error: error.message })],
  },
});

// The parts of an answer this script relies on; got throws SchemaValidationError if they change.
const Demo = z.looseObject({
  component_data: z.looseObject({ component_slug: z.string() }),
});
const DemosList = z.tuple([z.object({ result: z.object({ data: z.object({ json: z.object({ items: z.array(Demo) }) }) }) })]);

async function fetchPage(sortBy, cursor) {
  const input = JSON.stringify({ 0: { json: { sortBy, limit: LIMIT, cursor } } });
  const [page] = await http("demos.list", { searchParams: { batch: 1, input } }).json(DemosList);
  await sleep(PAUSE_MS);
  return page.result.data.json.items;
}

const author = (demo) => demo.component_data.user?.username ?? demo.user_data?.username ?? "";

// Each sweep ends at its last page, or after `patience` pages in a row that add nothing new.
const demos = new Map();
for (const [sortBy, patience] of [["date", 5], ["recommended", 3]]) {
  const before = demos.size;
  let idle = 0;
  for (let cursor = 0; idle < patience; cursor += LIMIT) {
    const items = await fetchPage(sortBy, cursor);
    const size = demos.size;
    for (const demo of items) {
      const key = `${author(demo)}/${demo.component_data.component_slug}`;
      if (!demos.has(key)) demos.set(key, demo);
    }
    if (items.length < LIMIT) break;
    idle = demos.size === size ? idle + 1 : 0;
  }
  console.log("swept", { sortBy, added: demos.size - before, total: demos.size });
}

// A tab or line break inside a cell would split its row; a count of 0 stays 0.
const cell = (value) => String(value ?? "").replace(/[\t\n\r]/g, " ").trim();
const header = [
  "author", "slug", "demo_slug", "name", "description", "registry",
  "likes", "bookmarks", "downloads", "view_count",
  "display_name", "author_name",
  "tags", "dependencies", "registry_deps",
  "license", "is_public", "preview_url", "install_url",
];
const rows = [...demos.values()]
  .toSorted((a, b) => (b.bookmarks_count ?? 0) - (a.bookmarks_count ?? 0))
  .map((demo) => {
    const component = demo.component_data;
    const user = component.user ?? {};
    const userData = demo.user_data ?? {};
    return [
      author(demo), component.component_slug, demo.demo_slug, component.name, component.description, component.registry,
      component.likes_count, demo.bookmarks_count, component.downloads_count, demo.view_count,
      userData.display_name || user.display_name, user.name || userData.name,
      (demo.tags ?? []).map((tag) => tag.slug).join(","),
      Object.keys(component.dependencies ?? {}).join(","),
      (component.direct_registry_dependencies ?? []).join(","),
      component.license, component.is_public, component.preview_url,
      `https://21st.dev/r/${author(demo)}/${component.component_slug}`,
    ].map(cell).join("\t");
  });
fs.writeFileSync(OUT, [header.join("\t"), ...rows].join("\n") + "\n");
console.log("done", { components: rows.length });
