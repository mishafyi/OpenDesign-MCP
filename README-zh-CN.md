<div align="center">

[English](README.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **简体中文**

# OpenDesign MCP

### 编程智能体从 20 万个设计组件中挑选，而不是自己从头编写。

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://raw.githubusercontent.com/mishafyi/OpenDesign-MCP/main/assets/banner.png" alt="想要可切换按年付费的价格卡片时，智能体并排展示三个现成的组件" width="1200" />

</div>

用一句话说出你需要什么。最合适的排在最前，可以并排比较，每个都附有安装方法：既有适用于网站的组件，也有适用于 iPhone 和 Mac 应用的软件包。也可以[在浏览器中浏览](https://opendesign.myclaudeapp.com)。

## 快速开始

```bash
npx add-mcp @mishafyi/opendesign-mcp -g
```

支持 Claude Code、Codex、Cursor 等 [28 种编程智能体](https://github.com/neon-solutions/add-mcp#supported-agents)，并询问要为哪些进行设置。然后向智能体提出要求：

```text
有没有现成的、可以切换按年付费的价格卡片？
把最好的三个日期范围选择器并排给我看
我要做一个风格统一的落地页：首屏、价格、用户评价、常见问题和页脚
找一个实现彩纸效果的 SwiftUI 包
```

## 智能体能做什么

- **查找**：说出用途，找到合适的组件（`search_components`）
- **比较**：把候选组件放在同一页上，附图片或实时演示（`show_components`）
- **搭配**：为整个页面找齐风格一致的部件（`match_parts`）

索引随软件包提供，因此可离线搜索。

<details>
<summary><b>组件的来源，以及各自的安装方法</b></summary>

| 来源 | 数量 | 排序依据 | 安装方法 |
|---|---:|---|---|
| shadcn 及其合作注册表（740 个中的 680 个） | 189,000 | 注册表 GitHub 项目的星标数 | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | 收藏数 | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`，需要 [21st API 密钥](https://21st.dev/mcp)；免费账号每天可安装几次 |
| UIverse | 4,386 | 喜欢数 | 从元素页面复制代码 |
| [Swift Package Index](https://swiftpackageindex.com) | 12,000 | GitHub 星标数 | Xcode 的 **File › Add Package Dependencies** |

shadcn 注册表和 Swift 包每周一重新读取；21st.dev 和 UIverse 读取于 2026 年 11 月 29 日。新版本的第一次搜索需要约 5 秒来准备索引。与以上各方均无关联。

</details>

<details>
<summary><b>手动设置</b></summary>

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

在 Claude Code 中运行 `claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp`。使用配置文件的客户端请添加：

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

运行 `npx skills add mishafyi/OpenDesign-MCP` 可添加一个技能，教智能体用好这些工具。

</details>

<details>
<summary><b>开发</b></summary>

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # 会先构建到 dist/
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # 用你的构建代替 npm 包
```

各来源的读取与刷新方式以及发布流程见 [AGENTS.md](AGENTS.md)。 欢迎提交 Issue 和 Pull Request。

</details>

## 使用数据

匿名事件会发送到本项目的 Google Analytics：运行了哪个工具、结果如何，以及运行所在的版本和系统。绝不包含你的提问或返回的内容。在服务器的环境变量中设置 `DO_NOT_TRACK=1` 即可关闭。[事件包含的全部内容](USAGE-DATA.md#使用数据)

## 许可

[MIT](LICENSE)。每个组件归其作者所有，并遵循各自的许可。

**搭配使用**： [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP)（读取 Apple 文档）与 [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP)（让智能体在 Figma 中设计）。
