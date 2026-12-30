/** How an item is written in an answer. */
import type { Item, SourceKey } from "./search.js";

interface Source {
  readonly title: string;
  /** How its items are installed, said once above its results. */
  readonly install: string;
  /** What `popularity` counts */
  readonly counted: string;
  /** What installs or opens an item */
  readonly address: (item: Item) => string;
}

export const SOURCES: Record<SourceKey, Source> = {
  shadcn: {
    title: "shadcn registries",
    install: "`npx shadcn@latest add <item>`; `npx shadcn@latest view <item>` shows its files first. Stars are those of the registry's GitHub project",
    counted: "stars",
    address: ({ author, slug }) => `@${author}/${slug}`,
  },
  "21st": {
    title: "21st.dev marketplace",
    install: '`npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`, with a 21st API key (https://21st.dev/mcp; free accounts get a few installs a day)',
    counted: "bookmarks",
    address: ({ author, slug }) => `https://21st.dev/r/${author}/${slug}`,
  },
  uiverse: {
    title: "UIverse.io",
    install: "not shadcn: copy the element's code from its page",
    counted: "favorites",
    address: ({ author, slug }) => `https://uiverse.io/${author}/${slug}`,
  },
  swift: {
    title: "Swift packages",
    install: "add the address in Xcode, File › Add Package Dependencies; swiftpackageindex.com/<owner>/<name> shows its platforms and Swift versions",
    counted: "stars",
    address: ({ author, slug }) => `https://github.com/${author}/${slug}`,
  },
};

export const addressOf = (item: Item): string => SOURCES[item.source].address(item);

const ADDRESSES: readonly (readonly [SourceKey, RegExp])[] = [
  ["shadcn", /^@([^/]+)\/(.+)$/],
  ["21st", /^https:\/\/21st\.dev\/r\/([^/]+)\/([^/?#]+)/],
  ["uiverse", /^https:\/\/uiverse\.io\/([^/]+)\/([^/?#]+)/],
  ["swift", /^https:\/\/github\.com\/([^/]+)\/([^/?#]+)/],
];
export type Named = Pick<Item, "source" | "author" | "slug">;
/** The item an address names, as the results write it */
export function namedBy(address: string): Named | undefined {
  for (const [source, pattern] of ADDRESSES) {
    const [, author, slug] = pattern.exec(address) ?? [];
    if (author !== undefined && slug !== undefined) return { source, author, slug };
  }
  return undefined;
}

const shortened = (text: string): string => (text.length > 200 ? `${text.slice(0, 199)}…` : text);

/** An item as the results list it: what installs it first, then what it is, how many like it and where to see it */
export function line(item: Item): string {
  const facts = [
    addressOf(item),
    ...(item.source === "21st" ? [item.title] : []),
    ...(item.source === "swift" ? [] : [item.kind]),
    ...(item.popularity === null ? [] : [`${item.popularity.toLocaleString("en-US")} ${SOURCES[item.source].counted}`]),
    ...(item.note ? [item.note] : []),
    ...(item.page ? [`see ${item.page}`] : []),
  ];
  return `- ${facts.join(" · ")}${item.description ? ` — ${shortened(item.description)}` : ""}`;
}
