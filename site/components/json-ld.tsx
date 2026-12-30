import type { Thing, WithContext } from "schema-dts"

/** Structured data about a page, for search engines and AI answers. */
export function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }): React.JSX.Element {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}
