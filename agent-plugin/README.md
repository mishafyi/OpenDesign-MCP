# OpenDesign

Your agent finds a component somebody already built before it writes one. One search covers over 200,000 items: shadcn's own, every
partner registry that publishes an index, the 21st.dev marketplace and UIverse.io, and 12,000 Swift packages for iOS and Mac apps. The
best come first, each with how to install it. It also finds matching parts for a whole page, and shows the candidates side by side.

In Claude Code: `/plugin install opendesign --marketplace mishafyi/OpenDesign-MCP`

## What it runs and sends

- It starts the MCP server [`@mishafyi/opendesign-mcp`](https://www.npmjs.com/package/@mishafyi/opendesign-mcp) from npm. Node.js 22.18
  or later is needed.
- The index is in the package, so a search makes no network request. Showing candidates side by side loads their pictures and demo
  pages from their authors' sites. Installing a component is your agent's own step, with `npx shadcn@latest add` or the source's own way.
- Anonymous usage events go to the project's Google Analytics: which tool ran, whether it worked and how long it took, with the
  versions of the server, your client and Node.js. Never what you asked or got. To turn them off, set `DO_NOT_TRACK=1`.

The source, how the index is built and the license: https://github.com/mishafyi/OpenDesign-MCP
