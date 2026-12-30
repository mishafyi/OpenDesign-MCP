/**
 * Writes the index as the server searches it, a SQLite file, from the TSVs the fetch scripts write into data/. The package
 * ships the TSVs, a third of the database's size to download; src/database.ts runs this once per version, in a worker.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { workerData } from "node:worker_threads";
import * as z from "zod/v4";
import { openDatabase } from "./sqlite.js";

type Row = Readonly<Record<string, string>>;

/** One item of the index; items.ts makes its address of the source, the author and the slug */
interface Item {
  readonly source: string;
  readonly author: string;
  readonly slug: string;
  /** Its name where the slug isn't one, else "" */
  readonly title: string;
  readonly kind: string;
  readonly description: string;
  /** Words to find it by that no answer shows */
  readonly tags: string;
  /** Stars, bookmarks or favorites; null when nobody counts them */
  readonly popularity: number | null;
  /** The page that shows it, "" where the address does or none is known */
  readonly page: string;
  readonly picture: string;
  /** What a source adds to its line */
  readonly note: string;
}

const DATA = path.join(import.meta.dirname, "../data");
const { file: DB } = z.object({ file: z.string() }).parse(workerData);
/** Parts of a registry that nobody installs by themselves: how its site shows an item, and what items share */
const PARTS = new Set(["registry:example", "registry:internal", "registry:lib", "registry:file"]);
/** An answer shows 200 characters of a description */
const DESCRIBED = 240;

class DataFileError extends Error {}

function read(file: string, columns: readonly string[]): readonly Row[] {
  const [header = "", ...lines] = readFileSync(path.join(DATA, file), "utf8").replace(/\n$/, "").split("\n");
  const names = header.split("\t");
  const missing = columns.filter((column) => !names.includes(column));
  if (missing.length > 0) throw new DataFileError(`${file} has no column ${missing.join(", ")}: run its fetch script again`);
  return lines.map((line, index) => {
    const cells = line.split("\t");
    if (cells.length !== names.length) throw new DataFileError(`${file}, line ${index + 2}: ${cells.length} cells, not ${names.length}`);
    return Object.fromEntries(names.map((name, at) => [name, cells[at] ?? ""]));
  });
}

const cell = (row: Row, column: string): string => row[column] ?? "";

function shadcn(): readonly Item[] {
  const stars = new Map(read("shadcn-registries.tsv", ["registry", "stars"]).map((row) => [cell(row, "registry"), Number(cell(row, "stars"))]));
  return read("shadcn-partners-components.tsv", ["registry", "name", "type", "description", "page"])
    .filter((row) => !PARTS.has(cell(row, "type")))
    .map((row) => ({
      source: "shadcn",
      author: cell(row, "registry"),
      slug: cell(row, "name"),
      title: "",
      kind: cell(row, "type"),
      description: cell(row, "description"),
      tags: "",
      popularity: stars.get(cell(row, "registry")) ?? null,
      page: cell(row, "page"),
      picture: "",
      note: "",
    }));
}

function marketplace(): readonly Item[] {
  return read("21st-dev-marketplace-components.tsv", ["author", "slug", "name", "description", "registry", "bookmarks", "tags", "preview_url"]).map((row) => ({
    source: "21st",
    author: cell(row, "author"),
    slug: cell(row, "slug"),
    title: cell(row, "name"),
    kind: cell(row, "registry"),
    description: cell(row, "description"),
    tags: cell(row, "tags"),
    popularity: Number(cell(row, "bookmarks")),
    page: `https://21st.dev/@${cell(row, "author")}/components/${cell(row, "slug")}`,
    picture: cell(row, "preview_url"),
    note: "",
  }));
}

function uiverse(): readonly Item[] {
  return read("uiverse-components.tsv", ["author", "slug", "type", "theme", "tailwind", "favorites"]).map((row) => ({
    source: "uiverse",
    author: cell(row, "author"),
    slug: cell(row, "slug"),
    title: cell(row, "type"),
    kind: cell(row, "type"),
    description: "",
    tags: "",
    popularity: Number(cell(row, "favorites")),
    page: "",
    picture: "",
    note: `${cell(row, "theme")} · ${cell(row, "tailwind") === "1" ? "Tailwind" : "CSS"}`,
  }));
}

function swift(): readonly Item[] {
  return read("swift-packages.tsv", ["owner", "name", "stars", "pushed", "license", "topics", "description"]).map((row) => ({
    source: "swift",
    author: cell(row, "owner"),
    slug: cell(row, "name"),
    title: "",
    kind: cell(row, "topics"),
    description: cell(row, "description"),
    tags: "",
    popularity: Number(cell(row, "stars")),
    page: "",
    picture: "",
    note: `last push ${cell(row, "pushed")} · ${cell(row, "license") || "no license"}`,
  }));
}

/** A name's words: "HoldButton-JS" is hold, button and js */
const wordsOf = (name: string): readonly string[] =>
  name.replace(/([\p{Ll}\d])(\p{Lu})/gu, "$1 $2").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
/** Its neighbors as one word and all of them as one, so "datepicker" finds date-picker */
const joined = (words: readonly string[]): string => [...words.slice(1).map((word, index) => `${words[index]}${word}`), words.join("")].join(" ");

/**
 * What multiplies an item's bm25. Ten times the stars weigh a quarter of a good match more; shadcn's own is what most
 * projects start from; an item its registry calls an example shows another one.
 */
function weightOf({ source, author, slug, popularity }: Item): number {
  const own = source === "shadcn" && author === "shadcn" ? 1.5 : 1;
  const example = wordsOf(slug).some((word) => ["example", "examples", "showcase", "demo"].includes(word)) ? 0.5 : 1;
  return (1 + 0.25 * Math.log10(1 + (popularity ?? 0))) * own * example;
}

const items = [...shadcn(), ...marketplace(), ...uiverse(), ...swift()];
const authorKey = ({ source, author }: Item): string => `${source} ${author}`;
const authors = new Map([...new Map(items.map((item) => [authorKey(item), item])).values()].map((item, id) => [authorKey(item), { id, item }]));

const db = openDatabase(DB, "write");
// `words` keeps no text of its own: a row's number leads to its item. bm25 counts a word in the name most, then one in the author's.
db.exec(`PRAGMA journal_mode = OFF; PRAGMA synchronous = OFF; PRAGMA locking_mode = EXCLUSIVE; PRAGMA cache_size = -400000; BEGIN;
  CREATE TABLE authors (id INTEGER PRIMARY KEY, source TEXT, name TEXT);
  CREATE TABLE items (id INTEGER PRIMARY KEY, author INTEGER, slug TEXT, title TEXT, kind TEXT, description TEXT, popularity INTEGER, page TEXT, picture TEXT, note TEXT, weight REAL);
  CREATE VIRTUAL TABLE words USING fts5(source, name, joined, description, author, kind, tags, content='', tokenize='porter unicode61');
  INSERT INTO words (words, rank) VALUES ('rank', 'bm25(0, 10, 6, 3, 6, 1, 2)');`);
const addAuthor = db.prepare("INSERT INTO authors VALUES (?, ?, ?)");
const addItem = db.prepare("INSERT INTO items VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
const addWords = db.prepare("INSERT INTO words (rowid, source, name, joined, description, author, kind, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
for (const { id, item } of authors.values()) addAuthor.run(id, item.source, item.author);
for (const [id, item] of items.entries()) {
  const words = wordsOf(item.title || item.slug);
  addItem.run(id, authors.get(authorKey(item))?.id ?? null, item.slug, item.title, item.kind, item.description.slice(0, DESCRIBED), item.popularity, item.page, item.picture, item.note, weightOf(item));
  addWords.run(id, `from${item.source}`, words.join(" "), joined(words), item.description, item.author, item.kind, item.tags);
}
db.exec("INSERT INTO words (words) VALUES ('optimize'); COMMIT;");
db.close();
