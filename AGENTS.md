# AGENTS.md

Guidance for coding agents working in this repository.

## Project

OpenDesign MCP: an MCP server (`src/index.ts`) whose one tool, `search_components`, searches the index in `data/`, TSV
files the scripts in `scripts/` rebuild (README.md, "The Index"). `skills/opendesign/SKILL.md` is its skill for
skills.sh.

## Checks

```bash
npm install
npm run build          # tsc into dist/
npx -y @modelcontextprotocol/inspector --cli node dist/index.js --method tools/call \
  --tool-name search_components --tool-args-json '{"query":"date range picker","limit":2}'
```

## Publishing (maintainers)

A release raises the version in `package.json` (`npm version <version> --no-git-tag-version`) and in both `version`
fields of `server.json`, then goes to npm, the MCP Registry and GitHub, in that order: the registry reads `mcpName` from
the published package.

```bash
script -q /dev/null npm publish   # builds dist/ and ships it with data/; prints a link to approve with 2FA
mcp-publisher login github && mcp-publisher publish
gh release create v<version> --target main --title "<version>" --notes "<what this release changes>"
```

npm waits for the 2FA approval only in a terminal, so `script` gives it one; the link lasts a few minutes, and opened
late it answers "not found". A new package's first version waits behind a `0.0.0-stage` placeholder until npm's
review releases it, about 10 minutes.

A publish that fails with 404 on its PUT, or `npm whoami` with E401, means the CLI's login session has expired: run
`npm login` first.

Glama lists the server (https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP) and builds its Docker image from the
settings on its admin Dockerfile tab: build steps `["npm ci", "npm run build"]`, CMD
`["mcp-proxy", "--", "node", "dist/index.js"]`. After a release, Sync Server on the Repository tab rereads the repo, and
Build & Release on the Dockerfile tab, which the maintainer presses, tests and releases the new version.
