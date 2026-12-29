<div align="center">

[English](README.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **简体中文**

# OpenDesign MCP

### 让你的 AI Agent 安装现成的 UI 组件，而不是从头手写。

**一次搜索，覆盖来自 shadcn、21st.dev 和 UIverse 的 181,442 个组件。**

[![npm version](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![MCP tools](https://img.shields.io/badge/MCP-1_tool-5c4ee5?style=flat-square)](#️-可用工具)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![skills.sh](https://skills.sh/b/mishafyi/opendesign-mcp?style=flat-square)](https://skills.sh/mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

[快速开始](#-快速开始) · [安装](#-安装) · [使用示例](#-使用示例) · [可用工具](#️-可用工具) · [索引](#️-索引) · [开发](#-开发)

<code>npx -y @mishafyi/opendesign-mcp</code>

<br />

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP：一次搜索覆盖 shadcn、21st.dev 和 UIverse 的 181,442 个组件，并附带各自的安装方式" width="1200" />

</div>

---

让你的 Agent 找一个日期选择器、定价表或动画按钮：它会从别人已经构建好的 181,442 个组件中搜索并直接安装，而不是自己重新编写。该索引涵盖了所有公开发布索引的
[shadcn](https://ui.shadcn.com) 合作注册表、[21st.dev](https://21st.dev) 组件市场，以及
[UIverse.io](https://uiverse.io) 可直接复制粘贴的 CSS 和 Tailwind 元素。对于 iOS 和 Mac 应用，它还收录了
[Swift Package Index](https://swiftpackageindex.com) 中的 12,266 个包及其 GitHub Star 数。索引随软件包一同发布，因此搜索无需发起网络请求，且每条结果都会说明安装方式。

## 🚀 快速开始

### Claude Code

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

### Claude Desktop

将以下内容添加到 `~/Library/Application Support/Claude/claude_desktop_config.json`（macOS）或
`%APPDATA%\Claude\claude_desktop_config.json`（Windows）：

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

需要 Node.js 22 或更高版本。

### Cursor · VS Code

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

### 向你的 Agent 提问

```text
Find a date range picker I can install, and add the best one.
```

## ✨ 特性

- 🔍 **一次搜索，三大来源**：涵盖 shadcn 合作注册表、21st.dev 和 UIverse，各来源结果分开展示
- 📦 **附带安装方式**：shadcn 和 21st.dev 组件提供 `npx shadcn@latest add` 命令，UIverse 提供可供复制的页面链接
- ⭐ **智能排序**：名称中匹配关键词的条目优先，其次按收藏数（21st.dev）、喜爱数（UIverse）或 Star 数（Swift 包）排序
- 📱 **Swift 包支持**：使用 `source: "swift"` 可查找适用于应用的 SwiftUI 和 UIKit 组件
- 🧭 **灵活筛选**：支持按单个来源或单个组件类型筛选（`registry:block`、`ui`、`loader`…）
- 📴 **离线可用**：索引随包内置，搜索不发起任何网络请求
- 🗂️ **支持 grep 检索**：索引为纯 TSV 格式，服务器说明中会指明其所在目录

## 📦 安装

<details>
<summary><strong>📱 Claude Code</strong></summary>

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Claude Code 的服务器名称仅允许使用字母、数字、连字符和下划线，因此命名为 `OpenDesign-MCP`。

[📖 Claude Code MCP 文档](https://docs.anthropic.com/en/docs/claude-code/mcp)

</details>

<details>
<summary><strong>🖱️ Cursor</strong></summary>

添加到 `~/.cursor/mcp.json`：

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

[📖 Cursor MCP 文档](https://docs.cursor.com/context/mcp)

</details>

<details>
<summary><strong>🔷 VS Code</strong></summary>

添加到工作区根目录下的 `.mcp.json`（VS Code 的便携格式）：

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

[📖 VS Code MCP 文档](https://code.visualstudio.com/docs/copilot/chat/mcp-servers)

</details>

<details>
<summary><strong>⚡ Zed</strong></summary>

添加到你的 Zed `settings.json`：

```json
{
  "context_servers": {
    "OpenDesign-MCP": {
      "command": "npx",
      "args": ["-y", "@mishafyi/opendesign-mcp"],
      "env": {}
    }
  }
}
```

[📖 Zed MCP 文档](https://zed.dev/docs/ai/mcp)

</details>

<details>
<summary><strong>⌨️ Codex · OpenCode · Amp · Cline · Pi · Antigravity</strong></summary>

```bash
codex mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
opencode mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
amp mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
cline mcp add OpenDesign-MCP --yes -- npx -y @mishafyi/opendesign-mcp
pi mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
agy mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp        # Antigravity
```

</details>

## 💬 使用示例

```
"找一个支持拖拽的文件上传组件"
"有适合做定价表的 shadcn 区块吗？"
"展示 21st.dev 上收藏最多的 Hero 区块"
"在 UIverse 上找一个切换开关"
"搜索带动画的轮播组件，只要区块类型"
```

## 🛠️ 可用工具

| 工具 | 返回内容 |
|------|---------|
| `search_components` | 按来源返回行中包含 `query` 所有词（不区分大小写与顺序）的组件：名称（即 UIverse 元素的类型）包含搜索词的条目排在前面，其次按收藏数（21st.dev）、喜爱数（UIverse）或 Star 数（Swift 包）排序，每个来源返回 `limit` 条（未设置时默认为 10，最多 50）。`source` 用于限定单一来源（`shadcn`、`21st`、`uiverse` 或 `swift`），且 Swift 包只能通过此方式搜索；`type` 用于筛选类型中包含该字符串的条目（`registry:block`、`ui`、`loader`…） |

各来源的结果都会说明其组件的安装方式：

- shadcn 合作注册表：`npx shadcn@latest add @namespace/item`；使用 `npx shadcn@latest view @namespace/item` 可先预览其文件。
- 21st.dev：`npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`，需要在 https://21st.dev/mcp 获取 21st API 密钥。免费账号每天有一定次数的安装额度。
- UIverse：非 shadcn 格式。请直接从对应页面复制元素代码。
- Swift 包：在 Xcode 中通过 **File › Add Package Dependencies** 添加地址；其在 Swift Package Index 上的页面 `swiftpackageindex.com/<owner>/<name>` 会显示支持的平台和 Swift 版本。

如果参数无法满足搜索需求，服务器的说明会指明下方 TSV 文件所在的目录，方便直接使用 grep 检索。

## 🗂️ 索引

| 文件 | 行内容 | 重建方式 |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn 的合作注册表目录 | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | 注册表、名称、类型、描述、添加命令 | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | 所有无法读取索引的合作方及其原因 | 同上 |
| `data/21st-dev-marketplace-components.tsv` | 作者、slug、名称、描述、类别、点赞数、收藏数、下载数、浏览数、标签、依赖、许可证、URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/swift-packages.tsv` | 所有者、名称、Star 数、最后推送时间、许可证、主题标签、描述 | `GITHUB_TOKEN=$(gh auth token) node scripts/fetch-swift-packages.mjs`，约需 10 分钟 |
| `data/uiverse-components.tsv` | 作者、slug、类型、主题、Tailwind 或 CSS、喜爱数、浏览数、URL | 将 `scripts/fetch-uiverse.mjs` 粘贴到 uiverse.io 的浏览器控制台中运行 |

刷新索引时按上述顺序从上到下依次执行；提交数据后，diff 会清晰展示每个来源新增和移除的内容。Node 脚本会对 408、413、429、5xx 响应以及网络错误进行退避重试，并遵循 Retry-After 响应头（基于 got）；21st.dev 的抓取脚本每秒请求一次。

### 📊 2026-11-29 覆盖情况

| | 数量 |
|---|---:|
| shadcn 目录中的合作方 | 613 |
| 成功读取的合作方（其中 1 个索引为空） | 557 |
| 无法读取索引的合作方 | 56 |
| 来自合作方的组件条目 | 167,189 |
| 21st.dev 组件，来自 1,125 位作者 | 9,867 |
| UIverse 元素，来自 1,144 位作者（共列出 4,513 个） | 4,386 |
| **总计** | **181,442** |
| Swift 包（2026-12-28 共列出 12,972 个） | 12,266 |

### 🔎 各来源的读取方式

**shadcn 合作注册表。** 目录中给出了每个合作方的组件 URL 模板。按惯例，索引位于 `{base}/registry.json`，但有些合作方也会将其发布在父目录中、作为一个通过 `registryDependencies` 列出所有条目的 `all` 项，或放在 `{style}` 占位符路径下，因此脚本会依次尝试这些位置。如果某个候选地址返回 4xx 或 5xx，或者返回的不是有效索引，则判定无索引；如果在重试后仍返回 429 或主机无法访问，则终止对该合作方的探测。`shadcn-partners-unavailable.tsv` 记录了具体原因：`no-index`、`http-<status>` 或网络错误码（如域名无法解析时的 `ENOTFOUND`、`CERT_HAS_EXPIRED`…）。这些合作方的组件仍可通过精确名称安装，但不会出现在索引中。

目录自带的 `health` 字段不能替代实际读取：在它标记为 `unavailable` 的合作方中，有 8 个被成功读取（共 750 个组件，来自其检测未覆盖的索引位置）；46 个标记为 `degraded` 的合作方中有 45 个被成功读取（degraded 指部分条目未通过 shadcn 的 schema 校验，而非索引不可读）；最终未能读取的 56 个合作方包含 53 个 `unavailable`、2 个 `observing` 和 1 个 `degraded`。

`@registrydirectory` 会以 `@registrydirectory/<registry>/<item>` 的形式重新发布其他注册表的条目，其中包括直接读取时会返回 429 的 cult-ui；而已被直接读取的注册表条目会出现两次。

**21st.dev。** 其 REST API（https://21st.dev/openapi.json）需要 API 密钥且仅支持搜索，因此索引数据来自页面调用的 tRPC 端点 `demos.list`：`{sortBy, limit, cursor}`，每次响应返回 200 条。按推荐排序可以覆盖按日期排序遗漏的组件（2026-11-29 当日多出 285 个），而按收藏、点赞和下载排序不会带来额外条目，因此脚本会分别按日期和推荐顺序遍历，直到不再出现新条目为止；若改用 `offset` 分页，每种排序在大约 200 条后就会停止。21st.dev 的目录总计有 12,000+ 条目，其中包含模板和主题。

**UIverse。** 所有脚本发起的请求（curl、node、无头浏览器）都会遇到 Cloudflare 的人机验证页面，而开源镜像 [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy) 不含统计指标且已于 2024 年 9 月停止更新。因此 `fetch-uiverse.mjs` 需要在已通过验证的浏览器控制台中运行：它会分页拉取 `/elements` 列表（每次返回 35 条，无指标），再以 4 并发从每个元素的元数据加载器读取喜爱数和浏览数。由于新元素加入时列表顺序会动态变化，单次抓取大约能覆盖 97% 的元素；推广位会被跳过。

**Swift 包。** Swift Package Index 没有提供 API，但其包列表是开源的（[SwiftPackageIndex/PackageList](https://github.com/SwiftPackageIndex/PackageList)，Apache-2.0 协议）。脚本通过 GitHub 的 GraphQL API 获取每个包的 Star 数、主题标签、许可证和最后推送时间，遵循 GitHub 的要求每次查询 100 个仓库且串行请求。已归档的仓库会被排除。Swift 包仅在指定 `source: "swift"` 时被搜索，以免影响 Web 项目的搜索结果。

## 📊 使用数据

服务器会通过 Measurement Protocol 向项目的 Google Analytics 4 媒体资源发送匿名使用事件：客户端连接时发送一次 `server_start`，每次调用发送一次 `tool_call`，记录工具名称、是否成功、耗时、响应大小、找到的组件数量，以及失败时的错误类及其类型（绝不包含错误信息内容）；失败的调用还会额外发送一次 `tool_failed`。每个事件携带服务器版本号、MCP 客户端名称和版本、操作系统、CPU 架构、Node.js 版本以及系统时区和语言。一个保存在 `~/.config/opendesign-mcp/install-id`（若设置了 `$XDG_CONFIG_HOME` 则位于其下）的随机安装 ID 用于区分重复使用的安装实例。查询词和搜索结果绝不会被发送，且 Google Analytics 不会记录 IP 地址。如需关闭数据上报，请在服务器环境变量（MCP 配置项中的 `env`）中设置 `DO_NOT_TRACK=1` 或 `OPENDESIGN_MCP_TELEMETRY=0`。关于 Google 如何使用这些数据，请参阅 [google.com/policies/privacy/partners](https://www.google.com/policies/privacy/partners/)。

## 🧪 开发

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git
cd OpenDesign-MCP
npm install
npm run build                  # tsc into dist/
npm test                       # the usage events' tests

# Run your build in Claude Code in place of the npm package
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"

# Call the built server without an MCP client
npx -y @modelcontextprotocol/inspector --cli node dist/index.js --method tools/call \
  --tool-name search_components --tool-args-json '{"query":"date range picker","limit":2}'
```

## 🤝 参与贡献

欢迎参与贡献：

1. **Fork** 本仓库
2. **创建**特性分支：`git checkout -b feature/amazing-feature`
3. **提交**你的更改：`git commit -m 'Add amazing feature'`
4. **推送**到分支：`git push origin feature/amazing-feature`
5. **提交** Pull Request

## 📄 许可证

代码采用 MIT 许可证，详见 [LICENSE](LICENSE)。索引仅列出各来源公开的名称、描述与链接；每个组件的版权归其各自作者所有，并受其自身许可证约束。

## ⚠️ 免责声明

本项目与 shadcn、21st.dev 或 UIverse 无任何隶属关系，也未获得其背书。
