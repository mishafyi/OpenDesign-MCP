import { ExternalLinkIcon, StarIcon } from "lucide-react"

import { Command } from "@/components/command"
import type { Component } from "@/lib/catalog"

/** One component: its author's own page live and small, what it is and how to install it */
export function ComponentCard({ item, best }: { item: Component; best: boolean }): React.JSX.Element {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-2xl border bg-card p-4">
      {item.framed && (
        <a href={item.page} target="_blank" rel="noreferrer" aria-label={`Open the page of ${item.address}`} className="relative block aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
          {/* The page itself, as wide as on a laptop. Nobody clicks in it here, and it can't read what the browser keeps for it. */}
          <iframe
            src={item.page}
            title={`${item.address}, live`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            tabIndex={-1}
            scrolling="no"
            className="pointer-events-none absolute top-0 left-0 h-[250%] w-[250%] origin-top-left scale-[.4] border-0"
            {...{ credentialless: true }}
          />
        </a>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="min-w-0 text-base font-semibold break-all">{item.address}</h2>
        {best && <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">Our pick</span>}
      </div>
      {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
      <div className="mt-auto flex flex-col gap-3">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {item.stars !== null && item.stars > 0 && (
            <span className="inline-flex items-center gap-1"><StarIcon className="size-3.5" aria-hidden />{item.stars.toLocaleString("en-US")} for @{item.author} on GitHub</span>
          )}
          {item.page && <a href={item.page} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-foreground">See it <ExternalLinkIcon className="size-3.5" aria-hidden /></a>}
        </p>
        <Command>{`npx shadcn@latest add ${item.address}`}</Command>
      </div>
    </article>
  )
}
