/** The runtime's own SQLite. Some run the server on Bun, which has had Node's only since 1.4, so it isn't imported. */
import { createRequire } from "node:module";
import type { DatabaseSync } from "node:sqlite";

/** What this package asks of a database; Bun's answers these calls as Node's does */
export type Database = Pick<DatabaseSync, "prepare" | "exec" | "close">;
interface BunSqlite {
  Database: new (file: string, options: { readonly?: boolean; readwrite?: boolean; create?: boolean }) => Database;
}

export function openDatabase(file: string, use: "read" | "write"): Database {
  const node = process.getBuiltinModule("node:sqlite") as { DatabaseSync: typeof DatabaseSync } | undefined;
  if (node) return new node.DatabaseSync(file, { readOnly: use === "read" });
  const bun = createRequire(import.meta.url)("bun:sqlite") as BunSqlite;
  return new bun.Database(file, use === "read" ? { readonly: true } : { readwrite: true, create: true });
}
