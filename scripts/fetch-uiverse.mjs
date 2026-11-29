// Rebuilds data/uiverse-components.tsv: every UIverse.io element with its favorites and views, most favorited first.
//
// A browser-console script, not a node one: UIverse's Cloudflare challenge answers every scripted request (curl,
// node, headless browsers) with its 4,544-byte "Attention Required" page, and the open-source mirror
// (github.com/uiverse-io/galaxy) has no metrics and stopped in September 2024. Only a browser that passed the
// challenge gets through, so no package can be loaded here and the retries below are written out.
//
// UIverse is a Remix app; its two loaders:
//   GET /elements?page=N&_data=routes/$category        35 elements a page, no metrics
//   GET /resource/post/metadata/{id}?cached=true&_data=routes/resource.post.metadata.$id   favoriteCount, viewCount
// The listing reorders as elements are added, so a sweep finds about 97% of postsCount; its promo slots
// ({"id": "uiverse-design-5"}, no friendlyId) aren't elements and are skipped.
//
// 1. Open https://uiverse.io/elements in a browser and let Cloudflare pass you.
// 2. Paste this file into the DevTools console. It logs its progress and downloads uiverse-components.tsv.
// 3. Move that file into data/.

(async () => {
  const CONCURRENCY = 4;
  const RETRIES = 3;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Retries 429 and 5xx answers with backoff, honoring Retry-After; any other failure is thrown with its URL.
  async function fetchJson(url) {
    for (let attempt = 1; ; attempt++) {
      const response = await fetch(url, { headers: { Accept: "application/json" } });
      if (response.ok) return response.json();
      if ((response.status !== 429 && response.status < 500) || attempt > RETRIES) throw new Error(`${url}: HTTP ${response.status}`);
      const wait = Number(response.headers.get("retry-after")) * 1000 || 1000 * 2 ** attempt;
      console.warn("[uiverse] retrying", { url, status: response.status, wait });
      await sleep(wait);
    }
  }

  // Runs work over items CONCURRENCY at a time.
  async function each(items, work) {
    let next = 0;
    await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
      while (next < items.length) await work(items[next++]);
    }));
  }

  const list = (page) => fetchJson(`/elements?page=${page}&_data=routes%2F%24category`);
  const first = await list(1);
  const pages = Array.from({ length: Math.ceil(first.postsCount / first.posts.length) }, (_, index) => index + 1);
  const posts = new Map();
  const add = (page) => page.posts.filter((post) => post.friendlyId && !posts.has(post.id)).forEach((post) => posts.set(post.id, post));
  add(first);
  await each(pages.slice(1), async (page) => add(await list(page)));
  console.log("[uiverse] listed", { elements: posts.size, of: first.postsCount });

  const metrics = new Map();
  const failures = [];
  await each([...posts.keys()], async (id) => {
    try {
      metrics.set(id, await fetchJson(`/resource/post/metadata/${id}?cached=true&_data=routes%2Fresource.post.metadata.%24id`));
    } catch (error) {
      failures.push({ id, error: error.message });
    }
  });
  if (failures.length) console.warn("[uiverse] elements without metrics", failures);

  // A tab or line break inside a cell would split its row.
  const cell = (value) => String(value ?? "").replace(/[\t\n\r]/g, " ").trim();
  const rows = [...posts.values()]
    .map((post) => ({ post, favorites: metrics.get(post.id)?.favoriteCount, views: metrics.get(post.id)?.viewCount }))
    .toSorted((a, b) => (b.favorites ?? 0) - (a.favorites ?? 0))
    .map(({ post, favorites, views }) => [
      post.user?.username, post.friendlyId, post.type, post.theme, post.isTailwind ? 1 : 0, favorites, views,
      `https://uiverse.io/${post.user?.username}/${post.friendlyId}`,
    ].map(cell).join("\t"));
  const tsv = [["author", "slug", "type", "theme", "tailwind", "favorites", "views", "url"].join("\t"), ...rows].join("\n") + "\n";
  const link = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([tsv], { type: "text/tab-separated-values" })),
    download: "uiverse-components.tsv",
  });
  link.click();
  console.log("[uiverse] downloaded uiverse-components.tsv", { rows: rows.length, withoutMetrics: failures.length });
})();
