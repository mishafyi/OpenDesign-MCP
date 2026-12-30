<div align="center">

[English](README.md) · **日本語** · [한국어](README-ko.md) · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### AI エージェントに UI コンポーネントを書かせず、既製のものをインストールさせましょう。

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: shadcn、21st.dev、UIverse の 20 万個のコンポーネントを 1 回で検索。それぞれのインストール方法も表示" width="1200" />

<br />

</div>

エージェントが、[shadcn](https://ui.shadcn.com) 本体とそのパートナーレジストリ、[21st.dev](https://21st.dev)、[UIverse](https://uiverse.io) の 20 万個を超える Web コンポーネントと、iOS・Mac アプリ用の Swift パッケージ 12,000 個を検索します。文章のままで検索でき、良いものから順に並び、候補を横に並べて見せます。結果ごとにインストール方法が付きます。

**ブラウザで見る**: [opendesign.myclaudeapp.com](https://opendesign.myclaudeapp.com)。サイトやアプリに必要な 210 種類の部品について、おすすめの shadcn コンポーネントを実際に動く状態で確認できます。

## クイックスタート

Claude Code の場合（[その他のクライアント](#その他のクライアント)）:

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

あとはエージェントに頼むだけです。

```text
インストールできる日付範囲ピッカーを探して、上位 3 つを並べて見せて
年払いに切り替えられる料金カードで、すぐ使えるものはある？
同じデザインでランディングページを作りたい。ヒーロー、料金、お客様の声、FAQ、フッターが必要
紙吹雪の SwiftUI パッケージを探して
```

**相性の良い MCP**: Apple のドキュメントを読む [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP) と、エージェントが Figma でデザインできる [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP)。

## ツール

| ツール | 内容 |
|---|---|
| `search_components` | 単語でも文章でも、必要なものに合うコンポーネントを良い順に探します。`source` で `shadcn`、`21st`、`uiverse`、`swift` のいずれかに、`type` で種類（`registry:block`、`ui`、`loader`、Swift パッケージの GitHub トピック）に絞れます |
| `match_parts` | ページに必要な部品をすべて持つレジストリを探します。部品のデザインがそろいます |
| `show_components` | 候補を 1 ページに並べ、画像または動くデモを表示します。画像はエージェントにも見せます |

## 索引

| ソース | 件数 | 並び順 | インストール方法 |
|---|---:|---|---|
| shadcn とそのパートナーレジストリ（740 中 680） | 189,000 | レジストリの GitHub プロジェクトのスター数 | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | ブックマーク数 | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`（[21st の API キー](https://21st.dev/mcp)が必要。無料アカウントは 1 日数回まで） |
| UIverse | 4,386 | お気に入り数 | 要素のページからコードをコピー |
| [Swift Package Index](https://swiftpackageindex.com) | 12,000 | GitHub のスター数 | Xcode の **File › Add Package Dependencies** |

索引はパッケージに含まれるため、検索はオフラインで動きます。shadcn のレジストリと Swift パッケージは毎週月曜日に読み直します。21st.dev と UIverse は 2026 年 11 月 29 日に取得しました。新しいバージョンの最初の検索だけ、索引の準備に 5 秒ほどかかります。

## その他のクライアント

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

設定ファイルを使うクライアントには、次を追加します。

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

| クライアント | ファイル |
|---|---|
| Claude Desktop | macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`<br>Windows: `%APPDATA%\Claude\claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` |
| VS Code | ワークスペースの `.mcp.json` |
| Zed | `settings.json`（`mcpServers` の代わりに `context_servers`） |

`npx skills add mishafyi/OpenDesign-MCP` で、ツールの上手な使い方をまとめたスキルを追加できます。

## 利用データ

匿名のイベントをプロジェクトの Google Analytics に送信します。サーバーの起動時に 1 件、呼び出しごとに 1 件、失敗したときはもう 1 件です。イベントに含まれるのは、ツール名、成否、失敗の種類とクラス、所要時間、応答のサイズ、結果の件数、サーバー・クライアント・Node.js のバージョン、OS、CPU アーキテクチャ、タイムゾーン、言語、そして `~/.config/opendesign-mcp/install-id` に保存されるランダムなインストール ID です。呼び出しの引数、応答、エラーの文面は決して含まれず、Google Analytics は IP アドレスを記録しません。

無効にするには、サーバーの環境変数（MCP 設定の `env`）に `DO_NOT_TRACK=1` または `OPENDESIGN_MCP_TELEMETRY=0` を設定します。
[Google によるデータの利用方法](https://www.google.com/policies/privacy/partners/)

## 開発

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # 先に dist/ へビルド
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # npm パッケージの代わりにビルドを使う
```

各ソースの読み取りと更新、リリースの手順は [AGENTS.md](AGENTS.md) にあります。 Issue とプルリクエストを歓迎します。

## ライセンス

コードは [MIT](LICENSE) です。各コンポーネントは作者のもので、それぞれのライセンスに従います。shadcn、21st.dev、UIverse、Swift Package Index とは関係ありません。
