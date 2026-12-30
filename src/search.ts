/** Finds items in the index: by every word of a query, then by some of them. */
import * as z from "zod/v4";
import type { Database } from "./sqlite.js";

export const SOURCE_KEYS = ["shadcn", "21st", "uiverse", "swift"] as const;
export type SourceKey = (typeof SOURCE_KEYS)[number];

const Row = z.object({
  id: z.number(),
  source: z.enum(SOURCE_KEYS),
  author: z.string(),
  slug: z.string(),
  title: z.string(),
  kind: z.string(),
  description: z.string(),
  popularity: z.number().nullable(),
  page: z.string(),
  picture: z.string(),
  note: z.string(),
});
export type Item = z.infer<typeof Row>;

/** The small words of a sentence; bm25 weighs them little, but looking for every word would insist on them */
const SMALL = new Set("a an and any are as at by for from has have i in is it its me my need of on one or so some something that the their this to want we which with you your".split(" "));
/** How many places one author gets, so ten results aren't ten versions of one design */
const PLACES = 3;
/** How many of the best matches are weighed */
const WEIGHED = 1000;
/** How many are read to know which registries have a part */
const HOLDERS = 20_000;

const split = (text: string): readonly string[] =>
  text.replace(/([\p{Ll}\d])(\p{Lu})/gu, "$1 $2").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
/** A query's words as the index splits names ("HoldButton-JS" is hold, button and js), without the small ones */
export function wordsOf(query: string): readonly string[] {
  const words = split(query);
  const telling = words.filter((word) => !SMALL.has(word));
  return telling.length > 0 ? telling : words;
}

const quoted = (word: string): string => `"${word}"`;
/** Every word, or two neighbors written as one: "date picker" finds datepicker too */
function everyWord(words: readonly string[]): string {
  const joined = words.slice(1).map((word, at) => [...words.slice(0, at), `${words[at]}${word}`, ...words.slice(at + 2)]);
  return [words, ...joined].map((these) => `(${these.map(quoted).join(" AND ")})`).join(" OR ");
}
const anyWord = (words: readonly string[]): string => [...words, ...words.slice(1).map((word, at) => `${words[at]}${word}`)].map(quoted).join(" OR ");

const Match = z.object({ id: z.number(), rank: z.number(), author: z.number(), weight: z.number() });
type Match = z.infer<typeof Match>;
const total = (row: unknown): number => z.object({ total: z.number() }).parse(row).total;
/** bm25 is lower for a better match */
const score = ({ rank, weight }: Match): number => rank * weight;

export interface Search {
  readonly words: readonly string[];
  readonly source: SourceKey;
  /** Words an item's kind must have, "" for any */
  readonly kind: string;
  readonly limit: number;
}

/** What a search found: how many items hold every word, the best of them, and the closest others when they are too few */
export interface Found {
  readonly total: number;
  readonly items: readonly Item[];
  readonly closest: readonly Item[];
}

/** A registry that has every part asked for, with its best item for each, in the order asked */
export interface PartSet {
  readonly items: readonly Item[];
}
/** The registries with every part, the best first; when none has them all, those with the most and what they lack */
export interface PartSets {
  readonly total: number;
  readonly sets: readonly PartSet[];
  readonly missing: readonly string[];
}

export interface Index {
  readonly search: (search: Search) => Found;
  readonly matchParts: (parts: readonly string[], limit: number) => PartSets;
  readonly find: (item: Pick<Item, "source" | "author" | "slug">) => Item | undefined;
}

export function searchIn(index: Database): Index {
  const matches = index.prepare(
    "SELECT items.id, words.rank, items.author, items.weight FROM words JOIN items ON items.id = words.rowid WHERE words MATCH ? ORDER BY words.rank LIMIT ?",
  );
  const counted = index.prepare("SELECT count(*) AS total FROM words WHERE words MATCH ?");
  const itemById = index.prepare("SELECT items.*, authors.source, authors.name AS author FROM items JOIN authors ON authors.id = items.author WHERE items.id = ?");
  const authorsNamed = index.prepare("SELECT count(*) AS total FROM authors WHERE source = ? AND lower(name) = ?");

  const load = (id: number): Item => Row.parse(itemById.get(id));
  /** The best matches first, at most `places` of one author */
  const ranked = (expression: string, places: number): readonly number[] => {
    const taken = new Map<number, number>();
    return Match.array()
      .parse(matches.all(expression, WEIGHED))
      .toSorted((a, b) => score(a) - score(b) || a.id - b.id)
      .filter(({ author }) => {
        const before = taken.get(author) ?? 0;
        taken.set(author, before + 1);
        return before < places;
      })
      .map(({ id }) => id);
  };

  const search = ({ words, source, kind, limit }: Search): Found => {
    if (words.length === 0) return { total: 0, items: [], closest: [] };
    const within = [`source : "from${source}"`, ...split(kind).map((word) => `kind : ${quoted(word)}`)].join(" AND ");
    const only = (expression: string): string => `${within} AND (${expression})`;
    const namesAuthor = [...words, words.join("-"), words.join("")].some((word) => total(authorsNamed.get(source, word)) > 0);
    const places = namesAuthor ? limit : PLACES;
    const every = only(everyWord(words));
    const best = ranked(every, places).slice(0, limit);
    const closest = best.length >= limit || words.length === 1 ? [] : ranked(only(anyWord(words)), places).filter((id) => !best.includes(id)).slice(0, limit - best.length);
    return { total: total(counted.get(every)), items: best.map(load), closest: closest.map(load) };
  };

  /** Each registry's best item named like the part; a description that only mentions it isn't one */
  const holdersOf = (part: string): ReadonlyMap<number, Match> => {
    const kinds = ["block", "component", "ui", "page"].map((kind) => `kind : ${quoted(kind)}`).join(" OR ");
    const found = Match.array().parse(matches.all(`source : "fromshadcn" AND (${kinds}) AND {name joined} : (${everyWord(wordsOf(part))})`, HOLDERS));
    return new Map(found.toSorted((a, b) => score(b) - score(a)).map((match) => [match.author, match]));
  };

  const matchParts = (parts: readonly string[], limit: number): PartSets => {
    const holders = parts.map(holdersOf);
    const has = (author: number): readonly Match[] => holders.flatMap((of) => of.get(author) ?? []);
    const authors = [...new Set(holders.flatMap((of) => [...of.keys()]))].map((author) => ({ author, matches: has(author) }));
    const most = Math.max(0, ...authors.map((entry) => entry.matches.length));
    const sum = (list: readonly Match[]): number => list.reduce((before, match) => before + score(match), 0);
    const best = authors.filter((entry) => entry.matches.length === most).toSorted((a, b) => sum(a.matches) - sum(b.matches));
    const first = best[0]?.author;
    return {
      total: most === parts.length ? best.length : 0,
      sets: best.slice(0, limit).map((entry) => ({ items: entry.matches.map(({ id }) => load(id)) })),
      missing: first === undefined ? parts : parts.filter((_, at) => !holders[at]?.has(first)),
    };
  };

  const named = index.prepare(
    "SELECT items.*, authors.source, authors.name AS author FROM authors JOIN items ON items.author = authors.id WHERE authors.source = ? AND lower(authors.name) = lower(?) AND items.slug = ? LIMIT 1",
  );
  // Bun answers null where Node answers undefined
  const find: Index["find"] = ({ source, author, slug }) => Row.nullish().parse(named.get(source, author, slug)) ?? undefined;

  return { search, matchParts, find };
}
