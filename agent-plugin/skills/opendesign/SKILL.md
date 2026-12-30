---
name: opendesign
description: Find a UI component to install before writing one, with the OpenDesign MCP server, which searches shadcn's own components, its partner registries, the 21st.dev marketplace and UIverse.io, the best first, each with how to install it. Use it before building a React, Tailwind or shadcn/ui component, a landing page or a SwiftUI control.
---

# OpenDesign

Install a component someone already built instead of writing one, with the OpenDesign MCP server (`OpenDesign-MCP`):
an index of shadcn's own components, its partner registries, the 21st.dev marketplace and UIverse.io that ships with the
server, so a search makes no network request.

## Connect

Installing this skill adds instructions only; it doesn't register the server. If the OpenDesign tools aren't
available, add the server to your agent and restart it. In Claude Code:

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Other clients take the same command in their MCP settings: `"command": "npx", "args": ["-y",
"@mishafyi/opendesign-mcp"]`. It needs Node.js 22.18 or later, and no API key or account.

## Use

- Before writing a UI component, call `search_components` with the need in words or a sentence ("pricing cards with a
  yearly toggle"); the best come first. `source` keeps one source and `type` one kind of item.
- For a whole page, call `match_parts` with its parts (["hero", "pricing", "faq", "footer"]): it names the registries that
  have them all, so the page has one design.
- When looks decide, call `show_components` with two to six candidates, open the page it writes for the person and let them
  pick. The pictures it returns show you the same.
- A shadcn item installs with `npx shadcn@latest add <item>`, and `npx shadcn@latest view <item>` shows its
  files first. A 21st.dev item installs from its URL with a 21st API key. A UIverse element is copied from its page.
- In an iOS or Mac app, look for Apple's own view first, then search with `source: "swift"`: Swift packages by GitHub
  stars. Check the package's platforms on its Swift Package Index page before adding it.
- For a search the tools can't express, ask the index file the server's instructions name with `sqlite3`.
