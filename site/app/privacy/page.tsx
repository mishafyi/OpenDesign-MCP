import type { Metadata } from "next"

import { GITHUB_URL } from "@/lib/links"

export const metadata: Metadata = { title: "Privacy policy: OpenDesign", alternates: { canonical: "/privacy/" } }

const LINK = "cursor-pointer underline underline-offset-4"

export default function Privacy(): React.JSX.Element {
  return (
    <div className="wrapper">
      <article className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">Privacy policy</h1>
        <p>
          opendesign.myclaudeapp.com counts the pages you view with Google Analytics (
          <a href="https://www.google.com/policies/privacy/partners/" className={LINK}>how Google uses this data</a>). In the EU, EEA, UK and
          Switzerland it sets its cookies only after you accept them in the banner. Change your choice here:{" "}
          <button type="button" data-cc="show-preferencesModal" className={LINK}>Cookie preferences</button>.
        </p>
        <p>The live demos load from their authors&apos; own sites.</p>
        <p>
          What the MCP server sends, and how to turn it off: <a href={`${GITHUB_URL}/blob/main/USAGE-DATA.md`} className={LINK}>Usage data</a>.
          Questions: <a href={`${GITHUB_URL}/issues`} className={LINK}>GitHub</a>.
        </p>
      </article>
    </div>
  )
}
