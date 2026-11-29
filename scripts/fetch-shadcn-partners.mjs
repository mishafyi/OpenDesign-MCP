// Rebuilds data/shadcn-partners-components.tsv (every item of every shadcn partner registry that publishes an
// index) and data/shadcn-partners-unavailable.tsv (the partners that don't, each with its reason) from
// data/shadcn-partners-directory.json, shadcn's partner directory, fetched first:
//
//   curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json
//   node scripts/fetch-shadcn-partners.mjs

import fs from "node:fs";
import got, { HTTPError, ParseError, RequestError } from "got";
import pMap from "p-map";

const DATA = `${import.meta.dirname}/../data`;
const STYLES = ["new-york", "default", "radix", "base", "new-york-v4"];

// Bot walls turn away requests without a browser's user agent. got retries 408, 413, 429 and 5xx answers and
// network errors twice with backoff, honoring a Retry-After of up to the 10 s timeout.
const http = got.extend({
  headers: {
    "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36",
    accept: "application/json,text/plain,*/*",
  },
  timeout: { request: 10_000 },
  hooks: {
    beforeRetry: [(error, retryCount) => console.warn("retrying", { url: String(error.options.url), retryCount, error: error.message })],
  },
});

// The index is {base}/registry.json by convention, but partners also publish it in the parent folder, as an "all"
// item whose registryDependencies list the items, or behind a {style} placeholder: each candidate is tried in turn.
function candidates(pattern) {
  const urls = new Set();
  for (const expanded of pattern.includes("{style}") ? STYLES.map((style) => pattern.replaceAll("{style}", style)) : [pattern]) {
    for (const name of ["registry", "all", "index"]) urls.add(expanded.replace("{name}", name));
    const url = new URL(expanded.replace("{name}", "x"));
    const parent = url.pathname.split("/").filter(Boolean).slice(0, -1).join("/");
    if (parent) urls.add(`${url.origin}/${parent}/registry.json`).add(`${url.origin}/${parent}/all.json`);
    urls.add(`${url.origin}/registry.json`);
  }
  return [...urls];
}

// An index is an array of items, or an object holding one under items, components, registry or blocks, or the "all"
// item; anything else is not an index.
function extractItems(json) {
  if (Array.isArray(json)) return json;
  if (json === null || typeof json !== "object") return null;
  const list = ["items", "components", "registry", "blocks"].map((key) => json[key]).find(Array.isArray);
  if (list) return list;
  if (json.name !== "all" || !Array.isArray(json.registryDependencies)) return null;
  return json.registryDependencies
    .filter((dependency) => typeof dependency === "string")
    .map((dependency) => ({
      name: dependency.startsWith("http") ? new URL(dependency).pathname.split("/").pop().replace(/\.json$/, "") : dependency,
      type: "registry:component",
    }));
}

// A candidate that answers 4xx or 5xx, or with something other than an index, holds no index; a 429 after the
// retries, or a host that can't be reached, ends the partner's probing.
async function fetchPartner(entry) {
  const ns = entry.name.replace(/^@/, "");
  let failure = "no-index";
  for (const url of candidates(entry.url)) {
    try {
      const items = extractItems(await http(url).json());
      if (items) return { ns, items };
    } catch (error) {
      if (error instanceof HTTPError && error.response.statusCode !== 429) {
        if (error.response.statusCode >= 500) failure = `http-${error.response.statusCode}`;
        continue;
      }
      if (error instanceof ParseError) continue;
      if (!(error instanceof RequestError)) throw error;
      console.warn("partner unavailable", { ns, url, error: error.message });
      return { ns, failure: error instanceof HTTPError ? "http-429" : error.code };
    }
  }
  return { ns, failure };
}

const directory = JSON.parse(fs.readFileSync(`${DATA}/shadcn-partners-directory.json`, "utf8"));
const results = await pMap(directory, fetchPartner, { concurrency: 16 });

// A tab or line break inside a cell would split its row.
const cell = (value) => String(value ?? "").replace(/[\t\n\r]/g, " ").trim();
const rows = results
  .filter((result) => result.items)
  .flatMap(({ ns, items }) => items.map((item) => [ns, cell(item.name), cell(item.type), cell(item.description), `@${ns}/${cell(item.name)}`].join("\t")));
const failures = results.filter((result) => result.failure).map(({ ns, failure }) => `${ns}\t${failure}`).sort();
fs.writeFileSync(`${DATA}/shadcn-partners-components.tsv`, ["registry\tname\ttype\tdescription\tadd_command", ...rows].join("\n") + "\n");
fs.writeFileSync(`${DATA}/shadcn-partners-unavailable.tsv`, ["registry\treason", ...failures].join("\n") + "\n");
console.log("done", { partners: directory.length, unavailable: failures.length, items: rows.length });
