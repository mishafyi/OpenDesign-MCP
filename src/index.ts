#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { RESULTS, startTelemetry } from "./telemetry.js";

/** A data file whose rows aren't the ones its fetch script writes. */
class DataFileError extends Error {}

/** The TSVs the scripts in scripts/ write; the package ships them beside dist/. */
const DATA = fileURLToPath(new URL("../data/", import.meta.url));
const { version } = z.object({ version: z.string() }).parse(JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")));

interface Source {
  readonly title: string;
  readonly file: string;
  /** The header its fetch script writes. */
  readonly columns: readonly string[];
  /** How its items are installed, said once above its results. */
  readonly install: string;
  /** The column `type` filters on. */
  readonly typeColumn: string;
  /** A query word found here ranks the item first. */
  readonly nameColumn: string;
  /** The count that ranks items next, most first. */
  readonly popularityColumn: string | null;
  readonly line: (cell: (column: string) => string) => string;
}

const count = (value: string): string => (value === "" ? "?" : Number(value).toLocaleString("en-US"));
const about = (text: string): string => (text === "" ? "" : ` — ${text.length > 200 ? `${text.slice(0, 199)}…` : text}`);

const SOURCE_KEYS = ["shadcn", "21st", "uiverse", "swift"] as const;
const SOURCES: Record<(typeof SOURCE_KEYS)[number], Source> = {
  shadcn: {
    title: "shadcn partner registries",
    file: "shadcn-partners-components.tsv",
    columns: ["registry", "name", "type", "description", "add_command"],
    install: "`npx shadcn@latest add <item>`; `npx shadcn@latest view <item>` shows its files first",
    typeColumn: "type",
    nameColumn: "name",
    popularityColumn: null,
    line: (cell) => `${cell("add_command")} · ${cell("type")}${about(cell("description"))}`,
  },
  "21st": {
    title: "21st.dev marketplace",
    file: "21st-dev-marketplace-components.tsv",
    columns: [
      "author", "slug", "demo_slug", "name", "description", "registry", "likes", "bookmarks", "downloads", "view_count",
      "display_name", "author_name", "tags", "dependencies", "registry_deps", "license", "is_public", "preview_url", "install_url",
    ],
    install: '`npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`, with a 21st API key (https://21st.dev/mcp; free accounts get a few installs a day)',
    typeColumn: "registry",
    nameColumn: "name",
    popularityColumn: "bookmarks",
    line: (cell) => `${cell("install_url")} · ${cell("name")} · ${cell("registry")} · ${count(cell("bookmarks"))} bookmarks${about(cell("description"))}`,
  },
  uiverse: {
    title: "UIverse.io",
    file: "uiverse-components.tsv",
    columns: ["author", "slug", "type", "theme", "tailwind", "favorites", "views", "url"],
    install: "not shadcn: copy the element's code from its page",
    typeColumn: "type",
    nameColumn: "type",
    popularityColumn: "favorites",
    line: (cell) => `${cell("url")} · ${cell("type")} · ${cell("theme")} · ${cell("tailwind") === "1" ? "Tailwind" : "CSS"} · ${count(cell("favorites"))} favorites`,
  },
  swift: {
    title: "Swift packages",
    file: "swift-packages.tsv",
    columns: ["owner", "name", "stars", "pushed", "license", "topics", "description"],
    install: "add the address in Xcode, File › Add Package Dependencies; swiftpackageindex.com/<owner>/<name> shows its platforms and Swift versions",
    typeColumn: "topics",
    nameColumn: "name",
    popularityColumn: "stars",
    line: (cell) =>
      `https://github.com/${cell("owner")}/${cell("name")} · ${count(cell("stars"))} stars · last push ${cell("pushed")} · ${cell("license") || "no license"}${about(cell("description"))}`,
  },
};

/** A source's rows, as their lines. */
function readRows(source: Source): readonly string[] {
  const [header, ...rows] = readFileSync(DATA + source.file, "utf8").trimEnd().split("\n");
  if (header !== source.columns.join("\t")) throw new DataFileError(`${DATA}${source.file}: the header isn't ${source.columns.join(", ")}`);
  return rows;
}

// ponytail: all four TSVs stay in memory (about 40 MB) from start; load on first search if that weighs on sessions.
const INDEX = SOURCE_KEYS.map((key) => ({ key, source: SOURCES[key], rows: readRows(SOURCES[key]) }));

function cells(source: Source, row: string): (column: string) => string {
  const values = row.split("\t");
  return (column) => {
    const value = values[source.columns.indexOf(column)];
    if (value === undefined) throw new DataFileError(`${DATA}${source.file}: a row has no ${column}: ${row.slice(0, 100)}`);
    return value;
  };
}

function holdsEvery(row: string, words: readonly string[]): boolean {
  const text = row.toLowerCase();
  return words.every((word) => text.includes(word));
}

/** One source's results: rows holding every word, those with the words in their name first, then the most popular. */
function section(source: Source, rows: readonly string[], words: readonly string[], type: string | undefined, limit: number): { found: number; text: string } {
  const hits = rows
    .filter((row) => holdsEvery(row, words))
    .map((row) => cells(source, row))
    .filter((cell) => type === undefined || cell(source.typeColumn).toLowerCase().includes(type.toLowerCase()))
    .map((cell) => ({
      cell,
      nameHits: words.filter((word) => cell(source.nameColumn).toLowerCase().includes(word)).length,
      popularity: source.popularityColumn === null ? 0 : Number(cell(source.popularityColumn)),
    }))
    .toSorted((a, b) => b.nameHits - a.nameHits || b.popularity - a.popularity);
  if (hits.length === 0) return { found: 0, text: `## ${source.title}: no matches` };
  return { found: hits.length, text: [
    `## ${source.title}: ${hits.length.toLocaleString("en-US")} matches${hits.length > limit ? `, the first ${limit}` : ""}`,
    `Install: ${source.install}`,
    ...hits.slice(0, limit).map(({ cell }) => `- ${source.line(cell)}`),
  ].join("\n") };
}

const server = new McpServer(
  { name: "opendesign", version },
  {
    instructions: [
      "OpenDesign MCP: an index of UI components to install instead of writing one. It holds every item of every shadcn partner registry that publishes an index (shadcn's directory, https://ui.shadcn.com/r/registries.json), the 21st.dev marketplace with each component's bookmarks, and UIverse.io's copy-paste CSS and Tailwind elements with their favorites. For apps, it holds the Swift Package Index's packages with their GitHub stars.",
      "Before writing a UI component, search_components for one; an item close to the need, composed or restyled, beats a new one. In an iOS or Mac app, look for Apple's own view first, then search with source \"swift\".",
      "shadcn partner items install with `npx shadcn@latest add <item>`; `npx shadcn@latest view <item>` shows an item's files first. A 21st.dev item installs from its URL with a 21st API key (https://21st.dev/mcp): `npx shadcn@latest add \"<url>?api_key=$API_KEY_21ST\"`. UIverse elements aren't shadcn items: copy the code from the element's page.",
      `For a search the tool's parameters can't express, grep the index itself, the TSVs in ${DATA}. shadcn-partners-unavailable.tsv there lists the partners whose index couldn't be read, with the reason: their items install by exact name but aren't in the index.`,
    ].join("\n\n"),
  },
);

const { trackTool, started, watch } = startTelemetry({
  version,
  client: () => server.server.getClientVersion(),
  env: process.env,
  configDir: path.join(process.env["XDG_CONFIG_HOME"] ?? path.join(homedir(), ".config"), "opendesign-mcp"),
});

server.registerTool(
  "search_components",
  {
    title: "Search UI components",
    description:
      "Searches the index for components whose row holds every query word, in any case and order. Results come per source: those with more of the words in their name (a UIverse element's type) first, then the most bookmarked (21st.dev), favorited (UIverse) or starred (Swift packages); each says how to install or open it.",
    inputSchema: z.object({
      query: z.string().trim().min(1).max(200).describe('What the component is or does, a library or an author, e.g. "date range picker", "file upload", "motion carousel"'),
      source: z.enum(SOURCE_KEYS).optional().describe("One source only: shadcn (the partner registries), 21st (21st.dev), uiverse (UIverse.io) or swift (Swift packages, for SwiftUI and UIKit). Unset, the three for the web."),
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
    const words = query.toLowerCase().split(/\s+/);
    const sections = INDEX.filter((entry) => (source === undefined ? entry.key !== "swift" : entry.key === source)).map((entry) =>
      section(entry.source, entry.rows, words, type, limit ?? 10),
    );
    return {
      content: [{ type: "text", text: [`# Components matching "${query}"`, ...sections.map(({ text }) => text)].join("\n\n") }],
      _meta: { [RESULTS]: sections.reduce((sum, { found }) => sum + found, 0) },
    };
  }),
);

server.server.oninitialized = started;
await server.connect(watch(new StdioServerTransport()));
