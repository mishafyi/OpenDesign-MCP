// Pulls the UIverse.io element inventory WITH social metrics (favorites + views).
//
// ⚠️ THIS IS A BROWSER-CONSOLE SCRIPT, NOT A `node` SCRIPT (unlike the other two
// fetchers). UIverse sits behind a Cloudflare managed challenge that 403s every
// scripted request — `curl`, `node`, headless `fetch`, all get the 4,544-byte
// "Attention Required!" page (verified 2026-07). The open-source mirror
// (github.com/uiverse-io/galaxy) has the component source but NO metrics and is
// frozen at Sept 2024, so it can't supply favorites/views. The ONLY way to read
// the live metrics is a real browser that has solved the challenge.
//
// UIverse is a Remix app. Two loaders (discovered via the network tab):
//   - listing: GET /elements?page=N&_data=routes/$category
//       -> { posts:[{id, friendlyId, type, theme, isTailwind, user:{username}}],
//            currentPage, hasNextPage, postsCount }   (35 posts/page)
//   - metrics: GET /resource/post/metadata/{id}?cached=true&_data=routes/resource.post.metadata.$id
//       -> { viewCount, favoriteCount, ... }          (the numbers on each card)
// The listing carries NO metrics; each element's favorites+views come from its
// own metadata loader — so a full pull is ~128 listing + ~4,400 metadata calls.
//
// HOW TO RUN (reproducible by a human, ~3-5 min):
//   1. Open https://uiverse.io/elements in a normal browser and let Cloudflare
//      clear (you see the grid, not "Attention Required").
//   2. Open DevTools → Console, paste this whole file, press Enter.
//   3. It logs progress and, when done, DOWNLOADS `uiverse-components.tsv`.
//   4. Move that file into this folder.
//
// Columns: author | slug | type | theme | tailwind | favorites | views | url
// (sorted by favorites desc, like the 21st.dev TSV sorts by bookmarks.)

(async () => {
  const LIST = p => `/elements?page=${p}&_data=routes%2F%24category`;
  const META = id => `/resource/post/metadata/${id}?cached=true&_data=routes%2Fresource.post.metadata.%24id`;
  const J = u => fetch(u, { headers: { Accept: "application/json" } }).then(r => r.json());
  const pool = async (n, total, work) => {
    let i = 0;
    await Promise.all(Array(n).fill().map(async () => { while (i < total) { const cur = i++; await work(cur); } }));
  };

  // ── Phase 1: every listing page → base records (deduped by id) ──
  const p1 = await J(LIST(1));
  const pages = Math.ceil(p1.postsCount / p1.posts.length);
  const byPage = { 1: p1.posts };
  await pool(5, pages, async (k) => {
    const pg = k + 1;
    if (pg > pages || byPage[pg]) return;
    for (let a = 0; a < 3; a++) { try { byPage[pg] = (await J(LIST(pg))).posts || []; return; } catch { await new Promise(r => setTimeout(r, 400)); } }
    byPage[pg] = [];
  });
  const seen = new Set(), uniq = [];
  for (let pg = 1; pg <= pages; pg++) for (const p of (byPage[pg] || [])) {
    if (seen.has(p.id)) continue; seen.add(p.id);
    uniq.push({ id: p.id, slug: p.friendlyId || "", type: p.type || "", theme: p.theme || "", tailwind: p.isTailwind ? 1 : 0, author: (p.user && p.user.username) || "" });
  }
  console.log(`[uiverse] listing: ${uniq.length} unique of ${p1.postsCount} (pagination drift drops a few %)`);

  // ── Phase 2: per-element metrics (favorites + views) ──
  let fail = 0;
  await pool(8, uniq.length, async (i) => {
    const e = uniq[i];
    for (let a = 0; a < 3; a++) {
      try { const m = await J(META(e.id)); e.favorites = m.favoriteCount ?? ""; e.views = m.viewCount ?? ""; return; }
      catch { await new Promise(r => setTimeout(r, 300)); }
    }
    e.favorites = ""; e.views = ""; fail++;
    if (i % 500 === 0) console.log(`[uiverse] metrics ${i}/${uniq.length}`);
  });
  console.log(`[uiverse] metrics done, ${fail} failures`);

  // ── Serialize + download ──
  const cell = s => String(s ?? "").replace(/[\t\n\r]/g, " ").trim();
  const header = ["author", "slug", "type", "theme", "tailwind", "favorites", "views", "url"];
  const rows = [header.join("\t")];
  uniq.sort((a, b) => (Number(b.favorites) || 0) - (Number(a.favorites) || 0));
  for (const e of uniq) rows.push([e.author, e.slug, e.type, e.theme, e.tailwind, e.favorites, e.views, `https://uiverse.io/${e.author}/${e.slug}`].map(cell).join("\t"));
  const tsv = rows.join("\n") + "\n";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([tsv], { type: "text/tab-separated-values" }));
  a.download = "uiverse-components.tsv";
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  console.log(`[uiverse] wrote ${rows.length - 1} rows → uiverse-components.tsv`);
})();
