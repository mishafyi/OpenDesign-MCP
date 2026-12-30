// What the weekly readers fall back on when a site doesn't let them in: the rows of the last reading.

// Cloudflare's robot check answers 403 and a busy site 429, while both are open to people
const TURNED_AWAY = new Set(["http-403", "http-429"]);

/** The rows of a data file by their first column, the registry */
export const byRegistry = (table) => Map.groupBy(table.trimEnd().split("\n").slice(1), (row) => row.split("\t", 1)[0]);

/** The registries that turned the reader away, each with its rows of the last reading */
export const keptFrom = (results, last) =>
  new Map(results.flatMap(({ ns, failure }) => (TURNED_AWAY.has(failure) && last.has(ns) ? [[ns, last.get(ns)]] : [])));
