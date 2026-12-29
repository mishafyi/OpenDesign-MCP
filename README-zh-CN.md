<div align="center">

[English](README.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **简体中文**

# OpenDesign MCP

### 让 AI 智能体安装现成的 UI 组件，而不是自己从头编写。

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP：一次搜索 shadcn、21st.dev 和 UIverse 的 181,442 个组件，并附安装方法" width="1200" />

<br />

</div>

智能体可以搜索来自 [shadcn](https://ui.shadcn.com) 合作注册表、[21st.dev](https://21st.dev) 和 [UIverse](https://uiverse.io) 的 181,442 个网页组件，以及 12,266 个适用于 iOS 和 Mac 应用的 Swift 包。每个结果都附有安装方法。索引随软件包提供，因此可离线搜索。

## 快速开始

在 Claude Code 中（[其他客户端](#其他客户端)）：

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

然后向智能体提出要求：

```text
找一个可以安装的日期范围选择器，并添加最好的那个
有没有适合价格表的 shadcn 区块？
列出 21st.dev 上收藏最多的首屏区块
找一个实现彩纸效果的 SwiftUI 包
```

**搭配使用**： [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP)（读取 Apple 文档）与 [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP)（让智能体在 Figma 中设计）。

## 工具

`search_components` 查找包含 `query` 中所有词的组件：名称中含有这些词的排在前面，其次按受欢迎程度排序。

| 参数 | 作用 |
|---|---|
| `query` | 组件的类型或用途、库或作者 |
| `source` | `shadcn`、`21st`、`uiverse` 或 `swift`。省略时搜索三个网页来源 |
| `type` | 只保留一类：`registry:block`、`ui`、`loader`，或 Swift 包的 GitHub 主题 |
| `limit` | 每个来源的结果数：默认 10，最多 50 |

对于这些参数无法表达的搜索，服务器会告诉智能体索引所在的位置：可直接 grep 的 TSV 文件。

## 索引

| 来源 | 数量 | 排序依据 | 安装方法 |
|---|---:|---|---|
| shadcn 合作注册表（613 个中的 557 个） | 167,189 | – | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | 收藏数 | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`，需要 [21st API 密钥](https://21st.dev/mcp)；免费账号每天可安装几次 |
| UIverse | 4,386 | 喜欢数 | 从元素页面复制代码 |
| [Swift Package Index](https://swiftpackageindex.com) | 12,266 | GitHub 星标数 | Xcode 的 **File › Add Package Dependencies** |

网页来源读取于 2026 年 11 月 29 日，Swift 包读取于 12 月 28 日。

## 其他客户端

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

使用配置文件的客户端请添加：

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

| 客户端 | 文件 |
|---|---|
| Claude Desktop | macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`<br>Windows: `%APPDATA%\Claude\claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` |
| VS Code | 工作区中的 `.mcp.json` |
| Zed | `settings.json`，用 `context_servers` 代替 `mcpServers` |

运行 `npx skills add mishafyi/OpenDesign-MCP` 可添加一个技能，教智能体用好这些工具。

## 使用数据

匿名事件会发送到本项目的 Google Analytics：服务器启动时一条，每次调用一条，失败时再加一条。事件包含工具名称、是否成功、失败的类型和类名、耗时、响应大小和结果数量；服务器、客户端和 Node.js 的版本；操作系统、CPU 架构、时区和语言；以及保存在 `~/.config/opendesign-mcp/install-id` 中的随机安装 ID。事件绝不包含调用参数、响应内容或错误文本，Google Analytics 也不记录 IP 地址。

如需关闭，请在服务器的环境变量（MCP 配置中的 `env`）里设置 `DO_NOT_TRACK=1` 或 `OPENDESIGN_MCP_TELEMETRY=0`。
[Google 如何使用这些数据](https://www.google.com/policies/privacy/partners/)

## 开发

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # 会先构建到 dist/
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # 用你的构建代替 npm 包
```

各来源的读取与刷新方式以及发布流程见 [AGENTS.md](AGENTS.md)。 欢迎提交 Issue 和 Pull Request。

## 许可

代码采用 [MIT](LICENSE) 许可。每个组件归其作者所有，并遵循各自的许可。与 shadcn、21st.dev、UIverse 或 Swift Package Index 无关联。
