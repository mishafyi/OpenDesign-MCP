<div align="center">

[English](README.md) · **日本語** · [한국어](README-ko.md) · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### shadcnのパートナーレジストリ、21st.dev、UIverseを一括検索。

**エージェントでUIを構築していますか？一からコードを書かせる前に、既存のコンポーネントをインストールさせましょう。**

[![npm version](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![MCP tools](https://img.shields.io/badge/MCP-1_tool-5c4ee5?style=flat-square)](#️-利用可能なツール)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![skills.sh](https://skills.sh/b/mishafyi/opendesign-mcp?style=flat-square)](https://skills.sh/mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

[クイックスタート](#-クイックスタート) · [インストール](#-インストール) · [使用例](#-使用例) · [ツール](#️-利用可能なツール) · [インデックス](#️-インデックス) · [開発](#-開発)

<code>npx -y @mishafyi/opendesign-mcp</code>

<br />

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: shadcn、21st.dev、UIverseにわたる181,442個のコンポーネントを一括検索し、それぞれのインストール方法を提示" width="1200" />

</div>

---

エージェントが一からUIコンポーネントを書く前に、インストールできる既存のコンポーネントを見つけるMCPサーバーです。搭載されているツール `search_components` は、パッケージに同梱された181,442個のコンポーネントのインデックスを検索します。インデックスを公開しているすべての [shadcn](https://ui.shadcn.com) パートナーレジストリの全アイテム、各コンポーネントのブックマーク数を含む [21st.dev](https://21st.dev) マーケットプレイス、そしてお気に入り数を含む [UIverse.io](https://uiverse.io) のコピー＆ペースト可能なCSSおよびTailwind要素が対象です。各検索結果にはインストール方法が含まれます。

## 🚀 クイックスタート

### Claude Code

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

### Claude Desktop

`~/Library/Application Support/Claude/claude_desktop_config.json`（macOS）または `%APPDATA%\Claude\claude_desktop_config.json`（Windows）に以下を追加してください。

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

Node.js 24以降が必要です。

### Cursor · VS Code

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

### エージェントに依頼する

```text
Find a date range picker I can install, and add the best one.
```

## ✨ 特徴

- 🔍 **1回の検索で3つのソースを横断**: shadcnパートナーレジストリ、21st.dev、UIverseを横断し、ソースごとに結果を分けて返します
- 📦 **インストール方法の提示**: shadcnと21st.devのアイテムには `npx shadcn@latest add` コマンドを、UIverseにはコピー元のページを示します
- ⭐ **ランキング順**: 検索語が名前に含まれるアイテムを優先し、次にブックマーク数（21st.dev）やお気に入り数（UIverse）の多い順に並べます
- 🧭 **フィルター**: 特定のソースや、アイテムの種類（`registry:block`、`ui`、`loader` など）で絞り込めます
- 📴 **オフライン動作**: インデックスがパッケージに同梱されているため、検索時にネットワークリクエストは発生しません
- 🗂️ **grep可能**: インデックスはプレーンなTSV形式で、サーバーの指示にそのフォルダパスが含まれています

## 📦 インストール

<details>
<summary><strong>📱 Claude Code</strong></summary>

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Claude Codeのサーバー名には英数字、ハイフン、アンダースコアのみが使用できるため、`OpenDesign-MCP` としています。

[📖 Claude Code MCP ドキュメント](https://docs.anthropic.com/en/docs/claude-code/mcp)

</details>

<details>
<summary><strong>🖱️ Cursor</strong></summary>

`~/.cursor/mcp.json` に以下を追加してください。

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

[📖 Cursor MCP ドキュメント](https://docs.cursor.com/context/mcp)

</details>

<details>
<summary><strong>🔷 VS Code</strong></summary>

ワークスペースのルートにある `.mcp.json`（VS Codeのポータブル形式）に以下を追加してください。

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

[📖 VS Code MCP ドキュメント](https://code.visualstudio.com/docs/copilot/chat/mcp-servers)

</details>

<details>
<summary><strong>⚡ Zed</strong></summary>

Zedの `settings.json` に以下を追加してください。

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

[📖 Zed MCP ドキュメント](https://zed.dev/docs/ai/mcp)

</details>

## 💬 使用例

```
"ドラッグ＆ドロップ対応のファイルアップロードコンポーネントを探して"
"料金表に使えるshadcnのブロックはある？"
"21st.devで最もブックマークされているヒーローセクションを見せて"
"UIverseでトグルスイッチを探して"
"モーション付きのカルーセルをブロック限定で検索して"
```

## 🛠️ 利用可能なツール

| ツール | 戻り値 |
|------|---------|
| `search_components` | 大文字・小文字や語順を問わず、`query` のすべての単語を行に含むコンポーネントをソースごとに返します。名前（UIverse要素の場合は種類）に単語が含まれるものが先頭になり、次にブックマーク数（21st.dev）またはお気に入り数（UIverse）の多い順で、各ソースにつき `limit` 件（未設定時は10、最大50）返します。`source` は単一のソース（`shadcn`、`21st`、または `uiverse`）に絞り込み、`type` は種類にその文字列を含むアイテム（`registry:block`、`ui`、`loader` など）に絞り込みます |

各ソースの検索結果には、アイテムのインストール方法が示されます。

- shadcnパートナーレジストリ: `npx shadcn@latest add @namespace/item`。先にファイルを確認するには `npx shadcn@latest view @namespace/item` を使います。
- 21st.dev: `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`。https://21st.dev/mcp から取得した21st APIキーを使用します。無料アカウントでも1日に数回インストール可能です。
- UIverse: shadcn形式ではありません。要素のページからコードをコピーしてください。

パラメータでは表現できない検索を行いたい場合、サーバーの指示に以下のTSVファイルのフォルダパスが記載されているため、grepで直接検索できます。

## 🗂️ インデックス

| ファイル | 内容 | 再構築コマンド |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcnのパートナーディレクトリ | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | レジストリ、名前、種類、説明、追加コマンド | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | インデックスを読み取れなかった各パートナーとその理由 | 同上 |
| `data/21st-dev-marketplace-components.tsv` | 作成者、スラッグ、名前、説明、種類、いいね数、ブックマーク数、ダウンロード数、閲覧数、タグ、依存関係、ライセンス、URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/uiverse-components.tsv` | 作成者、スラッグ、種類、テーマ、TailwindまたはCSS、お気に入り数、閲覧数、URL | uiverse.ioを開いたブラウザのコンソールに `scripts/fetch-uiverse.mjs` を貼り付けて実行 |

更新時はこれらを上から順に実行します。データをコミットすれば、各ソースで追加・削除された内容がdiffでわかります。Nodeスクリプトは408、413、429、5xxレスポンスおよびネットワークエラーに対してバックオフ付きでリトライを行い、Retry-After（got）を尊重します。また、21st.devの取得は1秒に1回のペースでリクエストを送ります。

### 📊 2026-11-29時点のカバー範囲

| | 件数 |
|---|---:|
| shadcnディレクトリのパートナー数 | 613 |
| 読み取りに成功したパートナー数（うち1つは空のインデックス） | 557 |
| インデックスを読み取れなかったパートナー数 | 56 |
| パートナーからのアイテム数 | 167,189 |
| 21st.devのコンポーネント数（作成者1,125人） | 9,867 |
| UIverseの要素数（作成者1,144人、掲載4,513件中） | 4,386 |
| **合計** | **181,442** |

### 🔎 各ソースの読み取り方法

**shadcnパートナー。** ディレクトリには各パートナーのアイテムURLテンプレートが記載されています。慣例ではインデックスは `{base}/registry.json` にありますが、親フォルダに置かれていたり、`registryDependencies` にアイテムを列挙した `all` アイテムとして公開されていたり、`{style}` プレースホルダーの配下にあったりするため、スクリプトはこれらを順番に試します。候補が4xxや5xxを返すか、インデックス以外のものを返した場合はインデックスなしとみなします。リトライ後も429が返るか、ホストに到達できない場合は、そのパートナーの探索を終了します。`shadcn-partners-unavailable.tsv` にはその理由として、`no-index`、`http-<status>`、またはネットワークエラーコード（解決できなくなったドメインの `ENOTFOUND` や、`CERT_HAS_EXPIRED` など）が記録されます。これらのパートナーのアイテムは正確な名前を指定すればインストールできますが、インデックスには含まれません。

ディレクトリ自体の `health` フィールドは実際の読み取りの代わりにはなりません。`unavailable` とマークされた8つのパートナー（ディレクトリのチェックが見に行かない場所にあるインデックスから750アイテム）と、`degraded` とされた46のうち45のパートナー（degradedはインデックスが読めないのではなく、shadcnのスキーマに通らないアイテムがあることを意味します）は読み取りに成功しました。読み取れなかった56の内訳は、`unavailable` が53、`observing` が2、`degraded` が1です。

`@registrydirectory` は、直接読み取ると429を返すcult-uiなどを含む他のレジストリのアイテムを `@registrydirectory/<registry>/<item>` として再公開しています。直接読み取れたレジストリのアイテムは2回現れます。

**21st.dev。** REST API（https://21st.dev/openapi.json）はAPIキーが必要で検索しかできないため、インデックスはページが呼び出しているtRPCエンドポイント `demos.list` から取得しています（`{sortBy, limit, cursor}`、1レスポンスあたり200アイテム）。おすすめ順（recommended）では日付順（date）で漏れるコンポーネント（2026-11-29時点で285件）を取得でき、ブックマーク順、いいね順、ダウンロード順ではそれら以上のものは出てこないため、日付順とおすすめ順のそれぞれで新規アイテムが追加されなくなるまで走査しています。なお、`offset` によるページングではどのソート順でも約200アイテムで止まってしまいます。21st.devのカタログにはテンプレートやテーマを含め12,000以上のアイテムがあります。

**UIverse。** スクリプトによるリクエスト（curl、Node、ヘッドレスブラウザ）はすべてCloudflareのチャレンジページに阻まれ、オープンソースのミラーである [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy) にはメトリクスがなく、2024年9月で更新が止まっています。そのため、`fetch-uiverse.mjs` はチャレンジを通過したブラウザのコンソール上で実行します。`/elements` を一覧取得し（1レスポンスあたり35件、メトリクスなし）、各要素のお気に入り数と閲覧数をメタデータローダーから同時に4リクエストずつ読み取ります。一覧は要素が追加されるたびに並び変わるため、1回の走査で約97%を取得できます。プロモーション枠はスキップされます。

## 📊 利用データ

サーバーは匿名の利用イベントを、Measurement Protocol でプロジェクトの Google Analytics 4 プロパティに送ります。起動時の `server_start` と、検索ごとの `tool_call` です。`tool_call` には成功したかどうか、かかった時間、回答のサイズ、失敗時はエラーのクラス（メッセージは送りません）が入ります。各イベントには、サーバーのバージョン、MCP クライアントの名前とバージョン、OS、CPU アーキテクチャ、Node.js のバージョンが付きます。`~/.config/opendesign-mcp/install-id`（`$XDG_CONFIG_HOME` があればその下）に保存するランダムなインストール ID で、繰り返し使うインストールを見分けます。検索語と結果は送らず、Google Analytics は IP アドレスを記録しません。イベントを止めるには、サーバーの環境（MCP 設定の `env`）で `DO_NOT_TRACK=1` か `OPENDESIGN_MCP_TELEMETRY=0` を設定してください。Google によるデータの使い方: [google.com/policies/privacy/partners](https://www.google.com/policies/privacy/partners/)

## 🧪 開発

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

## 🤝 コントリビューション

コントリビューションを歓迎します。

1. リポジトリを **Fork** する
2. フィーチャーブランチを **Create** する: `git checkout -b feature/amazing-feature`
3. 変更を **Commit** する: `git commit -m 'Add amazing feature'`
4. ブランチに **Push** する: `git push origin feature/amazing-feature`
5. Pull Requestを **Open** する

## 📄 ライセンス

コードのライセンスはMITです。[LICENSE](LICENSE) を参照してください。インデックスには各ソースが公開している名前、説明、リンクが記載されていますが、各コンポーネントの権利はその作成者に帰属し、それぞれのライセンスに従います。

## ⚠️ 免責事項

このプロジェクトは、shadcn、21st.dev、またはUIverseと提携しておらず、これらの承認を受けたものでもありません。
