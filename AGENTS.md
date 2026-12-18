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
npm test               # src/telemetry.ts, the usage events (README.md, "Usage data")
npx -y @modelcontextprotocol/inspector --cli node dist/index.js --method tools/call \
  --tool-name search_components --tool-args-json '{"query":"date range picker","limit":2}'
```

## Publishing (maintainers)

A release raises the version in `package.json` (`npm version <version> --no-git-tag-version`) and in both `version`
fields of `server.json`, then goes to npm, the MCP Registry and GitHub, in that order: the registry reads `mcpName` from
the published package.

```bash
npm publish --userconfig ~/.npmrc-publish   # builds dist/ and ships it with data/
mcp-publisher login github && mcp-publisher publish
gh release create v<version> --target main --title "<version>" --notes "<what this release changes>"
```

`~/.npmrc-publish` holds the maintainer's npm token that publishes without a 2FA approval (bypass 2FA, read and write on
every package), until npm revokes such tokens in January 2027. Without it, `script -q /dev/null npm publish` prints a
link to approve with 2FA (npm waits for it only in a terminal); the link lasts a few minutes, and opened late it answers
"not found". E401 from `npm whoami --userconfig ~/.npmrc-publish`, or a 404 on the publish's PUT, means the token or the
login has expired. A new version can take a few minutes to install from npm, so the registry step waits until
`npm view @mishafyi/opendesign-mcp version --prefer-online` shows it.

Glama (https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP) builds the server's Docker image with the settings on its
admin Dockerfile tab: build steps `["npm ci", "npm run build"]`, CMD `["mcp-proxy", "--", "node", "dist/index.js"]`.
After a release, Sync Server on the Repository tab rereads the repo, and the maintainer presses Build & Release on the
Dockerfile tab, which tests and releases the new version.
