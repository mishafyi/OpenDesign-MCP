# Registry Guide

This folder answers one question quickly:
**"Is there already a shadcn component that does X, and where do I install it from?"**

Grepping two TSVs beats searching five websites. The inventory covers:

- **44,131 components** across 260 canonical shadcn partner registries (the `@namespace` ecosystem — `@shadcn`, `@magicui`, `@kibo`, `@coss`, etc.)
- **5,932 components** from the 21st.dev community marketplace across 636 authors, with social metrics (bookmarks, likes, downloads)
- **4,357 elements** from UIverse.io across 1,141 authors, with favorites + views — a SEPARATE ecosystem of plain CSS/Tailwind copy-paste UI (buttons, loaders, cards…), **not** shadcn-CLI-installable; included for breadth of "is there a component that does X" discovery

That's **~54,400 components** total. The first two cover ~95% of the shadcn _registry_ ecosystem's machine-readable index; UIverse is a different, copy-paste ecosystem (you paste HTML/CSS, you don't `npx shadcn add`).

## Why this exists in the repo

Without this folder, picking a component for a new feature is painful:

1. Remember which of ~290 registries might have what you need
2. Search each manually with `npx shadcn search @ns -q "X"` — slow, one registry at a time
3. Realize the CLI's `search` is paginated to 100 by default — you're silently missing 80% of large registries
4. Fall back to Googling, land on one random registry's website, repeat

With this folder it's one `rg` across both TSVs. Sub-second.

The inventory also surfaces information you can't get from the CLI alone:

- **Popularity signals** on 21st.dev items (bookmarks/likes/downloads)
- **Failure modes** (which partners are broken, with reasons)
- **Coverage gaps** (what we couldn't enumerate, and why)
- **A git-trackable snapshot** — future diffs show exactly which components got added to each registry over time

## Folder contents

| File                                  | Size      | Purpose                                                                                                                                                         |
| ------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REGISTRY_GUIDE.md`                   | this file | Operational reference                                                                                                                                           |
| `shadcn-partners-directory.json`      | 273 KB    | Snapshot of the canonical 292-entry shadcn partner directory (mirror of `https://ui.shadcn.com/r/registries.json`), now including each partner's `health` block |
| `shadcn-partners-components.tsv`      | 6.8 MB    | **44,131 items** × 260 enumerable partners. Columns: `registry \| name \| type \| description \| add_command`                                                   |
| `shadcn-partners-unavailable.tsv`     | 0.6 KB    | 31 partners we can't enumerate, with reason (`no-index` or `rate-limited`)                                                                                      |
| `21st-dev-marketplace-components.tsv` | 2.8 MB    | **5,932 items** × 636 authors with social metrics. Columns include `likes`, `bookmarks`, `downloads`, `view_count`, `tags`, `install_url`                       |
| `uiverse-components.tsv`              | 414 KB    | **4,357 elements** × 1,141 authors. Columns: `author \| slug \| type \| theme \| tailwind \| favorites \| views \| url`. CSS/Tailwind copy-paste, not shadcn    |
| `fetch-shadcn-partners.mjs`           | script    | Rebuilds `shadcn-partners-components.tsv` + `shadcn-partners-unavailable.tsv` from the directory snapshot                                                       |
| `fetch-21st-dev-marketplace.mjs`      | script    | Rebuilds `21st-dev-marketplace-components.tsv` via 21st.dev's tRPC API                                                                                          |
| `fetch-uiverse.mjs`                   | script    | Rebuilds `uiverse-components.tsv` — **browser-console** script (UIverse is Cloudflare-walled; no `node` path). Paste into DevTools on uiverse.io/elements       |

---

## How the shadcn registry system works (30-second primer)

The shadcn CLI is a **dumb URL fetcher**:

1. `npx shadcn@latest add <target>` resolves `<target>` to a URL (either from `components.json` namespace mappings, or you pass a full URL directly)
2. Fetches that URL's shadcn registry-item JSON
3. Writes the described files into your project under the aliases in `components.json`

No npm install, no transitive dependency graph. Every component becomes editable source code in your repo. Once copied, the registry has no further influence.

**Partners** publish their catalogs at `https://site.com/r/registry.json` (the canonical convention). The **blessed partner directory** at `https://ui.shadcn.com/r/registries.json` lists 292 partners that shadcn has curated — a JSON array of `{name, homepage, url, description, health}` objects. The CLI fetches this directory at runtime when you run `registry add @someone` to resolve the namespace to a URL template.

Since **2026-08-24** every entry also carries a `health` block — shadcn now monitors its own partners (`status`, a 0-100 `score`, `availability7d`/`30d`, and a `statusReason.code`). Current spread: 224 `healthy`, 35 `unavailable`, 29 `degraded`, 4 `observing`. See gotcha 9 — it is a useful pre-filter, not a substitute for our probe.

Not all 292 publish their `/registry.json` correctly — see `shadcn-partners-unavailable.tsv`.

---

## Our three pipelines — final approaches

### 1. Canonical partners → `fetch-shadcn-partners.mjs`

Script handles every reasonable variation registry authors actually use in the wild:

- Primary: `{base}/registry.json` (the standard)
- Parent-dir variant: `{origin}/registry.json` (e.g., `ui.aceternity.com/registry.json`)
- `"all"` bundle: `/r/all.json` — used by creative-tim + nexus-elements as a single mega-component whose `registryDependencies` lists all sub-components
- `{style}` placeholder substitution: tries `new-york`, `default`, `radix`, `base`, `new-york-v4`
- JSON shapes: direct array, or object wrapping an array in `items`/`components`/`registry`/`blocks`
- Cloudflare protection: browser UA headers + one 3-second retry on 429

Concurrency 16, a couple of minutes, writes 44,131 items across 260 partners +
31 documented failures (`no-index`, or `rate-limited` for the bot-protected
few). A 261st partner (`@shoogle`) enumerates fine but publishes an empty
index, so it contributes 0 rows.

Full implementation: [`fetch-shadcn-partners.mjs`](./fetch-shadcn-partners.mjs)

### 2. 21st.dev marketplace → `fetch-21st-dev-marketplace.mjs`

21st.dev is NOT a canonical shadcn partner:

- Uses a **2-segment URL scheme** (`/r/{author}/{slug}`) incompatible with shadcn's single-namespace system
- Does **not** publish a `/registry.json` index
- Pagination via `?page=N` on the HTML listing is server-ignored (client-side only)

But it exposes a **tRPC API** at `https://21st.dev/api/trpc/demos.list` (discovered by watching the browser's network tab).

Key learning: the API supports **both** `offset` and `cursor` pagination. `offset` silently caps at the top ~200 items per sort order (we caught only 456 items across all 5 sorts). Switching to **`cursor`-based pagination** unlocked the full dataset — 5,932 items. Always prefer cursor when a tRPC endpoint exposes one in its response.

Full implementation: [`fetch-21st-dev-marketplace.mjs`](./fetch-21st-dev-marketplace.mjs)

### 3. UIverse.io → `fetch-uiverse.mjs` (browser-only)

A DIFFERENT ecosystem: ~4,400 community CSS/Tailwind copy-paste elements (buttons, loaders, cards, switches…), MIT, with `favorites` + `views` per element. NOT shadcn — you paste HTML/CSS, you don't `npx shadcn add`. Added for breadth of visual/micro-component discovery.

The catch: **UIverse is behind a Cloudflare managed challenge that 403s every scripted request** — `curl`, `node`, headless `fetch` all get the 4,544-byte "Attention Required" page (verified 2026-07). The open-source mirror ([uiverse-io/galaxy](https://github.com/uiverse-io/galaxy)) has the source but **no metrics and is frozen at Sept 2024**, so it can't supply favorites/views. The only path to live metrics is a real browser that has solved the challenge — so `fetch-uiverse.mjs` is a **browser-console script**, not a `node` one.

It's a Remix app with two loaders (found via the network tab): the listing `GET /elements?page=N&_data=routes/$category` (35/page, base fields only — no metrics) and per-element `GET /resource/post/metadata/{id}?cached=true&_data=…` (`viewCount` + `favoriteCount`). A full pull is ~128 listing + ~4,400 metadata calls, all same-origin from the CF-cleared page. Pagination drifts (the list re-orders as elements are added), so a sweep dedupes to ~98% of `postsCount`.

Full implementation: [`fetch-uiverse.mjs`](./fetch-uiverse.mjs)

---

## Using the inventory

### Grep recipes

```bash
# ────────── Shadcn partners ──────────

# All items from one registry
rg "^shadcn-studio\t" shadcn-partners-components.tsv

# All blocks (complete page sections)
rg "\tregistry:block\t" shadcn-partners-components.tsv

# Anything about "autocomplete"
rg -i "autocomplete" shadcn-partners-components.tsv

# Async-loading autocomplete specifically (rare across 21k items)
rg -i "async.*auto|auto.*async" shadcn-partners-components.tsv

# Every async-compatible currency input
rg -i "number-?field|currency" shadcn-partners-components.tsv

# Company logos in the svgl catalog
rg -i "^svgl\t.*(openai|anthropic|nvidia|stripe)" shadcn-partners-components.tsv

# ────────── 21st.dev (with bookmarks ranking) ──────────

# Everything about "leaderboard"
rg -i "leaderboard" 21st-dev-marketplace-components.tsv

# Top 20 most-bookmarked items overall
tail -n +2 21st-dev-marketplace-components.tsv | sort -t$'\t' -k8,8nr | head -20 | cut -f1,2,4,8

# All hero-related items ranked by bookmarks
rg -i "hero" 21st-dev-marketplace-components.tsv | sort -t$'\t' -k8,8nr | head -10

# ────────── UIverse (CSS/Tailwind, favorites + views) ──────────

# Top 15 most-favorited elements overall (col6 = favorites, col7 = views)
tail -n +2 uiverse-components.tsv | sort -t$'\t' -k6,6nr | head -15 | cut -f1,2,3,6,7

# Most-favorited LOADERS specifically (col3 = type)
tail -n +2 uiverse-components.tsv | awk -F'\t' '$3=="loader"' | sort -t$'\t' -k6,6nr | head -10 | cut -f2,6,7

# Tailwind-only elements (col5 = 1), by favorites
tail -n +2 uiverse-components.tsv | awk -F'\t' '$5=="1"' | sort -t$'\t' -k6,6nr | head -10 | cut -f2,3,6

# ────────── All three TSVs at once ──────────

# Any mention of "spinner" across all three (UIverse is where the CSS ones live)
rg -i "spinner" shadcn-partners-components.tsv 21st-dev-marketplace-components.tsv uiverse-components.tsv
```

### Installing what you find

- **Shadcn partner**: copy the `add_command` column (e.g., `@kibo/dropzone`) and run `npx shadcn@latest add @kibo/dropzone`. If the namespace isn't already in `components.json`, first run `npx shadcn@latest registry add @kibo`.
- **21st.dev**: copy the `install_url` column (e.g., `https://21st.dev/r/easemize/sign-up`) and run `npx shadcn@latest add "<url>"`. **No namespace shortcut exists** because 21st.dev uses a 2-segment URL that shadcn's single-placeholder system can't represent.
- **UIverse**: NOT a shadcn registry — there is no install command. Open the `url` column in a browser and **copy the HTML/CSS** (or `git clone github.com/uiverse-io/galaxy` for the ≤Sept-2024 source). It's a copy-paste snippet, not a CLI-installable component.

---

## Refreshing the inventory

```bash
REG=docs/features/ui-components/shadcn-component-registry

# 1. Refresh the canonical partner directory snapshot (shadcn team adds new
#    partners fast — 176→246 May–July 2026, 246→292 July–Sept 2026)
curl -sL "https://ui.shadcn.com/r/registries.json" -o "$REG/shadcn-partners-directory.json"
#    (curl writes it minified, ~211 KB; it is committed as fetched.)

# 2. Regenerate the two node-scriptable TSVs (both self-locate their I/O via
#    import.meta.dirname, so they can run from anywhere)
node "$REG/fetch-shadcn-partners.mjs"        # ~2 min
node "$REG/fetch-21st-dev-marketplace.mjs"   # ~60s

# 3. UIverse is Cloudflare-walled — NO node path. In a normal browser, open
#    https://uiverse.io/elements (let CF clear), then paste fetch-uiverse.mjs
#    into the DevTools console. It downloads uiverse-components.tsv (~4 min);
#    move that file into $REG.
```

The two node scripts regenerate deterministically from the directory snapshot; UIverse needs the manual browser step (gotcha 8). Commit the TSVs so git diffs show exactly which components got added to (or removed from) each source between refreshes.

---

## Gotchas (hard-earned)

1. **`npx shadcn search` caps at 100 items by default** — silently. Partners with 200+ items (shadcn-studio has 687; shadcn-ui-blocks 3,963) get truncated. Pass `-l 5000` or skip the CLI entirely and hit `/registry.json` directly.

2. **Offset pagination isn't always complete.** 21st.dev's tRPC caps offset at top-200 per sort; cursor-based pagination reached the full DB. When a tRPC response shows `nextCursor`, always prefer cursor.

3. **Registry authors don't follow conventions.** Some publish `/registry.json`, some `/all.json`, some single-item bundles, some have `{style}` placeholders, some single-author namespaces and some 2-segment marketplaces. `fetch-shadcn-partners.mjs` handles the mess; ad-hoc scripts usually don't.

4. **The canonical partner directory is undocumented.** It lives at `https://ui.shadcn.com/r/registries.json` — found only by tracing what `npx shadcn registry add @foo` fetches at runtime (`NODE_DEBUG=http`). Treat it as authoritative; the `awesome-shadcn-ui` GitHub list is a looser superset that includes broken or unreviewed registries.

5. **When probing unknown APIs, deliberately send bad input.** tRPC and most typed APIs return verbose Zod error messages enumerating valid values (`"expected": "'downloads' | 'likes' | 'bookmarks' | 'date' | 'recommended'"`). Faster than reading source or guessing.

6. **URL installs work for any shadcn-compatible JSON endpoint.** `npx shadcn add "https://anywhere.com/r/thing.json"` — the CLI doesn't check that the domain is registered. This is how 21st.dev components install despite the namespace system rejecting them.

7. **Naming matters in `components.json`.** Aliases must mirror `tsconfig.json` paths. The CLI doesn't validate this — if they drift, files get written to the wrong directory and imports silently fail at build.

8. **Some sources are Cloudflare-walled — a browser is the only way in.** UIverse 403s every scripted request (`curl`/`node`/headless `fetch`) with the managed-challenge page, so `fetch-uiverse.mjs` is a **browser-console** script run from a CF-cleared tab, where same-origin `fetch()` inherits the clearance cookie. Its favorites/views aren't in the open-source mirror (that repo is metrics-free and frozen at Sept 2024). Same wall the `motion-primitives`/`cult-ui` shadcn partners hit (they land in `shadcn-partners-unavailable.tsv` as `rate-limited`). If a source you want returns a 4,544-byte "Attention Required" page, stop trying to script it and drive a real browser.

9. **The directory's new `health` field is a triage hint, not the enumeration
   source — it disagrees with a real probe in _both_ directions.** Since
   2026-08-24 each entry carries `health.status` (224 healthy / 35 unavailable
   / 29 degraded / 4 observing on 2026-09-03). Measured against our own sweep:

   - We enumerate **8 partners shadcn marks `unavailable`** (576 items:
     `@remotionui` 224, `@ai-blocks` 127, `@aniui` 118, `@creative-tim` 45,
     `@evilbuttons` 31, `@abstract` 13, `@saaskit` 10, `@nexus-elements` 8).
     Their check probes the canonical URL only; ours also tries `/all.json`
     bundles, the parent dir, and `{style}` substitution — `creative-tim` and
     `nexus-elements` are exactly the `all.json` case. Trusting `health` alone
     would have silently dropped those 576 items.
   - All 29 `degraded` partners (`item_validation_failures` /
     `index_schema_invalid`) enumerate fine for us. Degraded means their items
     fail shadcn's schema validation, not that the index is unreadable.
   - Our 31 failures = 27 of their `unavailable` + all 4 `observing`.

   **Don't read the numbers on an `observing` entry.** All four share
   byte-identical `availability7d` (0.880427), `availability30d` (0.880495) and
   `firstObservedAt` — it's a placeholder for "no baseline yet", not a
   measurement. Use `health` to explain _why_ a partner is missing after a
   sweep; keep probing for the inventory itself.

---

## Current coverage (last refreshed 2026-09-03)

|                                            |      Count |
| ------------------------------------------ | ---------: |
| Canonical shadcn partners in directory     |        292 |
| Partners we successfully enumerated        |        261 |
| — of those, contributing ≥1 item           |        260 |
| Partners with no enumerable index          |         31 |
| **Items from shadcn partners**             | **44,131** |
| 21st.dev authors                           |        636 |
| **Items from 21st.dev** (cursor sweep)     |  **5,932** |
| UIverse authors                            |      1,141 |
| **Elements from UIverse** (97.8% of 4,456) |  **4,357** |
| **Grand total in this inventory**          | **54,420** |

Growth since the 2026-07-26 refresh: +46 partners in the directory (2 dropped,
48 added), +7,431 partner items, +216 on 21st.dev, +67 on UIverse.

The 21st.dev count is the full `demos.list` cursor sweep — the reliable
enumerable set (offset pagination caps at ~200/sort; see gotcha 2). A handful of
sitemap-only items at `https://21st.dev/r/{author}/{slug}` may exist that
`demos.list` never surfaces; the gap was not re-measured this refresh (it would
mean parsing the sitemap and fetching each URL individually — ~5 min, and no
social metrics for those rows).

---

## Failure reasons for the unavailable shadcn partners

`fetch-shadcn-partners.mjs` records exactly two reasons (see
`shadcn-partners-unavailable.tsv` for the current list — 28 `no-index` +
3 `rate-limited` as of 2026-09-03):

- **`no-index`**: the site exists and components are publicly installable by
  exact name, but it publishes no `/registry.json` under any of the probed
  candidate URLs — so we can't enumerate it. This is the large majority.
- **`rate-limited`**: every candidate URL returned 429 even after the one 3s
  retry. Sometimes a genuine transient limit that clears next run — but it also
  covers persistent bot-protection walls that 429 our UA every time. The same
  three have now been stuck for two consecutive refreshes (2026-07 and
  2026-09), each re-probed directly on 2026-09-03 and still 429: `cult-ui`,
  `motion-primitives` (Vercel Security Checkpoint, needs a headless browser)
  and `elevenlabs-ui`. Treat that trio as permanent, not transient — but still
  re-probe before assuming the same of a newly-appearing entry.

Items from these registries stay installable via their exact `@namespace/name`
URL if you know it — just not discoverable via our inventory. (Finer manual
categories — captcha, broken-redirect, network-unreachable — that older
snapshots listed are not something the script emits; it collapses every
non-429 miss to `no-index`.)
