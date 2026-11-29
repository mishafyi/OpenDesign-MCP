# OpenDesign MCP

An MCP server that finds a UI component to install instead of writing one. Its tool, `search_components`, searches an
index of every item of every [shadcn](https://ui.shadcn.com) partner registry that publishes an index, the
[21st.dev](https://21st.dev) marketplace with each component's bookmarks, and [UIverse.io](https://uiverse.io)'s
copy-paste CSS and Tailwind elements with their favorites.

## Install

```bash
claude mcp add OpenDesign-MCP -- npx -y opendesign-mcp
```

Other MCP clients run `npx -y opendesign-mcp` over stdio. It needs Node 24 or later.

## search_components

`search_components(query, source?, type?, limit?)` returns the items whose row holds every word of `query`, in any
case and order, as `rg -i` matches them. Results come per source: items with the words in their name first, then the
most bookmarked (21st.dev) or favorited (UIverse), `limit` of each (10 when unset, at most 50). `source` keeps one
source (`shadcn`, `21st` or `uiverse`); `type` keeps the items whose kind contains it (`registry:block`, `ui`,
`loader`…). Each result says how it installs:

- shadcn partner registries: `npx shadcn@latest add @namespace/item`; `npx shadcn@latest view @namespace/item`
  shows its files first.
- 21st.dev: `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`, with a 21st API key
  from https://21st.dev/mcp. Free accounts get a few installs a day.
- UIverse: not shadcn. Copy the element's code from its page.

For a search the parameters can't express, the server's instructions name the folder of the TSVs below, for grep.

## The index

| File | Rows | Rebuilt by |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn's partner directory | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | registry, name, type, description, add command | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | each partner whose index couldn't be read, with the reason | the same |
| `data/21st-dev-marketplace-components.tsv` | author, slug, name, description, kind, likes, bookmarks, downloads, views, tags, dependencies, license, URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/uiverse-components.tsv` | author, slug, type, theme, Tailwind or CSS, favorites, views, URL | `scripts/fetch-uiverse.mjs`, pasted into a browser's console on uiverse.io |

A refresh runs them top to bottom; commit the data, and the diff shows what each source added and dropped. The node
scripts retry 408, 413, 429 and 5xx answers and network errors with backoff, honoring Retry-After (got), and the
21st.dev sweep asks once a second.

### Coverage on 2026-11-29

| | Count |
|---|---:|
| Partners in shadcn's directory | 613 |
| Partners read (one with an empty index) | 557 |
| Partners whose index couldn't be read | 56 |
| Items from the partners | 167,189 |
| 21st.dev components, by 1,125 authors | 9,867 |
| UIverse elements, by 1,144 authors, of 4,513 listed | 4,386 |
| **Total** | **181,442** |

### How each source is read

**shadcn partners.** The directory gives each partner's item URL template. The index is `{base}/registry.json` by
convention, but partners also publish it in the parent folder, as an `all` item whose `registryDependencies` list the
items, or behind a `{style}` placeholder, so the script tries each in turn. A candidate that answers 4xx or 5xx, or
with something that isn't an index, holds no index; a 429 after the retries, or a host that can't be reached, ends the
partner's probing. `shadcn-partners-unavailable.tsv` gives the reason: `no-index`, `http-<status>` or the network
error's code (`ENOTFOUND` for a domain that no longer resolves, `CERT_HAS_EXPIRED`…). Those partners' items install by
exact name but aren't in the index.

The directory's own `health` field doesn't replace reading: 8 partners it marks `unavailable` were read (750 items,
from indexes where its check doesn't look), 45 of its 46 `degraded` ones were read (degraded means items that fail
shadcn's schema, not an unreadable index), and the 56 that weren't are 53 of its `unavailable`, its 2 `observing` and
1 `degraded`.

`@registrydirectory` republishes other registries' items as `@registrydirectory/<registry>/<item>`, cult-ui's among
them, which answers 429 when read directly; items of registries read directly show up twice.

**21st.dev.** Its REST API (https://21st.dev/openapi.json) needs an API key and can only search, so the index comes
from `demos.list`, the tRPC endpoint its pages call: `{sortBy, limit, cursor}`, 200 items an answer. The recommended
order reaches components the date order misses (285 on 2026-11-29), and the bookmarks, likes and downloads orders reach
none beyond those, so date and recommended are swept, each until it stops adding; paging by `offset` instead stops at
about 200 items a sort order. 21st.dev counts 12,000+
items in its catalog, templates and themes among them.

**UIverse.** Every scripted request (curl, node, a headless browser) gets Cloudflare's challenge page, and the
open-source mirror, [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy), has no metrics and stopped in September
2024. So `fetch-uiverse.mjs` runs in the console of a browser that has passed the challenge: it lists `/elements` (35
an answer, no metrics) and reads each element's favorites and views from its metadata loader, 4 requests at a time. The
listing reorders as elements are added, so a sweep finds about 97% of them; its promo slots are skipped.

## Publishing

Raise `version` in `package.json`, then `npm publish`, which builds `dist/` and ships it with `data/`.

## License

The code is MIT. The index lists the names, descriptions and links each source publishes; each component belongs to its
author, under its own license.
