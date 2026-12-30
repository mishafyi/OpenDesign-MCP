<div align="center">

[English](README.md) · **日本語** · [한국어](README-ko.md) · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### コーディングエージェントが、自分で書く代わりに 20 万個のデザインコンポーネントから選びます。

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://raw.githubusercontent.com/mishafyi/OpenDesign-MCP/main/assets/banner.png" alt="年払いに切り替えられる料金カードを頼むと、実在する 3 つのコンポーネントを並べて表示" width="1200" />

</div>

必要なものを文章で伝えるだけです。良いものから順に並び、横に並べて見比べられ、それぞれにインストール方法が付きます。Web サイト用のコンポーネントと、iPhone・Mac アプリ用のパッケージがあります。[ブラウザでも見られます](https://opendesign.myclaudeapp.com)。

## クイックスタート

```bash
npx add-mcp @mishafyi/opendesign-mcp -g
```

Claude Code、Codex、Cursor など [28 種類のコーディングエージェント](https://github.com/neon-solutions/add-mcp#supported-agents)に対応し、どれに設定するかを尋ねます。あとはエージェントに頼むだけです。

```text
年払いに切り替えられる料金カードで、すぐ使えるものはある？
日付範囲ピッカーの上位 3 つを並べて見せて
同じデザインでランディングページを作りたい。ヒーロー、料金、お客様の声、FAQ、フッターが必要
紙吹雪の SwiftUI パッケージを探して
```

## エージェントにできること

- **探す**: 何をするものかを伝えて、合うコンポーネントを見つける（`search_components`）
- **比べる**: 候補を 1 ページに並べ、画像または動くデモで表示する（`show_components`）
- **そろえる**: ページ全体の部品を、同じスタイルで集める（`match_parts`）

索引はパッケージに含まれるため、検索はオフラインで動きます。

<details>
<summary><b>コンポーネントの出典と、それぞれのインストール方法</b></summary>

| ソース | 件数 | 並び順 | インストール方法 |
|---|---:|---|---|
| shadcn とそのパートナーレジストリ（740 中 680） | 189,000 | レジストリの GitHub プロジェクトのスター数 | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | ブックマーク数 | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`（[21st の API キー](https://21st.dev/mcp)が必要。無料アカウントは 1 日数回まで） |
| UIverse | 4,386 | お気に入り数 | 要素のページからコードをコピー |
| [Swift Package Index](https://swiftpackageindex.com) | 12,000 | GitHub のスター数 | Xcode の **File › Add Package Dependencies** |

shadcn のレジストリと Swift パッケージは毎週月曜日に読み直します。21st.dev と UIverse は 2026 年 11 月 29 日に取得しました。新しいバージョンの最初の検索だけ、索引の準備に 5 秒ほどかかります。いずれとも関係はありません。

</details>

<details>
<summary><b>手動での設定</b></summary>

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

Claude Code では `claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp` を実行します。設定ファイルを使うクライアントには、次を追加します。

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

`npx skills add mishafyi/OpenDesign-MCP` で、ツールの上手な使い方をまとめたスキルを追加できます。

</details>

<details>
<summary><b>開発</b></summary>

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # 先に dist/ へビルド
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # npm パッケージの代わりにビルドを使う
```

各ソースの読み取りと更新、リリースの手順は [AGENTS.md](AGENTS.md) にあります。 Issue とプルリクエストを歓迎します。

</details>

## 利用データ

匿名のイベントをプロジェクトの Google Analytics に送信します。内容は、動いたツール、その結果、動作環境のバージョンとシステムです。依頼の内容や応答は決して含まれません。サーバーの環境変数に `DO_NOT_TRACK=1` を設定すると無効になります。[イベントに含まれるすべての項目](USAGE-DATA.md#利用データ)

## ライセンス

[MIT](LICENSE)。各コンポーネントは作者のもので、それぞれのライセンスに従います。

**相性の良い MCP**: Apple のドキュメントを読む [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP) と、エージェントが Figma でデザインできる [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP)。
