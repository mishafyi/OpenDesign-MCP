import Link from "next/link"
import type { ComponentProps } from "react"

type LinkProps = Omit<ComponentProps<typeof Link>, "href" | "children">

export function CtaLink({ cta, ...props }: { cta: { label: string; href: string } } & LinkProps): React.JSX.Element {
  return <Link {...props} href={cta.href}>{cta.label}</Link>
}
