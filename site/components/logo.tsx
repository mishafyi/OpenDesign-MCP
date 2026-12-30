import { cn } from "@/lib/utils"

/** The MCP server's picture and name; the blocks size it with a height class. */
export function Logo({ className }: { className?: string }): React.JSX.Element {
  return (
    <span className={cn("flex items-center gap-2.5 text-xl font-bold tracking-tight whitespace-nowrap text-foreground", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export has no image optimizer */}
      <img src="/icon.svg" alt="" className="h-full w-auto" />
      OpenDesign
    </span>
  )
}
