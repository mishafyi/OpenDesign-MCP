import data from "@/data/needs.json"

export interface Component {
  address: string
  author: string
  description: string
  stars: number | null
  /** The author's page that shows it, "" when there is none */
  page: string
  /** Whether that page lets itself be shown in another one */
  framed: boolean
}

export interface Need {
  slug: string
  name: string
  group: string
  /** How many registries have one */
  registries: number
  items: Component[]
}

export const NEEDS: readonly Need[] = data.needs
/** How many registries the index holds */
export const REGISTRIES: number = data.registries
export const GROUPS: ReadonlyMap<string, readonly Need[]> = Map.groupBy(NEEDS, ({ group }) => group)

/** "date range picker", but "QR code" and "AI chat": a name inside a sentence */
export const inSentence = (name: string): string => (/^[A-Z][a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name)
