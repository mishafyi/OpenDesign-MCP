import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ItemList, WithContext } from "schema-dts"

import { AgentSection } from "@/components/agent-section"
import { ComponentCard } from "@/components/component-card"
import { JsonLd } from "@/components/json-ld"
import { GROUPS, inSentence, NEEDS, type Need } from "@/lib/catalog"
import { SITE_URL } from "@/lib/links"

interface Props { params: Promise<{ need: string }> }

export const dynamicParams = false
export const generateStaticParams = (): { need: string }[] => NEEDS.map(({ slug }) => ({ need: slug }))

async function needOf({ params }: Props): Promise<Need> {
  const { need: slug } = await params
  return NEEDS.find((need) => need.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, name, items, registries } = await needOf(props)
  const hasLive = items.some(({ framed }) => framed)
  return {
    title: `${name} for shadcn/ui: the ${items.length} best${hasLive ? ", live" : ""}`,
    description: `${registries} shadcn registries have a ${inSentence(name)}. The ${items.length} best side by side, with ${hasLive ? "live demos, " : ""}GitHub stars and the command that installs each.`,
    alternates: { canonical: `/${slug}/` },
  }
}

export default async function NeedPage(props: Props): Promise<React.JSX.Element> {
  const need = await needOf(props)
  const { slug, name, group, items, registries } = need
  const live = items.filter(({ framed }) => framed)
  const others = items.filter(({ framed }) => !framed)
  const related = (GROUPS.get(group) ?? []).filter((other) => other.slug !== slug)
  const list: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${name} for shadcn/ui`,
    url: `${SITE_URL}/${slug}/`,
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.address, ...(item.page ? { url: item.page } : {}) })),
  }
  return (
    <div className="wrapper flex flex-col gap-12">
      <JsonLd data={list} />
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-sm text-muted-foreground"><Link href="/#needs" className="underline underline-offset-4">All components</Link> · {group}</p>
        <h1 className="text-4xl font-bold tracking-tight text-balance">{name} for shadcn/ui</h1>
        <p className="text-lg text-muted-foreground">
          {registries} registries have one. These are the {items.length} best, one per registry, by how well they fit and how many stars the registry has on GitHub.
          {live.length > 0 && ` The ${live.length === 1 ? "first is" : `first ${live.length} are`} live, from ${live.length === 1 ? "its author's own page" : "their authors' own pages"}.`}
        </p>
      </header>
      {live.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-2">
          {live.map((item, index) => <ComponentCard key={item.address} item={item} best={index === 0} />)}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {others.map((item, index) => <ComponentCard key={item.address} item={item} best={live.length === 0 && index === 0} />)}
      </div>
      <AgentSection prompt={`Find a ${inSentence(name)} that fits this project, show me the best three and install the one I pick.`} />
      <nav aria-label={group} className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">More for {group === "AI and chat" ? group : group.toLowerCase()}</h2>
        <ul className="flex flex-wrap gap-2">
          {related.map((other) => <li key={other.slug}><Link href={`/${other.slug}/`} className="block rounded-lg border bg-card px-3 py-1.5 text-sm hover:border-primary">{other.name}</Link></li>)}
        </ul>
      </nav>
    </div>
  )
}
