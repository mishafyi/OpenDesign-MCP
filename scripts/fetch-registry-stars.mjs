// Rebuilds data/shadcn-registries.tsv: the GitHub repository of each registry in data/shadcn-partners-directory.json with
// its stars, which rank the registries' items. The directory names no repository, so it comes from registry.directory's open
// list (github.com/rbadillap/registry.directory, MIT) or else from the registry's own homepage. About 2 minutes.
//
//   GITHUB_TOKEN=$(gh auth token) node scripts/fetch-registry-stars.mjs

import fs from "node:fs";
import got, { RequestError } from "got";
import pMap from "p-map";
import * as z from "zod";
import { byRegistry } from "./last-reading.mjs";

const DATA = `${import.meta.dirname}/../data`;
const LISTED = "https://raw.githubusercontent.com/rbadillap/registry.directory/main/apps/web/public/directory.json";
const PER_QUERY = 100;
// Repositories more homepages link than this are frameworks and GitHub's own pages, nobody's registry
const SHARED = 2;

const http = got.extend({
  timeout: { request: 15_000 },
  retry: { limit: 2, methods: ["GET", "POST"] },
  hooks: {
    beforeRetry: [(error, retryCount) => console.warn("retrying", { url: String(error.options.url), retryCount, error: error.message })],
  },
});

const letters = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const repositoryOf = (url) => /github\.com\/([\w-]+\/[\w.-]+)/i.exec(url ?? "")?.[1]?.replace(/(\.git|\.)$/i, "").toLowerCase();

// null for a homepage that couldn't be read
async function linkedRepositories({ name, homepage }) {
  try {
    const page = await http(homepage).text();
    return [...page.matchAll(/github\.com\/[\w-]+\/[\w.-]+/gi)].map(([link]) => repositoryOf(link));
  } catch (error) {
    if (!(error instanceof RequestError)) throw error;
    console.warn("homepage unavailable", { name, homepage, error: error.message });
    return null;
  }
}

// The one a homepage links most among those named like the registry or its site; without such a name, its only link
function ownRepository({ name, homepage }, links) {
  const like = [name, new URL(homepage).hostname.replace(/^www\.|\.[^.]+$/g, "")].map(letters).filter((text) => text.length > 3);
  const counts = Object.entries(Object.groupBy(links, (link) => link)).toSorted(([, a], [, b]) => b.length - a.length).map(([link]) => link);
  const named = counts.find((link) => {
    const [owner, repository] = link.split("/").map(letters);
    return like.some((text) => letters(link).includes(text) || text.includes(repository) || text.includes(owner));
  });
  return named ?? (counts.length === 1 ? counts[0] : undefined);
}

const Repository = z.object({ nameWithOwner: z.string(), stargazerCount: z.number() });
const Answer = z.object({ data: z.record(z.string(), Repository.nullable()) });

async function starsOf(repositories) {
  const queries = repositories.map((repository, index) => {
    const [owner, name] = repository.split("/");
    return `r${index}:repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){nameWithOwner stargazerCount}`;
  });
  const { data } = await http
    .post("https://api.github.com/graphql", {
      headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
      json: { query: `{${queries.join(" ")}}` },
    })
    .json(Answer);
  return repositories.flatMap((repository, index) => (data[`r${index}`] ? [[repository, data[`r${index}`]]] : []));
}

const directory = JSON.parse(fs.readFileSync(`${DATA}/shadcn-partners-directory.json`, "utf8"));
const listed = await http(LISTED).json(z.object({ registries: z.array(z.object({ namespace: z.string().optional(), github_url: z.string().optional() })) }));
const listedOf = new Map(listed.registries.flatMap(({ namespace, github_url }) => (namespace && repositoryOf(github_url) ? [[namespace.toLowerCase(), repositoryOf(github_url)]] : [])));

const links = await pMap(directory, linkedRepositories, { concurrency: 16 });
const shared = Object.groupBy(links.flatMap((found) => [...new Set(found)]), (link) => link);
const last = byRegistry(fs.readFileSync(`${DATA}/shadcn-registries.tsv`, "utf8"));
const repositories = new Map(
  directory.flatMap((registry, index) => {
    const ns = registry.name.replace(/^@/, "");
    const own = listedOf.get(registry.name.toLowerCase()) ?? repositoryOf(registry.homepage) ??
      (links[index] ? ownRepository(registry, links[index].filter((link) => shared[link].length <= SHARED)) : last.get(ns)?.[0].split("\t")[1].toLowerCase());
    return own ? [[ns, own]] : [];
  }),
).set("shadcn", "shadcn-ui/ui");

const asked = [...new Set(repositories.values())];
const stars = new Map();
for (let start = 0; start < asked.length; start += PER_QUERY) {
  for (const [repository, answer] of await starsOf(asked.slice(start, start + PER_QUERY))) stars.set(repository, answer);
}
const rows = [...repositories]
  .flatMap(([registry, repository]) => (stars.has(repository) ? [[registry, stars.get(repository).nameWithOwner, stars.get(repository).stargazerCount]] : []))
  .toSorted((a, b) => b[2] - a[2]);
fs.writeFileSync(`${DATA}/shadcn-registries.tsv`, ["registry\trepository\tstars", ...rows.map((row) => row.join("\t"))].join("\n") + "\n");
console.log("done", { registries: directory.length, withStars: rows.length });
