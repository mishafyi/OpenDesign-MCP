<div align="center">

**English** · [日本語](README-ja.md) · [한국어](README-ko.md) · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### Your coding agent picks from 200,000 design components instead of writing its own.

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://raw.githubusercontent.com/mishafyi/OpenDesign-MCP/main/assets/banner.png" alt="Asked for pricing cards with a yearly toggle, the agent shows three that exist, side by side" width="1200" />

</div>

Say what you need in a sentence. The best matches come first, side by side, and each says how to install it: components for
websites, packages for iPhone and Mac apps. Look around [in the browser](https://opendesign.myclaudeapp.com).

## Quick start

```bash
npx add-mcp @mishafyi/opendesign-mcp -g
```

It asks which of your coding agents to set up: Claude Code, Codex, Cursor or [25 others](https://github.com/neon-solutions/add-mcp#supported-agents). Then ask one of them:

```text
Pricing cards with a toggle for yearly billing: is there something ready?
Show me the best three date range pickers side by side.
I need a landing page in one style: hero, pricing, testimonials, FAQ and footer.
Find a SwiftUI package for confetti.
```

## What your agent can do

- **Find** a component by what it does: `search_components`
- **Compare** candidates on one page, with a picture or live demo of each: `show_components`
- **Match** the parts of a whole page, so they share one style: `match_parts`

Searches work offline, as the index comes with the package.

<details>
<summary><b>Where the components come from, and how each installs</b></summary>

| Source | Items | Ranked by | How they install |
|---|---:|---|---|
| shadcn and its partner registries (680 of 740) | 189,000 | Stars of the registry's GitHub project | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | Bookmarks | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`, with a [21st API key](https://21st.dev/mcp); free accounts get a few installs a day |
| UIverse | 4,386 | Favorites | Copy the code from the element's page |
| [Swift Package Index](https://swiftpackageindex.com) | 12,000 | GitHub stars | Xcode, **File › Add Package Dependencies** |

shadcn's registries and the Swift packages are read again every Monday; 21st.dev and
UIverse were read on November 29, 2026. The first search of a new version takes about five seconds, while the server sorts the index. Not affiliated with any of them.

</details>

<details>
<summary><b>Set it up by hand</b></summary>

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

In Claude Code, run `claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp`. Any client with a configuration file takes this:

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

`npx skills add mishafyi/OpenDesign-MCP` adds a skill with the tools' best use.

</details>

<details>
<summary><b>Development</b></summary>

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # builds into dist/ first
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # your build in place of the npm package
```

[AGENTS.md](AGENTS.md) explains how each source is read and refreshed, and the releases. Issues and pull requests are welcome.

</details>

## Usage data

Anonymous events go to the project's Google Analytics: which tool ran, how it went, and the versions and system it ran on. Never what
you asked or what came back. `DO_NOT_TRACK=1` in the server's environment turns this off. [Everything an event holds](USAGE-DATA.md)

## License

[MIT](LICENSE). Each component belongs to its author, under its own license.

**Works well with**: [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP), which reads Apple's documentation, and [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP), which lets your agent design in Figma.
