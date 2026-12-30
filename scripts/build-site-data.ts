// Writes site/data/needs.json: for each need in site/lib/needs.ts the best component of each shadcn registry, found by the server's
// own search, and whether its demo page lets itself be shown in another one. After `npm run build`, a few minutes:
//
//   node scripts/build-site-data.ts
import { writeFileSync } from "node:fs";
import { setTimeout } from "node:timers/promises";
import got, { RequestError } from "got";
import pMap from "p-map";
import { openIndex } from "../dist/database.js";
import { addressOf } from "../dist/items.js";
import { searchIn, wordsOf, type Item } from "../dist/search.js";
import { NEEDS } from "../site/lib/needs.ts";
import packageJson from "../package.json" with { type: "json" };

const SHOWN = 12;
/** Of these at most eight that can be seen live, which come first */
const LIVE = 8;
/** How many registries' items are looked at for them */
const CONSIDERED = 40;
/** Enough of the best to leave a dozen authors */
const READ = 200;
/** The site is about React components: no icon sets, and no registries for Vue, Svelte or Solid */
const LEFT_OUT = /icon|svgl|lucide|vue|svelte|solid/;
/** What registries add to a name that says nothing about the component: hero-section-8 is a hero */
const FILLERS = new Set("section block component demo basic default simple standard ui shadcnui js ts css tw".split(" "));

const http = got.extend({
  headers: { "user-agent": "Mozilla/5.0 (compatible; opendesign-mcp; +https://github.com/mishafyi/OpenDesign-MCP)" },
  timeout: { request: 15_000 },
  retry: { limit: 1 },
});

/** A demo page as the site can use it: shown in a frame, or only linked */
interface Demo {
  readonly page: string;
  readonly framed: boolean;
}
const NONE: Demo = { page: "", framed: false };
/** Between two pages of one site */
const PAUSE = 700;

async function demoOf(page: string): Promise<Demo> {
  const { headers } = await http(page);
  const policy = String(headers["content-security-policy"] ?? "");
  return { page, framed: headers["x-frame-options"] === undefined && !policy.includes("frame-ancestors") };
}

/** One site's demo pages, one after another. A page that is gone is left out; a site that says it is asked too much is asked no more. */
async function demosOf(pages: readonly string[]): Promise<readonly (readonly [string, Demo])[]> {
  const demos: (readonly [string, Demo])[] = [];
  for (const page of pages) {
    try {
      demos.push([page, await demoOf(page)]);
    } catch (error) {
      if (!(error instanceof RequestError)) throw error;
      console.warn("demo page left out", { page, error: error.message });
      demos.push([page, NONE]);
      if (error.response?.statusCode === 429) return [...demos, ...pages.slice(demos.length).map((left) => [left, { page: left, framed: false }] as const)];
    }
    await setTimeout(PAUSE);
  }
  return demos;
}

const index = await openIndex(packageJson.version);
const { search, matchParts } = searchIn(index);

const telling = (name: string): string => wordsOf(name).filter((word) => !FILLERS.has(word) && !/^v?\d+$/.test(word)).join(" ");

/** One item per registry: first those named just like the need, then the others the search finds best */
function bestOf(query: string): readonly Item[] {
  const found = search({ words: wordsOf(query), source: "shadcn", kind: "", limit: READ }).items
    .filter(({ kind, author, slug }) => /block|component|ui|page/.test(kind) && !LEFT_OUT.test(author) && !(LEFT_OUT.test(slug) && !LEFT_OUT.test(query)));
  const named = Map.groupBy(found, ({ slug }) => telling(slug.split("/").at(-1) ?? "") === telling(query));
  const seen = new Set<string>();
  return [...(named.get(true) ?? []), ...(named.get(false) ?? [])].filter(({ author }) => !seen.has(author) && seen.add(author)).slice(0, CONSIDERED);
}

/** A description as the index keeps it can end inside a word */
const whole = (text: string): string => (text.length < 240 ? text : `${text.slice(0, text.lastIndexOf(" "))}…`);

const needs = NEEDS.map((need) => ({ ...need, items: bestOf(need.query), registries: matchParts([need.query, need.query], 1).total }));
const pages = [...new Set(needs.flatMap(({ items }) => items.map(({ page }) => page)))].filter(Boolean);
const sites = Map.groupBy(pages, (page) => new URL(page).hostname);
const demos = new Map((await pMap(sites.values(), demosOf, { concurrency: 16 })).flat());
const written = needs.map(({ slug, name, group, query, items, registries }) => {
  const known = items.map((item) => ({ item, demo: demos.get(item.page) ?? NONE }));
  const live = known.filter(({ item, demo }) => demo.framed && telling(item.slug.split("/").at(-1) ?? "") === telling(query)).slice(0, LIVE);
  const others = known.filter((entry) => !live.includes(entry)).slice(0, SHOWN - live.length);
  return {
    slug, name, group, registries,
    items: [...live, ...others].map(({ item, demo }) => ({
      address: addressOf(item),
      author: item.author,
      description: telling(item.description) === telling(item.slug) ? "" : whole(item.description),
      stars: item.popularity,
      ...demo,
      framed: live.some((entry) => entry.item === item),
    })),
  };
});
const registries = Number(index.prepare("SELECT count(*) AS total FROM authors WHERE source = 'shadcn'").get()?.total);
writeFileSync(new URL("../site/data/needs.json", import.meta.url), `${JSON.stringify({ registries, needs: written }, null, 1)}\n`);
console.log("written", { registries, needs: written.length, fewest: Math.min(...written.map(({ items }) => items.length)), demos: [...demos.values()].filter(({ page }) => page).length, framed: [...demos.values()].filter(({ framed }) => framed).length });
for (const { name, items } of written.filter((need) => need.items.length < 6)) console.log("few:", name, items.length);
