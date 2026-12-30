"use client"

import Link from "next/link"
import { useState } from "react"

interface Entry { slug: string; name: string; registries: number }

/** All needs in their groups, filtered while one types */
export function NeedFinder({ groups }: { groups: readonly (readonly [string, readonly Entry[]])[] }): React.JSX.Element {
  const [query, setQuery] = useState("")
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = groups
    .map(([group, needs]) => [group, needs.filter(({ name }) => words.every((word) => name.toLowerCase().includes(word)))] as const)
    .filter(([, needs]) => needs.length > 0)
  return (
    <div className="flex flex-col gap-10">
      <label className="mx-auto flex w-full max-w-xl flex-col gap-2">
        <span className="text-sm font-medium">What do you need?</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Date picker, pricing table, AI chat…"
          className="h-12 rounded-xl border bg-background px-4 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </label>
      {shown.length === 0 && <p className="text-center text-muted-foreground">Nothing here is called that. Your agent can search all 200,000 with the MCP server below.</p>}
      {shown.map(([group, needs]) => (
        <section key={group} className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">{group}</h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {needs.map(({ slug, name, registries }) => (
              <li key={slug}>
                <Link href={`/${slug}/`} className="flex items-baseline justify-between gap-3 rounded-lg border bg-card px-3 py-2.5 text-sm hover:border-primary">
                  <span className="font-medium">{name}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{registries}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
