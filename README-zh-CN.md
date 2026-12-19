<div align="center">

[English](README.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **简体中文**

# OpenDesign MCP

### 一次搜索，遍历 shadcn 合作伙伴注册表、21st.dev 和 UIverse。

**在用 AI 智能体构建 UI？在它从头手写之前，让它先安装别人已经造好的组件。**

[![npm version](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![MCP tools](https://img.shields.io/badge/MCP-1_tool-5c4ee5?style=flat-square)](#️-可用工具)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![skills.sh](https://skills.sh/b/mishafyi/opendesign-mcp?style=flat-square)](https://skills.sh/mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

[快速开始](#-快速开始) · [安装](#-安装) · [用法](#-使用示例) · [工具](#️-可用工具) · [索引](#️-索引) · [开发](#-开发)

<code>npx -y @mishafyi/opendesign-mcp</code>

<br />

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP：一次搜索覆盖 shadcn、21st.dev 和 UIverse 的 181,442 个组件，每项均附带安装方式" width="1200" />

</div>

---

这是一个 MCP 服务器，能在你的智能体自己编写 UI 组件之前，先找到可以直接安装的现成组件。它提供的工具 `search_components` 会搜索随包附带的 181,442 个组件索引：涵盖每一个公开了索引的 [shadcn](https://ui.shadcn.com) 合作伙伴注册表中的所有条目、[21st.dev](https://21st.dev) 市场上的组件及其书签数，以及 [UIverse.io](https://uiverse.io) 上可直接复制粘贴的 CSS 和 Tailwind 元素及其收藏数。每一条结果都会说明如何安装。

## 🚀 快速开始

### Claude Code

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

### Claude Desktop

将以下内容添加到 `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) 或 `%APPDATA%\Claude\claude_desktop_config.json` (Windows)：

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

需要 Node.js 24 或更高版本。

### Cursor · VS Code

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

### 向你的智能体提问

```text
Find a date range picker I can install, and add the best one.
```

## ✨ 功能特性

- 🔍 **一次搜索，三个来源**：同时覆盖 shadcn 合作伙伴注册表、21st.dev 和 UIverse，各来源的结果分组呈现
- 📦 **安装指引**：shadcn 和 21st.dev 条目提供 `npx shadcn@latest add` 命令，UIverse 提供用于复制代码的页面地址
- ⭐ **结果排序**：名称中包含搜索词的条目排在前面，随后按书签数（21st.dev）或收藏数（UIverse）从高到低排列
- 🧭 **过滤筛选**：按单一来源，或按单一组件类型（`registry:block`、`ui`、`loader` 等）进行过滤
- 📴 **离线可用**：索引随包分发，搜索过程不发起任何网络请求
- 🗂️ **支持 grep**：索引采用纯文本 TSV 格式，且服务器说明中提供了其所在目录路径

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

添加到工作区根目录下的 `.mcp.json`（VS Code 的可移植配置格式）：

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

## 💬 使用示例

```
"查找一个支持拖拽的文件上传组件"
"有没有用于价格表的 shadcn 区块？"
"显示 21st.dev 上书签数最多的首屏（Hero）区块"
"在 UIverse 上找一个切换开关"
"搜索动画轮播图，仅限区块"
```

## 🛠️ 可用工具

| 工具 | 返回内容 |
|------|---------|
| `search_components` | 按来源分组，返回所在行包含 `query` 中所有词（不区分大小写与词序）的组件：名称（UIverse 为元素的类型）中含有搜索词的排在最前，随后按书签数（21st.dev）或收藏数（UIverse）降序排列，每个来源返回 `limit` 条（未设置时默认为 10，最多 50）。`source` 用于仅保留单一来源（`shadcn`、`21st` 或 `uiverse`）；`type` 用于仅保留类型包含该值的条目（`registry:block`、`ui`、`loader` 等） |

每个来源的结果都会说明其条目的安装方式：

- shadcn 合作伙伴注册表：运行 `npx shadcn@latest add @namespace/item`；运行 `npx shadcn@latest view @namespace/item` 可先查看其包含的文件。
- 21st.dev：运行 `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`，需使用从 https://21st.dev/mcp 获取的 21st API 密钥。免费账户每天有一定次数的安装额度。
- UIverse：非 shadcn 格式。直接从对应元素的页面复制代码。

对于无法通过上述参数表达的搜索需求，服务器说明中会给出下方 TSV 文件所在的文件夹路径，以便直接使用 grep 检索。

## 🗂️ 索引

| 文件 | 包含字段 | 重新构建命令 |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn 的合作伙伴目录 | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | 注册表、名称、类型、描述、添加命令 | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | 每个无法读取索引的合作伙伴及其原因 | 同上 |
| `data/21st-dev-marketplace-components.tsv` | 作者、短名称 (slug)、名称、描述、类别、点赞数、书签数、下载量、浏览量、标签、依赖项、许可证、URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/uiverse-components.tsv` | 作者、短名称 (slug)、类型、主题、Tailwind 或 CSS、收藏数、浏览量、URL | 将 `scripts/fetch-uiverse.mjs` 粘贴到已打开 uiverse.io 的浏览器控制台中运行 |

刷新索引时按从上到下的顺序依次运行即可；提交数据后，通过 diff 就能看出每个来源新增和移除了哪些内容。Node 脚本在遇到 408、413、429、5xx 响应以及网络错误时会进行退避重试，并遵循 Retry-After 响应头（通过 got 实现），而 21st.dev 的抓取脚本每秒请求一次。

### 📊 截至 2026-11-29 的收录统计

| | 数量 |
|---|---:|
| shadcn 目录中的合作伙伴总数 | 613 |
| 已成功读取的合作伙伴（其中一个索引为空） | 557 |
| 索引无法读取的合作伙伴 | 56 |
| 来自合作伙伴的组件条目数 | 167,189 |
| 21st.dev 组件数（来自 1,125 位作者） | 9,867 |
| UIverse 元素数（来自 1,144 位作者，共列出 4,513 项） | 4,386 |
| **总计** | **181,442** |

### 🔎 各来源的读取方式

**shadcn 合作伙伴。** 目录提供了每个合作伙伴的条目 URL 模板。按惯例，索引位于 `{base}/registry.json`，但有些合作伙伴也会将其发布在父级目录下、作为 `registryDependencies` 列出了所有条目的 `all` 条目发布，或是放在 `{style}` 占位符路径后，因此脚本会依次尝试这些位置。如果某个候选地址返回 4xx 或 5xx，或者返回的内容不是索引，则视为该处无索引；如果重试后仍返回 429，或者主机无法访问，则会终止对该合作伙伴的探测。`shadcn-partners-unavailable.tsv` 记录了失败原因：`no-index`、`http-<status>` 或网络错误代码（例如域名无法解析为 `ENOTFOUND`、证书过期为 `CERT_HAS_EXPIRED` 等）。这些合作伙伴的组件虽然仍可通过确切名称直接安装，但未收录进本索引中。

目录自身的 `health` 字段不能代替实际读取：其中 8 个标记为 `unavailable` 的合作伙伴实际上被成功读取（共 750 个条目，来自其健康检查未探测的索引位置），46 个标记为 `degraded` 的合作伙伴中有 45 个被成功读取（degraded 表示存在未通过 shadcn 模式校验的条目，而非索引本身不可读），而未能读取的 56 个合作伙伴分别对应其目录中的 53 个 `unavailable`、2 个 `observing` 和 1 个 `degraded`。

`@registrydirectory` 会将其他注册表的条目以 `@registrydirectory/<registry>/<item>` 的形式重新发布（其中包括直接读取时会返回 429 的 cult-ui）；那些同时也能被直接读取的注册表条目会在索引中出现两次。

**21st.dev。** 其 REST API (https://21st.dev/openapi.json) 需要 API 密钥且仅支持搜索，因此索引数据来自其网页所调用的 tRPC 端点 `demos.list`：参数为 `{sortBy, limit, cursor}`，每次响应返回 200 个条目。按推荐排序（recommended）能获取到按日期排序（date）遗漏的组件（在 2026-11-29 有 285 个），而按书签、点赞和下载量排序则不会产生超出这两者范围的新组件，因此脚本会分别遍历日期排序和推荐排序，直至不再增加新条目为止；若改用 `offset` 分页，每种排序方式在获取约 200 个条目后就会停止。21st.dev 目录中统计的 12,000+ 个条目还包含了模板与主题。

**UIverse。** 所有脚本化请求（无论是 curl、node 还是无头浏览器）都会触发 Cloudflare 的验证页面，而其开源镜像仓库 [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy) 不包含统计指标，且已于 2024 年 9 月停止更新。因此，`fetch-uiverse.mjs` 需要在已通过验证的浏览器控制台中运行：它会遍历 `/elements` 列表（每次响应 35 个条目，不含指标数据），并通过元素的元数据加载器读取每个元素的收藏数和浏览量，每次并发 4 个请求。由于列表在有新元素添加时会重新排序，一次全量遍历大约能抓取到 97% 的元素；其中的推广位会被跳过。

## 📊 使用数据

服务器通过 Measurement Protocol 向项目的 Google Analytics 4 媒体资源发送匿名使用事件：启动时发送 `server_start`，每次搜索发送 `tool_call`，包含是否成功、耗时、回答大小，以及失败时错误的类别（从不包含错误消息）。每个事件都附带服务器版本、MCP 客户端的名称和版本、操作系统、CPU 架构和 Node.js 版本。保存在 `~/.config/opendesign-mcp/install-id`（设置了 `$XDG_CONFIG_HOME` 时位于其下）的随机安装 ID 用于区分再次使用的安装。查询和结果从不发送，Google Analytics 也不记录 IP 地址。要关闭这些事件，请在服务器环境（MCP 配置的 `env`）中设置 `DO_NOT_TRACK=1` 或 `OPENDESIGN_MCP_TELEMETRY=0`。Google 如何使用这些数据：[google.com/policies/privacy/partners](https://www.google.com/policies/privacy/partners/)

## 🧪 开发

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git
cd OpenDesign-MCP
npm install
npm run build                  # tsc into dist/

# Run your build in Claude Code in place of the npm package
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"

# Call the built server without an MCP client
npx -y @modelcontextprotocol/inspector --cli node dist/index.js --method tools/call \
  --tool-name search_components --tool-args-json '{"query":"date range picker","limit":2}'
```

## 🤝 参与贡献

欢迎贡献代码：

1. **Fork** 本仓库
2. **创建**特性分支：`git checkout -b feature/amazing-feature`
3. **提交**你的更改：`git commit -m 'Add amazing feature'`
4. **推送**到该分支：`git push origin feature/amazing-feature`
5. **发起** Pull Request

## 📄 许可证

代码采用 MIT 许可证：详见 [LICENSE](LICENSE)。索引中列出的是各来源公开的名称、描述与链接；每个组件均归其各自作者所有，并遵循其自身的许可证。

## ⚠️ 免责声明

本项目与 shadcn、21st.dev 或 UIverse 无任何关联，亦未获得其背书。
