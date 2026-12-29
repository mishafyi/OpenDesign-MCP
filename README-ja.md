<div align="center">

[English](README.md) · **日本語** · [한국어](README-ko.md) · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### AI エージェントに UI コンポーネントを書かせる代わりに、既存のものをインストールさせましょう。

**shadcn、21st.dev、UIverse の 181,442 個のコンポーネントを一度の検索で。**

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

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: shadcn、21st.dev、UIverse の 181,442 個のコンポーネントを一度の検索で。すべてインストール方法付き" width="1200" />

</div>

---

エージェントに日付ピッカー、料金表、アニメーション付きボタンなどを頼むと、自分でコードを書く代わりに、他の人がすでに作成した 181,442 個のコンポーネントから検索してインストールします。インデックスは、インデックスを公開しているすべての [shadcn](https://ui.shadcn.com) パートナーレジストリ、[21st.dev](https://21st.dev) マーケットプレイス、[UIverse.io](https://uiverse.io) のコピー＆ペースト可能な CSS・Tailwind 要素を網羅しています。iOS や Mac アプリ向けには、[Swift Package Index](https://swiftpackageindex.com) の 12,266 個のパッケージを GitHub スター数付きで収録しています。インデックスはパッケージに同梱されているため、検索時にネットワークリクエストは発生せず、各結果にはインストール方法が記載されます。

## 🚀 クイックスタート

### Claude Code

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

### Claude Desktop

`~/Library/Application Support/Claude/claude_desktop_config.json`（macOS）または `%APPDATA%\Claude\claude_desktop_config.json`（Windows）に以下を追加します：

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

Node.js 22 以降が必要です。

### Cursor · VS Code

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

### エージェントに頼んでみる

```text
Find a date range picker I can install, and add the best one.
```

## ✨ 主な機能

- 🔍 **1 回の検索で 3 つのソース**：shadcn パートナーレジストリ、21st.dev、UIverse の結果をソース別に表示
- 📦 **インストール方法付き**：shadcn と 21st.dev のアイテムには `npx shadcn@latest add`、UIverse にはコピー元ページの URL を案内
- ⭐ **ランキング表示**：名前に検索語を含むものを優先し、次にブックマーク数（21st.dev）、お気に入り数（UIverse）、スター数（Swift パッケージ）の多い順に表示
- 📱 **Swift パッケージ**：`source: "swift"` でアプリ向けの SwiftUI・UIKit コンポーネントを検索
- 🧭 **フィルター**：単一のソース、またはアイテムの種類（`registry:block`、`ui`、`loader` など）で絞り込み可能
- 📴 **オフライン動作**：インデックスがパッケージに同梱されているため、検索時にネットワークリクエスト不要
- 🗂️ **grep 可能**：インデックスはプレーンな TSV 形式で、サーバーのインストラクションに格納フォルダが明記されています

## 📦 インストール

<details>
<summary><strong>📱 Claude Code</strong></summary>

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Claude Code のサーバー名には英数字、ハイフン、アンダースコアのみ使用できるため、`OpenDesign-MCP` としています。

[📖 Claude Code MCP ドキュメント](https://docs.anthropic.com/en/docs/claude-code/mcp)

</details>

<details>
<summary><strong>🖱️ Cursor</strong></summary>

`~/.cursor/mcp.json` に追加します：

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

ワークスペースのルートにある `.mcp.json`（VS Code のポータブル形式）に追加します：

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

Zed の `settings.json` に追加します：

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

## 💬 使用例

```
"ドラッグ＆ドロップ対応のファイルアップロードコンポーネントを探して"
"料金表用の shadcn ブロックはある？"
"21st.dev で最もブックマークされているヒーローセクションを見せて"
"UIverse でトグルスイッチを探して"
"モーションカルーセルをブロックのみで検索して"
```

## 🛠️ 利用可能なツール

| ツール | 戻り値 |
|------|---------|
| `search_components` | `query` のすべての単語を（大文字・小文字や語順を問わず）行に含むコンポーネントをソースごとに返します。名前に単語を含むもの（UIverse 要素の場合はタイプ）を優先し、次にブックマーク数（21st.dev）、お気に入り数（UIverse）、スター数（Swift パッケージ）の多い順に、各ソース最大 `limit` 件（未指定時は 10 件、最大 50 件）を返します。`source` で単一のソース（`shadcn`、`21st`、`uiverse`、`swift`）に絞り込め、Swift パッケージはこの指定時のみ検索されます。`type` を指定すると、種類にその文字列を含むアイテム（`registry:block`、`ui`、`loader` など）のみを残します。 |

各ソースの結果には、アイテムのインストール方法が記載されます：

- shadcn パートナーレジストリ：`npx shadcn@latest add @namespace/item`。先にファイルを確認したい場合は `npx shadcn@latest view @namespace/item` を使用します。
- 21st.dev：`npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`。https://21st.dev/mcp から取得した 21st API キーが必要です。無料アカウントでは 1 日あたり数回インストールできます。
- UIverse：shadcn 形式ではありません。該当ページから要素のコードをコピーします。
- Swift パッケージ：Xcode の **File › Add Package Dependencies** からアドレスを追加します。Swift Package Index のページ `swiftpackageindex.com/<owner>/<name>` で対応プラットフォームと Swift バージョンを確認できます。

パラメーターでは表現できない検索を行う場合、サーバーのインストラクションに以下の TSV ファイル群のフォルダが記載されているため、grep で直接検索できます。

## 🗂️ インデックス

| ファイル | 行の内容 | 再構築方法 |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn のパートナーディレクトリ | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | registry, name, type, description, add command | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | インデックスを読み取れなかった各パートナーとその理由 | 同上 |
| `data/21st-dev-marketplace-components.tsv` | author, slug, name, description, kind, likes, bookmarks, downloads, views, tags, dependencies, license, URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/swift-packages.tsv` | owner, name, stars, last push, license, topics, description | `GITHUB_TOKEN=$(gh auth token) node scripts/fetch-swift-packages.mjs`（約 10 分） |
| `data/uiverse-components.tsv` | author, slug, type, theme, Tailwind or CSS, favorites, views, URL | `scripts/fetch-uiverse.mjs` を uiverse.io 上のブラウザコンソールに貼り付けて実行 |

更新時はこれらを上から順に実行します。データをコミットすると、各ソースで追加・削除された内容が diff に表れます。Node スクリプトは 408、413、429、5xx レスポンスおよびネットワークエラーに対して Retry-After を尊重しながらバックオフ付きでリトライを行い（got を使用）、21st.dev の収集は 1 秒に 1 回のペースでリクエストします。

### 📊 2026-11-29 時点のカバレッジ

| | 件数 |
|---|---:|
| shadcn ディレクトリ内のパートナー数 | 613 |
| 読み取れたパートナー数（うち 1 件は空のインデックス） | 557 |
| インデックスを読み取れなかったパートナー数 | 56 |
| パートナーからのアイテム数 | 167,189 |
| 21st.dev コンポーネント数（1,125 人の作者） | 9,867 |
| UIverse 要素数（1,144 人の作者、掲載数 4,513 件中） | 4,386 |
| **合計** | **181,442** |
| Swift パッケージ数（2026-12-28 時点の掲載数 12,972 件中） | 12,266 |

### 🔎 各ソースの読み取り方法

**shadcn パートナー。** ディレクトリには各パートナーのアイテム URL テンプレートが記載されています。慣例ではインデックスは `{base}/registry.json` ですが、親フォルダに公開しているパートナーや、`registryDependencies` でアイテム一覧を持つ `all` アイテムとして公開しているパートナー、`{style}` プレースホルダーの配下に置いているパートナーもあるため、スクリプトはこれらを順に試します。4xx や 5xx を返す候補、またはインデックスではない内容を返す候補はインデックスなしとみなし、リトライ後も 429 が返る場合やホストに到達できない場合はそのパートナーの探索を終了します。`shadcn-partners-unavailable.tsv` にはその理由として `no-index`、`http-<status>`、またはネットワークエラーコード（ドメインの名前解決ができない場合の `ENOTFOUND`、`CERT_HAS_EXPIRED` など）が記録されます。これらのパートナーのアイテムは正確な名前を指定すればインストールできますが、インデックスには含まれません。

ディレクトリ自身の `health` フィールドは実際の読み取りの代わりにはなりません。`unavailable` とマークされた 8 つのパートナーは読み取りに成功しており（チェック対象外の場所にあるインデックスから 750 アイテムを取得）、`degraded` とされた 46 件中 45 件も読み取れています（degraded はインデックスが読めないことではなく、shadcn のスキーマを満たさないアイテムがあることを意味します）。読み取れなかった 56 件の内訳は、`unavailable` が 53 件、`observing` が 2 件、`degraded` が 1 件です。

`@registrydirectory` は他のレジストリのアイテムを `@registrydirectory/<registry>/<item>` として再公開しており、その中には直接読み取ると 429 を返す cult-ui なども含まれます。直接読み取られたレジストリのアイテムは重複して現れます。

**21st.dev。** REST API（https://21st.dev/openapi.json）は API キーが必要で検索しかできないため、インデックスは同サイトのページが呼び出している tRPC エンドポイント `demos.list` から取得しています（`{sortBy, limit, cursor}` 形式で 1 レスポンスあたり 200 アイテム）。おすすめ順では日付順で漏れるコンポーネント（2026-11-29 時点で 285 件）まで到達でき、ブックマーク順・いいね順・ダウンロード順ではそれ以上の新規取得がなかったため、日付順とおすすめ順をそれぞれ新規追加が止まるまで巡回しています（代わりに `offset` でページングすると、各ソート順あたり約 200 件で止まります）。21st.dev のカタログ全体ではテンプレートやテーマを含めて 12,000 件以上とカウントされています。

**UIverse。** スクリプトによるリクエスト（curl、node、ヘッドレスブラウザ）はすべて Cloudflare のチャレンジページに遮られ、オープンソースミラーである [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy) にはメトリクスがなく 2024 年 9 月で更新が止まっています。そのため、`fetch-uiverse.mjs` はチャレンジを通過したブラウザのコンソール上で実行します。`/elements` を一覧取得し（1 レスポンスあたり 35 件、メトリクスなし）、各要素のお気に入り数と閲覧数をメタデータローダーから 4 並列リクエストで読み取ります。要素の追加に伴い一覧の並び順が変わるため、1 回の巡回で全体の約 97% を取得でき、プロモーション枠はスキップされます。

**Swift パッケージ。** Swift Package Index には API がありませんが、パッケージ一覧は公開されています（[SwiftPackageIndex/PackageList](https://github.com/SwiftPackageIndex/PackageList)、Apache-2.0）。GitHub の GraphQL API を用いて各リポジトリのスター数、トピック、ライセンス、最終プッシュ日時を取得しており、GitHub のガイドラインに従い 1 クエリあたり 100 リポジトリずつ、1 クエリずつ順次実行しています。アーカイブ済みリポジトリは除外されます。Web プロジェクトの検索結果に影響を与えないよう、`source: "swift"` を指定した場合にのみ検索対象となります。

## 📊 利用データ

本サーバーは、Measurement Protocol を通じてプロジェクトの Google Analytics 4 プロパティに匿名の利用イベントを送信します。クライアント接続時に `server_start` を 1 回、呼び出しごとに `tool_call` を送信し、ツール名、成否、所要時間、レスポンスサイズ、見つかったコンポーネント数、失敗時のエラーのクラスと種別（エラーメッセージ自体は送信しません）を記録します。失敗した呼び出しは `tool_failed` としても送信されます。各イベントには、サーバーのバージョン、MCP クライアントの名前とバージョン、OS、CPU アーキテクチャ、Node.js バージョン、システムのタイムゾーンと言語が含まれます。再訪インストールを区別するため、`~/.config/opendesign-mcp/install-id`（`$XDG_CONFIG_HOME` が設定されている場合はその配下）にランダムなインストール ID を保存します。検索クエリや検索結果は一切送信されず、Google Analytics は IP アドレスを記録しません。イベント送信を無効にするには、サーバーの環境変数（MCP 設定エントリの `env`）に `DO_NOT_TRACK=1` または `OPENDESIGN_MCP_TELEMETRY=0` を設定してください。Google によるデータの取り扱いについては [google.com/policies/privacy/partners](https://www.google.com/policies/privacy/partners/) をご覧ください。

## 🧪 開発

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

## 🤝 コントリビューション

コントリビューションを歓迎します：

1. リポジトリを **フォーク** する
2. 機能ブランチを **作成** する：`git checkout -b feature/amazing-feature`
3. 変更を **コミット** する：`git commit -m 'Add amazing feature'`
4. ブランチを **プッシュ** する：`git push origin feature/amazing-feature`
5. Pull Request を **作成** する

## 📄 ライセンス

コードは MIT ライセンスです。詳細は [LICENSE](LICENSE) をご覧ください。インデックスには各ソースが公開している名前、説明、リンクが収録されており、各コンポーネントの権利はそれぞれの作者およびライセンスに帰属します。

## ⚠️ 免責事項

本プロジェクトは shadcn、21st.dev、UIverse とは提携しておらず、これらの承認を受けたものではありません。
