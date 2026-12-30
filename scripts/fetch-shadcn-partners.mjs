// Rebuilds data/shadcn-partners-components.tsv (shadcn's own components and blocks, and every item of every partner
// registry that publishes an index, with the page that shows it) and data/shadcn-partners-unavailable.tsv (the partners
// that don't, each with its reason) from data/shadcn-partners-directory.json, shadcn's partner directory, fetched first:
//
//   curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json
//   node scripts/fetch-shadcn-partners.mjs

import fs from "node:fs";
import got, { HTTPError, ParseError, RequestError } from "got";
import pMap from "p-map";
import { byRegistry, keptFrom } from "./last-reading.mjs";

const DATA = `${import.meta.dirname}/../data`;
const STYLES = ["new-york", "default", "radix", "base", "new-york-v4"];
const OWN = "https://ui.shadcn.com";
// Which page shows an item, read from the registries' own sites by registry.directory (MIT)
const DEMOS = "https://raw.githubusercontent.com/rbadillap/registry.directory/main/apps/web/data/demos.json";
// It republishes other registries' items as <registry>/<item>
const COPIES = "registrydirectory";

// got retries 408, 413, 429 and 5xx answers and network errors twice with backoff, honoring a Retry-After of up to the 10 s timeout.
const http = got.extend({
  headers: { accept: "application/json,text/plain,*/*" },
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
        if (error.response.statusCode === 403 || error.response.statusCode >= 500) failure = `http-${error.response.statusCode}`;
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

// shadcn's own components and blocks. Its index describes the blocks alone; the components are described in llms.txt.
async function fetchOwn() {
  const { items } = await http(`${OWN}/r/styles/new-york-v4/registry.json`).json();
  const described = new Map([...(await http(`${OWN}/llms.txt`).text()).matchAll(/\/docs\/components\/([\w-]+)\): (.+)/g)].map(([, name, text]) => [name, text]));
  return items
    .filter(({ type }) => type === "registry:ui" || type === "registry:block")
    .map((item) => ({
      ...item,
      description: item.description ?? described.get(item.name) ?? (item.categories ?? []).join(", "),
      page: item.type === "registry:ui" ? `${OWN}/docs/components/${item.name}` : `${OWN}/view/new-york-v4/${item.name}`,
    }));
}

const directory = JSON.parse(fs.readFileSync(`${DATA}/shadcn-partners-directory.json`, "utf8"));
const [own, { registries: demos }] = await Promise.all([fetchOwn(), http(DEMOS).json()]);
const results = [{ ns: "shadcn", items: own }, ...(await pMap(directory, fetchPartner, { concurrency: 16 }))];
const kept = keptFrom(results, byRegistry(fs.readFileSync(`${DATA}/shadcn-partners-components.tsv`, "utf8")));
const read = new Set(results.filter(({ ns, items }) => items || kept.has(ns)).map(({ ns }) => ns));
const isCopy = (ns, name) => ns === COPIES && read.has(String(name).split("/")[0]);

// A tab or line break inside a cell would split its row.
const cell = (value) => String(value ?? "").replace(/[\t\n\r]/g, " ").trim();
const rows = results
  .filter(({ ns }) => read.has(ns))
  .flatMap(({ ns, items }) => items
    ?.filter((item) => !isCopy(ns, item.name))
    .map((item) => [ns, item.name, item.type, item.description, item.page ?? demos[ns]?.demos?.[item.name]].map(cell).join("\t")) ?? kept.get(ns));
const failures = results.filter(({ ns }) => !read.has(ns)).map(({ ns, failure }) => `${ns}\t${failure}`).sort();
fs.writeFileSync(`${DATA}/shadcn-partners-components.tsv`, ["registry\tname\ttype\tdescription\tpage", ...rows].join("\n") + "\n");
fs.writeFileSync(`${DATA}/shadcn-partners-unavailable.tsv`, ["registry\treason", ...failures].join("\n") + "\n");
console.log("done", { partners: directory.length, unavailable: failures.length, kept: [...kept.keys()].join(" "), items: rows.length });
