/** The index of this version, built at the first use into the user's cache folder and shared by all sessions. */
import { once } from "node:events";
import { existsSync, statSync } from "node:fs";
import { mkdir, readdir, rename, rm } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { Worker } from "node:worker_threads";
import { openDatabase, type Database } from "./sqlite.js";

class IndexBuildError extends Error {}

const cacheFolder = (): string => path.join(process.env["XDG_CACHE_HOME"] ?? path.join(homedir(), ".cache"), "opendesign-mcp");
const DATA = path.join(import.meta.dirname, "../data");
/** What the index is made of; its size stands in the index's name, so other data under the same version is built again */
const MADE_OF = [
  path.join(import.meta.dirname, "build-index.js"),
  ...["shadcn-partners-components", "shadcn-registries", "21st-dev-marketplace-components", "uiverse-components", "swift-packages"].map((name) => path.join(DATA, `${name}.tsv`)),
];
const SIZE = MADE_OF.reduce((sum, file) => sum + statSync(file).size, 0);

export const indexFile = (version: string): string => path.join(cacheFolder(), `index-${version}-${SIZE}.sqlite`);

/** Builds in a worker, so the server answers meanwhile, and under a name of its own: sessions may build at once. */
async function build(file: string): Promise<void> {
  const draft = `${file}.${process.pid}`;
  await mkdir(path.dirname(file), { recursive: true });
  await rm(draft, { force: true });
  const [code] = (await once(new Worker(new URL("./build-index.js", import.meta.url), { workerData: { file: draft } }), "exit")) as [number];
  if (code !== 0) throw new IndexBuildError(`The index couldn't be built in ${draft}: its worker ended with ${code}`);
  await rename(draft, file);
}

/** Older versions' indexes, some 75 MB each. Windows keeps one another session has open: the next version removes it. */
async function removeOthers(file: string): Promise<void> {
  const names = (await readdir(path.dirname(file))).filter((name) => /^index-.*\.sqlite$/.test(name) && name !== path.basename(file));
  for (const name of names) {
    await rm(path.join(path.dirname(file), name), { force: true }).catch((error: unknown) => console.error("an old index stays", { name, error }));
  }
}

export async function openIndex(version: string): Promise<Database> {
  const file = indexFile(version);
  if (!existsSync(file)) {
    await build(file);
    await removeOthers(file);
  }
  return openDatabase(file, "read");
}
