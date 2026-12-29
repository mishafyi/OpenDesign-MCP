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
fields of `server.json`. Once that is on `main`, a GitHub release publishes it: `publish-npm.yml` runs the tests on Node 22
and puts the package on npm, `publish-mcp.yml` waits for npm and puts it on the MCP Registry. GitHub
vouches for the maintainer both times, so no token is kept, once npm knows the workflow (npmjs.com › the package › Settings
› Trusted Publisher › GitHub Actions: `mishafyi`, the repository, `publish-npm.yml`, allow `npm publish`; then release
within two days).

```bash
gh release create v<version> --target main --title "<version>" --notes "<what this release changes>"
gh run list --limit 4                        # both jobs; `gh workflow run publish-npm.yml` runs one again
```

Until npm knows the workflow, publish by hand before the release, `npm publish --userconfig ~/.npmrc-publish`: the job leaves
a version that is on npm alone. npm takes minutes to process an upload: create the release once
`npm view @mishafyi/opendesign-mcp@<version> version` answers, or the job tries to publish it again and fails. npm ends such tokens in
January 2027.

Glama (https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP) builds the server's Docker image with the settings on its
admin Dockerfile tab: build steps `["npm ci", "npm run build"]`, CMD `["mcp-proxy", "--", "node", "dist/index.js"]`.
After a release, Sync Server on the Repository tab rereads the repo, and the maintainer presses Build & Release on the
Dockerfile tab, which tests and releases the new version.
