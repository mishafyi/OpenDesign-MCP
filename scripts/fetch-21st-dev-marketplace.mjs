// Pulls the 21st.dev component inventory with full social metrics.
//
// 21st.dev is NOT in the canonical shadcn partner directory and does not
// publish a `registry.json` index. It uses its own tRPC API (discovered by
// watching browser network traffic):
//
//   GET https://21st.dev/api/trpc/demos.list?batch=1&input=<url-encoded JSON>
//
// Input schema: {"0":{"json":{"sortBy":<enum>,"limit":<1-200>,"cursor":<N>}}}
//   - sortBy required: "downloads" | "likes" | "bookmarks" | "date" | "recommended"
//   - limit: max 200 per response
//   - cursor: for deep pagination. IMPORTANT: offset-based pagination caps at
//     ~200 items per sort; cursor-based pagination goes to the end of the DB.
//     Always use cursor (not offset) for full sweeps.
//
// Strategy:
//   1. Primary sweep by `sortBy: "date"` with cursor — reliably paginates to end.
//   2. Backup sweeps by bookmarks/likes/downloads/recommended to catch anything
//      the date sweep missed (usually zero in practice).
//
// Usage:
//   node docs/features/ui-components/shadcn-component-registry/fetch-21st-dev-marketplace.mjs
//
// Expected runtime: ~4 min (serial fetches, ~100 requests: a ~46-page date
// sweep plus four backup sweeps).
// Expected output (2026-09): ~5,900 components × 636 authors, ~2.8 MB TSV.

import fs from "node:fs";

// Self-locating: writes next to this script (the old hardcoded absolute path
// broke when the folder moved, 2026-07).
const OUT = `${import.meta.dirname}/21st-dev-marketplace-components.tsv`;
const LIMIT = 200;

async function fetchPage(cursor, sortBy) {
  const input = { 0: { json: { sortBy, limit: LIMIT, cursor } } };
  const enc = encodeURIComponent(JSON.stringify(input));
  const url = `https://21st.dev/api/trpc/demos.list?batch=1&input=${enc}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`cursor=${cursor} sort=${sortBy} → HTTP ${res.status}`);
  const j = await res.json();
  return j[0]?.result?.data?.json?.items || [];
}

async function fetchSweep(sortBy, seen, all, maxEmpty) {
  let cursor = 0;
  let empty = 0;
  while (true) {
    let items;
    try { items = await fetchPage(cursor, sortBy); }
    catch (e) { console.log(`[${sortBy} cursor ${cursor}] ERR ${e.message} — stopping`); break; }
    if (items.length === 0) break;
    let added = 0;
    for (const it of items) {
      const slug = it?.component_data?.component_slug;
      const author = it?.component_data?.user?.username ?? it?.user_data?.username ?? "";
      const key = `${author}/${slug}`;
      if (!slug || seen.has(key)) continue;
      seen.add(key);
      all.push(it);
      added++;
    }
    process.stdout.write(`[${sortBy} cursor ${cursor}] +${added} (total ${all.length})\n`);
    if (items.length < LIMIT) break;
    if (added === 0) { if (++empty >= maxEmpty) break; } else { empty = 0; }
    cursor += LIMIT;
  }
}

const all = [];
const seen = new Set();
await fetchSweep("date", seen, all, 5);
for (const sortBy of ["bookmarks", "likes", "downloads", "recommended"]) {
  await fetchSweep(sortBy, seen, all, 3);
}

const header = [
  "author", "slug", "demo_slug", "name", "description", "registry",
  "likes", "bookmarks", "downloads", "view_count",
  "display_name", "author_name",
  "tags", "dependencies", "registry_deps",
  "license", "is_public", "preview_url", "install_url",
];
const rows = [header.join("\t")];
all.sort((a, b) => (b.bookmarks_count ?? 0) - (a.bookmarks_count ?? 0));

// TSV-safe cell: strip tabs/newlines (a stray one splits a row and breaks the
// grep recipes this file exists for), keep 0/numbers ("?? " so 0 survives; a
// blanket `|| ""` would blank a 0-count). Applied to EVERY field — not just the
// hand-picked few — after an earlier cut left ~161 rows split by newlines in
// un-cleaned fields (tags, slugs, preview_url).
const cell = (s) => String(s ?? "").replace(/[\t\n\r]/g, " ").trim();

for (const it of all) {
  const cd = it.component_data || {};
  const ud = it.user_data || {};
  const user = cd.user || {};
  const author = user.username || ud.username || "";
  const tags = (it.tags || []).map(t => t.slug).join(",");
  const deps = Object.keys(cd.dependencies || {}).join(",");
  const regDeps = (cd.direct_registry_dependencies || []).join(",");
  rows.push([
    author, cd.component_slug, it.demo_slug,
    cd.name, cd.description, cd.registry,
    cd.likes_count, it.bookmarks_count, cd.downloads_count, it.view_count,
    ud.display_name || user.display_name,
    user.name || ud.name,
    tags, deps, regDeps,
    cd.license,
    cd.is_public === true ? "true" : cd.is_public === false ? "false" : "",
    cd.preview_url,
    `https://21st.dev/r/${author}/${cd.component_slug}`,
  ].map(cell).join("\t"));
}

fs.writeFileSync(OUT, rows.join("\n") + "\n");
console.log(`\n=== ${all.length} unique components written to ${OUT} ===`);
console.log(`Size: ${(fs.statSync(OUT).size / 1024).toFixed(1)}KB`);
