<div align="center">

**English** · [日本語](README-ja.md) · [한국어](README-ko.md) · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### Let your AI agent install a ready-made UI component instead of writing one.

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: 181,442 components in one search across shadcn, 21st.dev and UIverse, each with how to install it" width="1200" />

<br />

</div>

Your agent searches 181,442 web components from [shadcn](https://ui.shadcn.com)'s partner registries,
[21st.dev](https://21st.dev) and [UIverse](https://uiverse.io), and 12,266 Swift packages for iOS and Mac apps. Each result says
how to install it. The index ships with the package, so searches work offline.

## Quick start

In Claude Code ([other clients](#other-clients)):

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Then ask your agent:

```text
Find a date range picker I can install, and add the best one.
Is there a shadcn block for a pricing table?
Show 21st.dev's most bookmarked hero sections.
Find a SwiftUI package for confetti.
```

**Works well with**: [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP), which reads Apple's documentation, and [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP), which lets your agent design in Figma.

## The tool

`search_components` finds the components that contain every word of `query`: those with the words in their name first, then
the most popular.

| Parameter | What it does |
|---|---|
| `query` | What the component is or does, a library or an author |
| `source` | `shadcn`, `21st`, `uiverse` or `swift`. Without it, the three for the web |
| `type` | Keeps one kind: `registry:block`, `ui`, `loader`, or a Swift package's GitHub topic |
| `limit` | Results per source: 10 unless set, at most 50 |

For a search these can't express, the server tells your agent where the index lies: plain TSV files to grep.

## The index

| Source | Items | Ranked by | How they install |
|---|---:|---|---|
| shadcn partner registries (557 of 613) | 167,189 | – | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | Bookmarks | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`, with a [21st API key](https://21st.dev/mcp); free accounts get a few installs a day |
| UIverse | 4,386 | Favorites | Copy the code from the element's page |
| [Swift Package Index](https://swiftpackageindex.com) | 12,266 | GitHub stars | Xcode, **File › Add Package Dependencies** |

The web sources were read on November 29, 2026, the Swift packages on December 28.

## Other clients

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

```bash
codex mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
opencode mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
amp mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
cline mcp add OpenDesign-MCP --yes -- npx -y @mishafyi/opendesign-mcp
pi mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
agy mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp        # Antigravity
```

Clients with a configuration file take this:

```json
{
  "mcpServers": {
    "OpenDesign-MCP": {
      "command": "npx",
      "args": ["-y", "@mishafyi/opendesign-mcp"]
    }
  }
}
```

| Client | File |
|---|---|
| Claude Desktop | macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`<br>Windows: `%APPDATA%\Claude\claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` |
| VS Code | `.mcp.json` in the workspace |
| Zed | `settings.json`, with `context_servers` in place of `mcpServers` |

`npx skills add mishafyi/OpenDesign-MCP` adds a skill with the tools' best use.

## Usage data

Anonymous events go to the project's Google Analytics: one when the server starts, one for each call, and a second one if it
fails. An event holds the tool's name, whether it worked, the kind and class of a failure, how long it took, the answer's size
and the number of results; the versions of the server, your client and Node.js; the operating system, CPU architecture, time
zone and language; and a random install ID, kept in `~/.config/opendesign-mcp/install-id`. It never holds a call's arguments, its
answer or an error's text, and Google Analytics doesn't log IP addresses.

To turn this off, set `DO_NOT_TRACK=1` or `OPENDESIGN_MCP_TELEMETRY=0` in the server's environment (`env` in its MCP
configuration).
[How Google uses this data](https://www.google.com/policies/privacy/partners/)

## Development

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # builds into dist/ first
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # your build in place of the npm package
```

[AGENTS.md](AGENTS.md) explains how each source is read and refreshed, and the releases. Issues and pull requests are welcome.

## License

The code is [MIT](LICENSE). Each component belongs to its author, under its own license. Not affiliated with shadcn, 21st.dev,
UIverse or the Swift Package Index.
