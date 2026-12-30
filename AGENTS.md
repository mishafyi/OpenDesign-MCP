# AGENTS.md

Guidance for coding agents working in this repository.

## Project

OpenDesign MCP: an MCP server (`src/index.ts`) that finds components in an index (`src/search.ts`), finds registries with all
parts of a page (`match_parts`) and shows candidates side by side (`src/show.ts`). The index comes from the TSV files in `data/`,
which the scripts in `scripts/` rebuild ("The index", below). `skills/opendesign/SKILL.md` is its skill for skills.sh. `site/` is
https://opendesign.myclaudeapp.com ("The website").

## Checks

```bash
npm install
npm run build          # tsc into dist/
npm test               # through a client; the first run sorts the index into the system's temporary folder
npx -y @modelcontextprotocol/inspector --cli node dist/index.js --method tools/call \
  --tool-name search_components --tool-args-json '{"query":"date range picker","limit":2}'
```

## The index

| File | Rows | Rebuilt by |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn's partner directory | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | registry, name, type, description, the page that shows it; `shadcn` is shadcn's own | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | each partner whose index couldn't be read, with the reason | the same |
| `data/shadcn-registries.tsv` | registry, its GitHub repository, stars | `GITHUB_TOKEN=$(gh auth token) node scripts/fetch-registry-stars.mjs`, about 2 minutes |
| `data/21st-dev-marketplace-components.tsv` | author, slug, name, description, kind, likes, bookmarks, downloads, views, tags, dependencies, license, URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/swift-packages.tsv` | owner, name, stars, last push, license, topics, description | `GITHUB_TOKEN=$(gh auth token) node scripts/fetch-swift-packages.mjs`, about 10 minutes |
| `data/uiverse-components.tsv` | author, slug, type, theme, Tailwind or CSS, favorites, views, URL | `scripts/fetch-uiverse.mjs`, pasted into a browser's console on uiverse.io |

`.github/workflows/refresh-index.yml` runs all but the last two every Monday and releases the result as a patch, unless
`test/data.test.ts` finds that much of the index is gone. 21st.dev and UIverse are refreshed by hand. The node
scripts retry 408, 413, 429 and 5xx answers and network errors with backoff, honoring Retry-After (got), and the
21st.dev sweep asks once a second.

### Coverage on 2026-12-29

| | Count |
|---|---:|
| Partners in shadcn's directory | 740 |
| Partners read | 680 |
| Partners whose index couldn't be read | 60 |
| Items of shadcn's own and the partners (without examples, shared files and libraries, which no search shows) | 201,246 (189,676) |
| Registries whose GitHub project is known | 542 |
| 21st.dev components, by 1,125 authors (2026-11-29) | 9,867 |
| UIverse elements, by 1,144 authors, of 4,513 listed (2026-11-29) | 4,386 |
| Swift packages, of 12,972 listed on 2026-12-28 | 12,266 |

### How it is searched

The package ships the TSVs, 7 MB to download; the SQLite database made of them would be 21. So a new version builds it at its first
use, in a worker and in about five seconds, into `~/.cache/opendesign-mcp/` (`src/database.ts`, `src/build-index.ts`), and removes the
one before. Claude Code and Codex give a server 30 seconds to start: keep the download small and the building out of the start.

- **Finding** is FTS5: every word of the query, a neighboring pair also as one word ("date picker" finds datepicker), and when fewer
  items hold them all, those with some of them.
- **Order** is bm25, a word in the name counting most, times a weight: a quarter more for ten times the stars, half as much again
  for shadcn's own, half for what its registry calls an example (`weightOf`). An author gets three places, unless the query names it.
- shadcn's own `ranking.score` measures a registry's uptime and size: ordered by it, "button" began with icons of clothes.
- `match_parts` wants the part in an item's name; a description that mentions a footer isn't one.

### How each source is read

**shadcn partners.** The directory gives each partner's item URL template. The index is `{base}/registry.json` by
convention, but partners also publish it in the parent folder, as an `all` item whose `registryDependencies` list the
items, or behind a `{style}` placeholder, so the script tries each in turn. A candidate that answers 4xx or 5xx, or
with something that isn't an index, holds no index; a 429 after the retries, or a host that can't be reached, ends the
partner's probing. `shadcn-partners-unavailable.tsv` gives the reason: `no-index`, `http-<status>` or the network
error's code (`ENOTFOUND` for a domain that no longer resolves, `CERT_HAS_EXPIRED`…). Those partners' items install by
exact name but aren't in the index.

A partner that answers 403 or 429 keeps the rows of its last reading (`scripts/last-reading.mjs`), and one whose homepage can't be
read keeps the GitHub project it linked then. Cloudflare's robot check answers GitHub's servers so for 14 partners, svgl and
billingsdk among them, which the Monday job therefore never renews: run the two scripts on a person's computer now and then. The
scripts call themselves `got`, their library's own name, and no partner minds (2026-12-29); don't dress them up as a browser or
switch tools to slip past a check.

The directory's own `health` field doesn't replace reading: 8 partners it marks `unavailable` were read (750 items,
from indexes where its check doesn't look), 45 of its 46 `degraded` ones were read (degraded means items that fail
shadcn's schema, not an unreadable index), and the 56 that weren't are 53 of its `unavailable`, its 2 `observing` and
1 `degraded`.

`@registrydirectory` republishes other registries' items as `@registrydirectory/<registry>/<item>`, cult-ui's among
them, which sometimes answers 429 when read directly. Only those of registries that couldn't be read are kept.

**shadcn's own** components and blocks come from its `new-york-v4` registry, the components' descriptions from its `llms.txt`.

**Stars and demo pages.** The directory names no GitHub project. registry.directory's open data (MIT) has some, with the page that
shows each item; for the others a registry's homepage usually links its own. A link more than two homepages share is a framework's.

**21st.dev.** Its [terms](https://21st.dev/terms) forbid collecting the marketplace automatically and reusing its titles, descriptions,
tags and pictures without written permission; its [robots.txt](https://21st.dev/robots.txt) welcomes search and agents that install
components. The website uses nothing of it, and `show_components` loads its pictures from its own servers. Its REST API (https://21st.dev/openapi.json) needs an API key and can only search, so the index comes
from `demos.list`, the tRPC endpoint its pages call: `{sortBy, limit, cursor}`, 200 items an answer. The recommended
order reaches components the date order misses (285 on 2026-11-29), and the bookmarks, likes and downloads orders reach
none beyond those, so date and recommended are swept, each until it stops adding; paging by `offset` instead stops at
about 200 items a sort order. 21st.dev counts 12,000+ items in its catalog, templates and themes among them.

**UIverse.** Every scripted request (curl, node, a headless browser) gets Cloudflare's challenge page, and the
open-source mirror, [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy), has no metrics and stopped in
September 2024. So `fetch-uiverse.mjs` runs in the console of a browser that has passed the challenge: it lists `/elements` (35
an answer, no metrics) and reads each element's favorites and views from its metadata loader, 4 requests at a time. The
listing reorders as elements are added, so a sweep finds about 97% of them; its promo slots are skipped.

**Swift packages.** The Swift Package Index has no API; its list of packages is open
([SwiftPackageIndex/PackageList](https://github.com/SwiftPackageIndex/PackageList), Apache-2.0). GitHub's GraphQL API gives
each one's stars, topics, license and last push, 100 repositories a query and one query at a time, as GitHub asks.
Archived repositories are left out. They are searched only with `source: "swift"`, so a web project's results stay as
they were.

## The website

`site/` is a static Next.js export with one page for each need in `site/lib/needs.ts`. `node scripts/build-site-data.ts` finds the
components with the server's own search and asks each demo page, one at a time per site, whether it may stand in a frame; it
writes `site/data/needs.json`, which is committed. A page shows shadcn registries alone, live from the authors' own sites: no pictures
are copied. Google counts mass-made pages as spam, so there is one per need, not one per component.

```bash
npm run build && node scripts/build-site-data.ts
cd site && npm ci && npm run build      # into site/out
```

Coolify builds `site/Dockerfile` for opendesign.myclaudeapp.com: `coolify deploy uuid sk8xkw7codnr9v8kswapeudj` after a push, as nothing
deploys by itself.

## Publishing (maintainers)

A release raises the version with `npm version <version> --no-git-tag-version`, which writes it into `server.json` and the plugin
files too. Once that is on `main`, a GitHub release publishes it: `publish-npm.yml` runs the tests on Node 22
and puts the package on npm, `publish-mcp.yml` waits for npm and puts it on the MCP Registry. GitHub
vouches for the maintainer both times, so no token is kept, once npm knows the workflow (npmjs.com › the package › Settings
› Trusted Publisher › GitHub Actions: `mishafyi`, the repository, `publish-npm.yml`, allow `npm publish`; then release
within two days).

```bash
gh release create v<version> --target main --title "<version>" --notes "<what this release changes>"
gh run list --limit 4                        # both jobs; `gh workflow run publish-npm.yml` runs one again
```

Until npm knows the workflow, publish by hand before the release, `npm publish --userconfig ~/.npmrc-publish`: the job leaves
a version that is on npm alone. npm takes minutes to process an upload: create the release once
`npm view @mishafyi/opendesign-mcp@<version> version` answers, or the job tries to publish it again and fails. npm ends such tokens in
January 2027.

Glama (https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP) builds the server's Docker image with the settings on its
admin Dockerfile tab: build steps `["npm ci", "npm run build"]`, CMD `["mcp-proxy", "--", "node", "dist/index.js"]`.
After a release, Sync Server on the Repository tab rereads the repo, and the maintainer presses Build & Release on the
Dockerfile tab, which tests and releases the new version.

`agent-plugin/` is what the plugin stores of coding agents take: Claude's directory, Grok Build and Antigravity read the folder,
`.claude-plugin/marketplace.json` lets Claude Code install it from this repo in one line, and Gemini CLI's gallery reads
`gemini-extension.json`. `scripts/agent-plugin.ts` writes all of it but the folder's README from `package.json`, the skill and the logo;
`npm version` runs it, and a test fails when something is stale. Check with `claude plugin validate ./agent-plugin`,
`agy plugin validate --strict ./agent-plugin` and `gemini extensions validate .`
