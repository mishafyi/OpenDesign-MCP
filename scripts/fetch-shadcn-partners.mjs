// Pulls the shadcn partner registry inventory.
//
// - Reads the 292 canonical partners from `shadcn-partners-directory.json`.
// - For each, probes a handful of candidate URLs to find the items index
//   (the shadcn convention is `{base}/registry.json`, but some partners
//   publish under `{parent}/registry.json`, or inside a single
//   `name:"all"` bundle via `registryDependencies`, or with a `{style}`
//   placeholder that needs substitution).
// - Writes `shadcn-partners-components.tsv` and `shadcn-partners-unavailable.tsv`.
//
// Usage:
//   node docs/features/ui-components/shadcn-component-registry/fetch-shadcn-partners.mjs
//
// Expected runtime: ~90s with concurrency=16.
// Expected output (2026-09): ~44,100 items across ~260 partners; ~31 failures.

import fs from "node:fs";

// Self-locating: writes/reads next to this script, so moving the folder does
// not strand the outputs (the old hardcoded absolute path did — 2026-07).
const dir = import.meta.dirname;
const known = JSON.parse(fs.readFileSync(`${dir}/shadcn-partners-directory.json`, "utf8"));

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36";
const HEADERS = { "User-Agent": UA, "Accept": "application/json,text/plain,*/*" };

function expandTemplates(urlPattern) {
  const styles = ["new-york", "default", "radix", "base", "new-york-v4"];
  if (urlPattern.includes("{style}")) {
    return styles.map(s => urlPattern.replaceAll("{style}", s));
  }
  return [urlPattern];
}

function candidates(urlPattern) {
  const cands = new Set();
  for (const expanded of expandTemplates(urlPattern)) {
    cands.add(expanded.replace("{name}", "registry"));
    cands.add(expanded.replace("{name}", "all"));
    cands.add(expanded.replace("{name}", "index"));
    try {
      const u = new URL(expanded.replace("{name}", "x"));
      const segs = u.pathname.split("/").filter(Boolean);
      if (segs.length > 1) {
        const parent = segs.slice(0, -1).join("/");
        cands.add(`${u.origin}/${parent}/registry.json`);
        cands.add(`${u.origin}/${parent}/all.json`);
      }
      cands.add(`${u.origin}/registry.json`);
    } catch {}
  }
  return [...cands];
}

function extractItems(json) {
  if (Array.isArray(json)) return json;
  for (const k of ["items", "components", "registry", "blocks"]) {
    if (Array.isArray(json[k])) return json[k];
  }
  // Single-item "all" bundle: extract names from registryDependencies.
  // Deps can be full URLs OR plain component names (creative-tim pattern).
  if (json.name === "all" && Array.isArray(json.registryDependencies)) {
    return json.registryDependencies.map(dep => {
      if (typeof dep !== "string") return null;
      if (dep.startsWith("http")) {
        try {
          const u = new URL(dep);
          const name = u.pathname.split("/").pop().replace(/\.json$/, "");
          return { name, type: "registry:component", description: "" };
        } catch { return null; }
      }
      return { name: dep, type: "registry:component", description: "" };
    }).filter(Boolean);
  }
  return null;
}

async function tryFetch(url, timeoutMs = 10000) {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    const res = await fetch(url, { signal: ctrl.signal, redirect: "follow", headers: HEADERS });
    clearTimeout(t);
    if (res.status === 429) return { url, rateLimited: true };
    if (!res.ok) return null;
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { return null; }
    const items = extractItems(json);
    if (!items) return null;
    return { url, items };
  } catch { return null; }
}

async function fetchOne(entry) {
  const ns = entry.name.replace(/^@/, "");
  let rateLimited = false;
  for (const cand of candidates(entry.url)) {
    const got = await tryFetch(cand);
    if (got?.rateLimited) { rateLimited = true; continue; }
    if (got) return { ns, ok: true, url: got.url, count: got.items.length, items: got.items };
  }
  if (rateLimited) {
    await new Promise(r => setTimeout(r, 3000));
    for (const cand of candidates(entry.url)) {
      const got = await tryFetch(cand);
      if (got?.rateLimited) continue;
      if (got) return { ns, ok: true, url: got.url, count: got.items.length, items: got.items };
    }
    return { ns, ok: false, reason: "rate-limited" };
  }
  return { ns, ok: false, reason: "no-index" };
}

async function runParallel(entries, concurrency = 16) {
  const results = [];
  let idx = 0;
  await Promise.all(Array(concurrency).fill().map(async () => {
    while (idx < entries.length) {
      const i = idx++;
      results[i] = await fetchOne(entries[i]);
      process.stdout.write(`[${i + 1}/${entries.length}] @${results[i].ns}: ${results[i].ok ? results[i].count : results[i].reason}\n`);
    }
  }));
  return results;
}

const results = await runParallel(known);
const successful = results.filter(r => r.ok);
const failed = results.filter(r => !r.ok);

// TSV-safe cell: strip tabs/newlines from EVERY field (not just description —
// a stray control char in name/type would split a row and break the grep
// recipes this file exists for; matches the 21st.dev script's `cell`).
const cell = (s) => String(s ?? "").replace(/[\t\n\r]/g, " ").trim();
const rows = ["registry\tname\ttype\tdescription\tadd_command"];
let total = 0;
for (const r of successful) {
  for (const it of r.items) {
    const name = cell(it.name);
    rows.push([r.ns, name, cell(it.type), cell(it.description), `@${r.ns}/${name}`].join("\t"));
    total++;
  }
}
fs.writeFileSync(`${dir}/shadcn-partners-components.tsv`, rows.join("\n") + "\n");

const failedLines = failed.map(r => `${r.ns}\t${r.reason || "?"}`).sort();
fs.writeFileSync(`${dir}/shadcn-partners-unavailable.tsv`, "registry\treason\n" + failedLines.join("\n") + "\n");

console.log(`\n=== FINAL ===`);
console.log(`Successful: ${successful.length} / ${known.length}`);
console.log(`Failed: ${failed.length}`);
console.log(`Total items: ${total}`);
