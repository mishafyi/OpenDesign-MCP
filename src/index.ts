#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { indexFile, openIndex } from "./database.js";
import { addressOf, line, namedBy, SOURCES } from "./items.js";
import { searchIn, SOURCE_KEYS, wordsOf, type Found, type Index, type Item, type SourceKey } from "./search.js";
import { pictureOf, writePage } from "./show.js";
import { RESULTS, startTelemetry } from "./telemetry.js";

const { version } = z.object({ version: z.string() }).parse(JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")));

const WEB: readonly SourceKey[] = ["shadcn", "21st", "uiverse"];

/** One source's results: those with every word of the query, then, when they are few, the closest others */
function section(source: SourceKey, { total, items, closest }: Found): string {
  const { title, install } = SOURCES[source];
  if (items.length + closest.length === 0) return `## ${title}: no matches`;
  const count = total === 0 ? "none with every word" : `${total.toLocaleString("en-US")} ${total === 1 ? "match" : "matches"}${total > items.length ? `, the best ${items.length}` : ""}`;
  return [
    `## ${title}: ${count}`,
    `Install: ${install}`,
    ...items.map(line),
    ...(closest.length > 0 ? [`${items.length > 0 ? "Then the" : "The"} closest, with some of the words:`, ...closest.map(line)] : []),
  ].join("\n");
}

const server = new McpServer(
  { name: "opendesign", version },
  {
    instructions: [
      "OpenDesign MCP: an index of UI components to install instead of writing one. It holds shadcn's own components and blocks, every item of every partner registry in shadcn's directory that publishes an index, the 21st.dev marketplace, and UIverse.io's copy-paste CSS and Tailwind elements. For apps, it holds the Swift Package Index's packages.",
      "Before writing a UI component, search_components for one; an item close to the need, composed or restyled, beats a new one. For a whole page, match_parts finds registries that have all its parts in one style. When looks decide, show_components puts the candidates on one page for the person. In an iOS or Mac app, look for Apple's own view first, then search with source \"swift\".",
      "shadcn items install with `npx shadcn@latest add <item>`; `npx shadcn@latest view <item>` shows an item's files first. A 21st.dev item installs from its URL with a 21st API key (https://21st.dev/mcp): `npx shadcn@latest add \"<url>?api_key=$API_KEY_21ST\"`. UIverse elements aren't shadcn items: copy the code from the element's page.",
      `For a search the tools can't express, ask the index itself with sqlite3: ${indexFile(version)}, tables items and authors.`,
    ].join("\n\n"),
  },
);

const { trackTool, started, watch } = startTelemetry({
  version,
  client: () => server.server.getClientVersion(),
  env: process.env,
  configDir: path.join(process.env["XDG_CONFIG_HOME"] ?? path.join(homedir(), ".config"), "opendesign-mcp"),
});

let opened: Promise<Index> | undefined;
/** The first call builds the index, in about five seconds; a failed build is tried again at the next call */
function searchIndex(): Promise<Index> {
  opened ??= openIndex(version).then(searchIn).catch((error: unknown) => {
    opened = undefined;
    throw error;
  });
  return opened;
}

server.registerTool(
  "search_components",
  {
    title: "Search UI components",
    description:
      "Finds components for a need, said in words or a whole sentence. Results come per source, the best first: how well the item's name and description fit, then the stars of its registry (shadcn), its bookmarks (21st.dev), favorites (UIverse) or stars (Swift packages). An author gets three places at most, unless the query names the author. Each line says what installs the item and, after \"see\", the page that shows it.",
    inputSchema: z.object({
      query: z.string().trim().min(1).max(200).describe('What the component is or does, a library or an author, e.g. "date range picker", "pricing cards with a yearly toggle", "motion carousel"'),
      source: z.enum(SOURCE_KEYS).optional().describe("One source only: shadcn (its own components and the partner registries), 21st (21st.dev), uiverse (UIverse.io) or swift (Swift packages, for SwiftUI and UIKit). Unset, the three for the web."),
      type: z
        .string()
        .trim()
        .min(1)
        .max(40)
        .optional()
        .describe("Only items whose kind contains this: shadcn's registry:block, registry:ui, registry:component, registry:hook…; 21st.dev's ui, blocks, hooks, icons; UIverse's button, loader, card, switch, checkbox, input, pattern, radio, tooltip; a Swift package's GitHub topics, such as swiftui"),
      limit: z.number().int().min(1).max(50).optional().describe("Results per source, 10 when unset"),
    }),
    annotations: { title: "Search UI components", readOnlyHint: true, openWorldHint: false },
  },
  trackTool("search_components", async ({ query, source, type, limit }) => {
    const { search } = await searchIndex();
    const words = wordsOf(query);
    const found = (source === undefined ? WEB : [source]).map((key) => ({ key, found: search({ words, source: key, kind: type ?? "", limit: limit ?? 10 }) }));
    return {
      content: [{ type: "text", text: [`# Components for "${query}"`, ...found.map((entry) => section(entry.key, entry.found))].join("\n\n") }],
      _meta: { [RESULTS]: found.reduce((sum, entry) => sum + entry.found.total + entry.found.closest.length, 0) },
    };
  }),
);

const PARTS_SHOWN = 5;
server.registerTool(
  "match_parts",
  {
    title: "Find matching parts for a page",
    description:
      "Finds the shadcn registries that have every part a page needs (a hero, pricing, an FAQ, a footer), so its parts share one design instead of looking like several websites. Answers with those registries, the best first, and each one's best item per part. For one component, use search_components.",
    inputSchema: z.object({
      parts: z.array(z.string().trim().min(1).max(60)).min(2).max(10).describe('The parts as registries name them, one or two words each: ["hero", "pricing", "faq", "testimonials", "footer"]'),
      limit: z.number().int().min(1).max(20).optional().describe(`Registries to list, ${PARTS_SHOWN} when unset`),
    }),
    annotations: { title: "Find matching parts for a page", readOnlyHint: true, openWorldHint: false },
  },
  trackTool("match_parts", async ({ parts, limit }) => {
    const { matchParts } = await searchIndex();
    const { total, sets, missing } = matchParts(parts, limit ?? PARTS_SHOWN);
    const had = parts.filter((part) => !missing.includes(part));
    const heading = total > 0
      ? `# ${total} ${total === 1 ? "registry has" : "registries have"} ${parts.join(", ")}${total > sets.length ? `; the best ${sets.length}` : ""}`
      : `# No registry has every part; the closest, without ${missing.join(", ")}`;
    const sections = sets.map(({ items }) => {
      const [first] = items;
      const stars = first?.popularity ? ` · ${first.popularity.toLocaleString("en-US")} stars` : "";
      return [`## @${first?.author ?? ""}${stars}`, ...items.map((item, at) => `- ${had[at]}: ${line(item).slice(2)}`)].join("\n");
    });
    return { content: [{ type: "text", text: [heading, `Install: ${SOURCES.shadcn.install}`, ...sections].join("\n\n") }], _meta: { [RESULTS]: total } };
  }),
);

/** An item the index doesn't hold, asked for by its address */
class UnknownItemError extends Error {}

server.registerTool(
  "show_components",
  {
    title: "Show components side by side",
    description:
      "Shows chosen components before one is installed. Writes one page with all of them side by side, a picture or the live demo each, and answers with its file: open that for the person, who picks by looks. The answer also holds the pictures there are (21st.dev's), so you see them too.",
    inputSchema: z.object({
      items: z.array(z.string().trim().min(3)).min(1).max(12).describe('The items as search_components writes them: "@magicui/marquee", "https://21st.dev/r/author/item"'),
    }),
    annotations: { title: "Show components side by side", readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  },
  trackTool("show_components", async ({ items: addresses }) => {
    const { find } = await searchIndex();
    const found = addresses.map((address) => {
      const named = namedBy(address);
      return { address, item: named && find(named) };
    });
    const unknown = found.filter(({ item }) => item === undefined).map(({ address }) => address);
    if (unknown.length > 0) throw new UnknownItemError(`${unknown.join(", ")} ${unknown.length === 1 ? "isn't" : "aren't"} in the index; write items as search_components does.`);
    const items = found.flatMap(({ item }): Item[] => (item ? [item] : []));
    const [{ file, looks }, pictures] = await Promise.all([writePage(items), Promise.allSettled(items.filter(({ picture }) => picture).map(pictureOf))]);
    const problems = [
      ...looks.filter(({ problem }) => problem).map(({ item, problem }) => `${addressOf(item)}: ${problem}`),
      ...pictures.filter((result) => result.status === "rejected").map(({ reason }) => String(reason)),
    ];
    return {
      content: [
        { type: "text", text: [`All ${items.length} side by side: ${file}\nOpen it for the person.`, items.map(line).join("\n"), ...(problems.length > 0 ? [`Not shown:\n${problems.join("\n")}`] : [])].join("\n\n") },
        ...pictures.flatMap((result) => (result.status === "fulfilled"
          ? [{ type: "text" as const, text: result.value.address }, { type: "image" as const, data: result.value.data, mimeType: result.value.mimeType }]
          : [])),
      ],
      _meta: { [RESULTS]: items.length },
    };
  }),
);

server.server.oninitialized = () => {
  started();
  // Ready by the first search. A failure is that search's to report: it asks again.
  searchIndex().catch(() => undefined);
};
await server.connect(watch(new StdioServerTransport()));
