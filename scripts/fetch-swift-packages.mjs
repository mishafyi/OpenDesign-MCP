// Rebuilds data/swift-packages.tsv: every package on the Swift Package Index with its stars, topics and last push, most
// starred first. The index has no API; its list is open (github.com/SwiftPackageIndex/PackageList, Apache-2.0), and
// GitHub's GraphQL API gives the rest, 100 repositories a query, one query at a time as GitHub asks. Archived
// repositories and those GitHub no longer has are left out. Takes about 10 minutes.
//
//   GITHUB_TOKEN=$(gh auth token) node scripts/fetch-swift-packages.mjs

import fs from "node:fs";
import got from "got";
import * as z from "zod";

const OUT = `${import.meta.dirname}/../data/swift-packages.tsv`;
const LIST = "https://raw.githubusercontent.com/SwiftPackageIndex/PackageList/main/packages.json";
const PER_QUERY = 100;
const COLUMNS = ["owner", "name", "stars", "pushed", "license", "topics", "description"];

// The queries only read, so got may send one again: after 408, 413, 429 and 5xx answers and network errors, with backoff.
const http = got.extend({
  timeout: { request: 60_000 },
  retry: { limit: 3, methods: ["GET", "POST"] },
  hooks: {
    beforeRetry: [(error, retryCount) => console.warn("retrying", { url: String(error.options.url), retryCount, error: error.message })],
  },
});

const Repository = z.object({
  owner: z.object({ login: z.string() }),
  name: z.string(),
  description: z.string().nullable(),
  stargazerCount: z.number(),
  pushedAt: z.string().nullable(),
  isArchived: z.boolean(),
  licenseInfo: z.object({ spdxId: z.string().nullable() }).nullable(),
  repositoryTopics: z.object({ nodes: z.array(z.object({ topic: z.object({ name: z.string() }) })) }),
});
const Answer = z.object({ data: z.record(z.string(), Repository.nullable()) });

const FIELDS =
  "owner{login} name description stargazerCount pushedAt isArchived licenseInfo{spdxId} repositoryTopics(first:20){nodes{topic{name}}}";

async function repositoriesOf(urls) {
  const queries = urls.map((url, index) => {
    const [owner, name] = new URL(url).pathname.slice(1).replace(/\.git$/, "").split("/");
    return `r${index}:repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){${FIELDS}}`;
  });
  const { data } = await http
    .post("https://api.github.com/graphql", {
      headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
      json: { query: `{${queries.join(" ")}}` },
    })
    .json(Answer);
  return Object.values(data).filter((repository) => repository !== null);
}

const urls = await http(LIST).json(z.array(z.url()));
const repositories = [];
for (let start = 0; start < urls.length; start += PER_QUERY) {
  repositories.push(...(await repositoriesOf(urls.slice(start, start + PER_QUERY))));
  if (start % 2000 === 0) console.log("read", { packages: start + PER_QUERY, of: urls.length });
}

// A tab or line break inside a cell would split its row.
const cell = (value) => String(value ?? "").replace(/[\t\n\r]/g, " ").trim();
// The list can hold a repository under an old name too, which GitHub answers with the new one
const rows = [...new Map(repositories.map((repository) => [`${repository.owner.login}/${repository.name}`, repository])).values()]
  .filter((repository) => !repository.isArchived)
  .toSorted((a, b) => b.stargazerCount - a.stargazerCount)
  .map((repository) => [
    repository.owner.login, repository.name, repository.stargazerCount, repository.pushedAt?.slice(0, 10),
    repository.licenseInfo?.spdxId, repository.repositoryTopics.nodes.map(({ topic }) => topic.name).join(","), repository.description,
  ].map(cell).join("\t"));
fs.writeFileSync(OUT, [COLUMNS.join("\t"), ...rows].join("\n") + "\n");
console.log("written", { listed: urls.length, found: repositories.length, rows: rows.length });
