/** The chosen components side by side: their pictures for the agent, a page for the person. */
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import escapeHtml from "escape-html";
import pRetry, { AbortError } from "p-retry";
import { addressOf, SOURCES } from "./items.js";
import type { Item } from "./search.js";

/** An item, whether its page may stand in another one, and why that couldn't be asked, or "" */
export interface Look {
  readonly item: Item;
  readonly framed: boolean;
  readonly problem: string;
}
export interface Picture {
  readonly address: string;
  readonly data: string;
  readonly mimeType: string;
}

/** A page or picture that answered with an error */
class ShowError extends Error {}

const TIMEOUT = 8000;
/** 21st.dev's CDN makes a picture as wide as asked: 640 pixels are some 10 KB, a tenth of the original */
const sized = (picture: string, width: number): string => picture.replace("https://cdn.21st.dev/", `https://cdn.21st.dev/cdn-cgi/image/width=${width},format=webp/`);

const get = (url: string): Promise<Response> =>
  pRetry(
    async () => {
      const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT), headers: { "User-Agent": "Mozilla/5.0 (compatible; opendesign-mcp)" } });
      if (response.ok) return response;
      const error = new ShowError(`${url} answered ${response.status}`);
      throw response.status === 429 || response.status >= 500 ? error : new AbortError(error);
    },
    { retries: 2, onFailedAttempt: ({ error, attemptNumber }) => console.error("trying again", { url, attemptNumber, error: error.message }) },
  );

/** Whether the page lets others show it in a frame */
async function isFramed(page: string): Promise<boolean> {
  const { headers, body } = await get(page);
  await body?.cancel();
  return headers.get("x-frame-options") === null && !(headers.get("content-security-policy") ?? "").includes("frame-ancestors");
}

export async function pictureOf(item: Item): Promise<Picture> {
  const response = await get(sized(item.picture, 640));
  return {
    address: addressOf(item),
    data: Buffer.from(await response.arrayBuffer()).toString("base64"),
    mimeType: response.headers.get("content-type") ?? "image/webp",
  };
}

function installOf(item: Item): string {
  if (item.source === "shadcn") return `npx shadcn@latest add ${addressOf(item)}`;
  if (item.source === "21st") return `npx shadcn@latest add "${addressOf(item)}?api_key=$API_KEY_21ST"`;
  return addressOf(item);
}

function card({ item, framed, problem }: Look): string {
  const page = item.page || addressOf(item);
  const open = page.startsWith("http") ? escapeHtml(page) : "";
  const view = item.picture
    ? `<img src="${escapeHtml(sized(item.picture, 960))}" alt="">`
    : framed
      ? `<iframe src="${open}" loading="lazy" sandbox="allow-scripts allow-same-origin" title="${escapeHtml(addressOf(item))}"></iframe>`
      : `<p>${escapeHtml(problem) || (open ? "Its page can't be shown here." : "No page shows it.")}</p>`;
  const liked = item.popularity === null ? "" : ` · ${item.popularity.toLocaleString("en-US")} ${SOURCES[item.source].counted}`;
  return `<article><div class="view">${view}</div>
<h2>${escapeHtml(item.title || addressOf(item))}</h2>
<p class="facts">${escapeHtml(item.kind)}${liked}${open ? ` · <a href="${open}" target="_blank" rel="noreferrer">Open its page</a>` : ""}</p>
<p>${escapeHtml(item.description)}</p>
<pre>${escapeHtml(installOf(item))}</pre></article>`;
}

export const pageOf = (looks: readonly Look[]): string => `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${looks.length} components</title>
<style>
:root{color-scheme:light dark;font:15px/1.5 system-ui,sans-serif}
body{margin:0;padding:24px;display:grid;gap:24px;grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr))}
article{border:1px solid color-mix(in srgb,CanvasText 15%,transparent);border-radius:12px;padding:16px;min-width:0}
.view{aspect-ratio:16/10;overflow:hidden;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,CanvasText 5%,transparent)}
.view img{width:100%;height:100%;object-fit:contain}
.view iframe{width:250%;height:250%;border:0;transform:scale(.4);transform-origin:0 0;place-self:start}
h2{font-size:17px;margin:12px 0 0;overflow-wrap:anywhere}
p{margin:4px 0}.facts{opacity:.7}
pre{margin:12px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px}
</style>
${looks.map(card).join("\n")}
</html>
`;

async function lookOf(item: Item): Promise<Look> {
  if (item.picture || !item.page) return { item, framed: false, problem: "" };
  try {
    return { item, framed: await isFramed(item.page), problem: "" };
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    return { item, framed: false, problem: `Its page didn't answer: ${error.message}` };
  }
}

/** The components on one page, written where the system keeps passing files, and what went wrong with each */
export async function writePage(items: readonly Item[]): Promise<{ file: string; looks: readonly Look[] }> {
  const looks = await Promise.all(items.map(lookOf));
  const file = path.join(await mkdtemp(path.join(tmpdir(), "opendesign-")), "components.html");
  await writeFile(file, pageOf(looks));
  return { file, looks };
}
