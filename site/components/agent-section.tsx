import { Command } from "@/components/command"
import { GITHUB_URL, INSTALL } from "@/lib/links"

/** How to let one's coding agent choose instead */
export function AgentSection({ prompt }: { prompt: string }): React.JSX.Element {
  return (
    <section id="agent" className="flex flex-col gap-4 rounded-2xl border bg-muted/40 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">Let your agent pick</h2>
      <p className="max-w-3xl text-muted-foreground">
        OpenDesign MCP gives Claude Code, Codex, Cursor and other agents one search over 200,000 components, so they install one instead of writing it. Free, open source, no account.
      </p>
      <Command>{INSTALL}</Command>
      <p className="text-sm text-muted-foreground">Then ask: <span className="text-foreground">“{prompt}”</span></p>
      <p className="text-sm"><a href={`${GITHUB_URL}#other-clients`} className="underline underline-offset-4">Other clients and the source on GitHub</a></p>
    </section>
  )
}
