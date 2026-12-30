import type { Metadata } from "next"

import { AgentSection } from "@/components/agent-section"
import { NeedFinder } from "@/components/need-finder"
import { GROUPS, NEEDS, REGISTRIES } from "@/lib/catalog"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Home(): React.JSX.Element {
  const groups = [...GROUPS].map(([group, needs]) => [group, needs.map(({ slug, name, registries }) => ({ slug, name, registries }))] as const)
  return (
    <div className="wrapper flex flex-col gap-16">
      <header className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">Somebody already built it.</h1>
        <p className="text-lg text-pretty text-muted-foreground">
          {NEEDS.length} things a website or app needs, each with the best components from {REGISTRIES} shadcn registries: see them live, side by side, and install one with one command.
        </p>
      </header>
      <div id="needs"><NeedFinder groups={groups} /></div>
      <p className="-mt-8 text-center text-sm text-muted-foreground">The number says how many registries have one.</p>
      <AgentSection prompt="Find a date range picker I can install, and add the best one." />
    </div>
  )
}
