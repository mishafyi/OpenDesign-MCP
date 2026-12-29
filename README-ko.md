<div align="center">

[English](README.md) · [日本語](README-ja.md) · **한국어** · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### AI 에이전트가 UI 컴포넌트를 직접 작성하는 대신, 이미 만들어진 컴포넌트를 설치하도록 하세요.

**shadcn, 21st.dev, UIverse의 181,442개 컴포넌트를 한 번의 검색으로.**

[![npm version](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![MCP tools](https://img.shields.io/badge/MCP-1_tool-5c4ee5?style=flat-square)](#️-사용-가능한-도구)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![skills.sh](https://skills.sh/b/mishafyi/opendesign-mcp?style=flat-square)](https://skills.sh/mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

[빠른 시작](#-빠른-시작) · [설치](#-설치) · [사용 예시](#-사용-예시) · [사용 가능한 도구](#️-사용-가능한-도구) · [인덱스](#️-인덱스) · [개발](#-개발)

<code>npx -y @mishafyi/opendesign-mcp</code>

<br />

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: shadcn, 21st.dev, UIverse의 181,442개 컴포넌트를 한 번의 검색으로 찾고 각각의 설치 방법까지 확인하세요" width="1200" />

</div>

---

에이전트에게 날짜 선택기, 가격표 또는 애니메이션 버튼을 요청하면, 직접 코드를 작성하는 대신 다른 사람들이 이미 만들어 둔 181,442개의 컴포넌트를 검색해 설치합니다. 인덱스에는 인덱스를 공개하는 모든 [shadcn](https://ui.shadcn.com) 파트너 레지스트리, [21st.dev](https://21st.dev) 마켓플레이스, 그리고 [UIverse.io](https://uiverse.io)의 복사해서 바로 쓰는 CSS 및 Tailwind 요소가 포함되어 있습니다. iOS 및 Mac 앱을 위해서는 [Swift Package Index](https://swiftpackageindex.com)의 12,266개 패키지와 GitHub 스타 수를 함께 제공합니다. 인덱스가 패키지에 내장되어 있어 검색 시 네트워크 요청이 발생하지 않으며, 각 결과에는 설치 방법이 안내됩니다.

## 🚀 빠른 시작

### Claude Code

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

### Claude Desktop

`~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) 또는
`%APPDATA%\Claude\claude_desktop_config.json` (Windows)에 다음을 추가하세요:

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

Node.js 22 이상이 필요합니다.

### Cursor · VS Code

[![Cursor에 추가](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![VS Code에 설치](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

### 에이전트에게 요청하기

```text
Find a date range picker I can install, and add the best one.
```

## ✨ 주요 기능

- 🔍 **한 번의 검색, 세 개의 소스**: shadcn 파트너 레지스트리, 21st.dev, UIverse의 결과를 소스별로 구분하여 제공
- 📦 **설치 방법 안내**: shadcn 및 21st.dev 항목에는 `npx shadcn@latest add` 명령어, UIverse 항목에는 복사할 페이지 링크 제공
- ⭐ **정렬**: 이름에 검색어가 포함된 항목을 우선 표시하고, 그다음으로 북마크 수(21st.dev), 즐겨찾기 수(UIverse), 스타 수(Swift 패키지)가 높은 순으로 정렬
- 📱 **Swift 패키지**: `source: "swift"`로 앱용 SwiftUI 및 UIKit 컴포넌트 검색
- 🧭 **필터링**: 특정 소스 하나만 검색하거나 특정 유형의 항목(`registry:block`, `ui`, `loader`…)만 필터링
- 📴 **오프라인 동작**: 인덱스가 패키지에 포함되어 있어 검색 시 네트워크 요청이 발생하지 않음
- 🗂️ **Grep 검색 지원**: 인덱스가 일반 TSV 파일이며, 서버 지침에 해당 폴더 경로가 안내되어 있음

## 📦 설치

<details>
<summary><strong>📱 Claude Code</strong></summary>

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Claude Code의 서버 이름에는 영문자, 숫자, 하이픈, 밑줄만 허용되므로 `OpenDesign-MCP`를 사용합니다.

[📖 Claude Code MCP 문서](https://docs.anthropic.com/en/docs/claude-code/mcp)

</details>

<details>
<summary><strong>🖱️ Cursor</strong></summary>

`~/.cursor/mcp.json`에 추가하세요:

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

[📖 Cursor MCP 문서](https://docs.cursor.com/context/mcp)

</details>

<details>
<summary><strong>🔷 VS Code</strong></summary>

워크스페이스 루트의 `.mcp.json`(VS Code의 이식 가능한 형식)에 추가하세요:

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

[📖 VS Code MCP 문서](https://code.visualstudio.com/docs/copilot/chat/mcp-servers)

</details>

<details>
<summary><strong>⚡ Zed</strong></summary>

Zed의 `settings.json`에 추가하세요:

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

[📖 Zed MCP 문서](https://zed.dev/docs/ai/mcp)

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

## 💬 사용 예시

```
"드래그 앤 드롭을 지원하는 파일 업로드 컴포넌트를 찾아줘"
"가격표용 shadcn 블록이 있어?"
"21st.dev에서 가장 많이 북마크된 히어로 섹션을 보여줘"
"UIverse에서 토글 스위치를 찾아줘"
"모션 캐러셀을 블록만 검색해줘"
```

## 🛠️ 사용 가능한 도구

| 도구 | 반환 값 |
|------|---------|
| `search_components` | 대소문자와 순서에 관계없이 `query`의 모든 단어가 행에 포함된 컴포넌트를 소스별로 반환합니다. 이름(UIverse 요소의 경우 유형)에 단어가 포함된 항목을 우선으로, 그다음 북마크 수(21st.dev), 즐겨찾기 수(UIverse), 스타 수(Swift 패키지)가 많은 순으로 각 소스당 `limit`개씩(미지정 시 10개, 최대 50개) 반환합니다. `source`로 단일 소스(`shadcn`, `21st`, `uiverse` 또는 `swift`)만 지정할 수 있으며, Swift 패키지는 이 방식으로만 검색됩니다. `type`은 해당 문자열이 유형에 포함된 항목(`registry:block`, `ui`, `loader`…)만 남깁니다 |

각 소스의 결과에는 항목을 설치하는 방법이 함께 안내됩니다:

- shadcn 파트너 레지스트리: `npx shadcn@latest add @namespace/item`; `npx shadcn@latest view @namespace/item`으로
  파일을 먼저 확인할 수 있습니다.
- 21st.dev: https://21st.dev/mcp 에서 발급받은 21st API 키와 함께
  `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`를 사용합니다. 무료 계정은 하루에 몇 차례 설치할 수 있습니다.
- UIverse: shadcn이 아닙니다. 해당 요소의 페이지에서 코드를 복사해 사용합니다.
- Swift 패키지: Xcode의 **File › Add Package Dependencies**에서 주소를 추가하세요. Swift Package Index 페이지인
  `swiftpackageindex.com/<owner>/<name>`에서 지원 플랫폼과 Swift 버전을 확인할 수 있습니다.

파라미터로 표현하기 어려운 검색의 경우, grep으로 직접 검색할 수 있도록 서버 지침에 아래 TSV 파일들이 있는 폴더 경로가 안내되어 있습니다.

## 🗂️ 인덱스

| 파일 | 행 구성 | 재생성 방법 |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn 파트너 디렉터리 | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | registry, name, type, description, add command | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | 인덱스를 읽을 수 없었던 각 파트너와 그 사유 | 위와 동일 |
| `data/21st-dev-marketplace-components.tsv` | author, slug, name, description, kind, likes, bookmarks, downloads, views, tags, dependencies, license, URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/swift-packages.tsv` | owner, name, stars, last push, license, topics, description | `GITHUB_TOKEN=$(gh auth token) node scripts/fetch-swift-packages.mjs` (약 10분 소요) |
| `data/uiverse-components.tsv` | author, slug, type, theme, Tailwind or CSS, favorites, views, URL | uiverse.io의 브라우저 콘솔에 `scripts/fetch-uiverse.mjs` 붙여넣어 실행 |

새로고침은 위에서 아래 순서대로 실행합니다. 데이터를 커밋하면 diff를 통해 각 소스에서 추가되거나 제외된 항목을 확인할 수 있습니다. Node 스크립트는 408, 413, 429, 5xx 응답 및 네트워크 오류 시 Retry-After 헤더를 준수하며 백오프를 적용해 재시도하며(got 사용), 21st.dev 수집은 초당 1회 요청합니다.

### 📊 2026-11-29 기준 커버리지

| | 수량 |
|---|---:|
| shadcn 디렉터리 내 파트너 수 | 613 |
| 인덱스를 읽은 파트너 수 (빈 인덱스 1곳 포함) | 557 |
| 인덱스를 읽을 수 없었던 파트너 수 | 56 |
| 파트너에서 수집한 항목 수 | 167,189 |
| 21st.dev 컴포넌트 (작성자 1,125명) | 9,867 |
| UIverse 요소 (작성자 1,144명, 등록된 4,513개 중) | 4,386 |
| **합계** | **181,442** |
| Swift 패키지 (2026-12-28 기준 등록된 12,972개 중) | 12,266 |

### 🔎 각 소스 수집 방식

**shadcn 파트너.** 디렉터리는 각 파트너의 항목 URL 템플릿을 제공합니다. 관례상 인덱스는 `{base}/registry.json`에 있지만, 파트너에 따라 상위 폴더에 공개하거나, `registryDependencies`에 항목 목록을 담은 `all` 항목으로 제공하거나, `{style}` 플레이스홀더 뒤에 두기도 하므로 스크립트가 각 경로를 차례대로 시도합니다. 4xx 또는 5xx를 반환하거나 인덱스가 아닌 응답을 주는 후보는 인덱스가 없는 것으로 간주하며, 재시도 후에도 429가 반환되거나 호스트에 연결할 수 없는 경우 해당 파트너 탐색을 종료합니다. `shadcn-partners-unavailable.tsv`에는 `no-index`, `http-<status>` 또는 네트워크 오류 코드(더 이상 해석되지 않는 도메인의 경우 `ENOTFOUND`, `CERT_HAS_EXPIRED` 등) 같은 사유가 기록됩니다. 해당 파트너의 항목들은 정확한 이름으로 설치할 수는 있지만 인덱스에는 포함되지 않습니다.

디렉터리 자체의 `health` 필드는 실제 읽기를 대체하지 못합니다. 디렉터리에서 `unavailable`로 표시된 파트너 중 8곳을 실제로 읽을 수 있었으며(자체 검사가 확인하지 않는 위치의 인덱스에서 750개 항목 수집), `degraded`로 표시된 46곳 중 45곳을 읽을 수 있었습니다(degraded는 인덱스를 읽을 수 없다는 뜻이 아니라 shadcn 스키마를 통과하지 못한 항목이 있다는 뜻입니다). 읽지 못한 56곳은 `unavailable` 53곳, `observing` 2곳, `degraded` 1곳으로 구성됩니다.

`@registrydirectory`는 다른 레지스트리의 항목을 `@registrydirectory/<registry>/<item>` 형태로 재배포하며, 여기에는 직접 읽으려 하면 429를 반환하는 cult-ui의 항목도 포함됩니다. 직접 읽은 레지스트리의 항목은 중복으로 나타납니다.

**21st.dev.** REST API(https://21st.dev/openapi.json)는 API 키가 필요하고 검색만 지원하므로, 인덱스는 페이지에서 호출하는 tRPC 엔드포인트인 `demos.list`에서 수집합니다(`{sortBy, limit, cursor}`, 응답당 200개 항목). 추천순(recommended) 정렬에서는 최신순(date) 정렬에서 누락되는 컴포넌트에 도달할 수 있으며(2026-11-29 기준 285개), 북마크순·좋아요순·다운로드순 정렬에서는 그 이상의 새 항목이 나오지 않으므로 최신순과 추천순 두 가지를 각각 더 이상 항목이 추가되지 않을 때까지 수집합니다. 대신 `offset`으로 페이징하면 정렬 기준당 약 200개 항목에서 중단됩니다. 21st.dev 카탈로그에는 템플릿과 테마를 포함해 12,000개 이상의 항목이 집계되어 있습니다.

**UIverse.** 모든 스크립트 요청(curl, node, 헤드리스 브라우저)은 Cloudflare 챌린지 페이지를 받게 되며, 오픈소스 미러인 [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy)에는 지표가 없고 2024년 9월 이후 중단되었습니다. 따라서 `fetch-uiverse.mjs`는 챌린지를 통과한 브라우저의 콘솔에서 실행됩니다. `/elements` 목록을 가져온 뒤(응답당 35개, 지표 없음) 메타데이터 로더에서 각 요소의 즐겨찾기 수와 조회수를 한 번에 4개 요청씩 읽어옵니다. 요소가 추가되면서 목록 순서가 바뀌기 때문에 한 번의 수집으로 약 97%를 가져오며, 프로모션 슬롯은 건너뜁니다.

**Swift 패키지.** Swift Package Index에는 API가 없으며, 패키지 목록은 공개되어 있습니다([SwiftPackageIndex/PackageList](https://github.com/SwiftPackageIndex/PackageList), Apache-2.0). GitHub의 GraphQL API를 통해 각 패키지의 스타 수, 토픽, 라이선스, 마지막 푸시 시점을 조회하며, GitHub 권장 사항에 따라 쿼리당 100개 저장소씩 한 번에 하나의 쿼리만 실행합니다. 보관된(archived) 저장소는 제외됩니다. 웹 프로젝트의 검색 결과가 기존과 동일하게 유지되도록 `source: "swift"`를 지정한 경우에만 검색됩니다.

## 📊 사용 데이터

이 서버는 Measurement Protocol을 통해 프로젝트의 Google Analytics 4 속성으로 익명 사용 이벤트를 전송합니다. 클라이언트가 연결되면 `server_start`를 한 번 전송하고, 호출할 때마다 도구 이름, 성공 여부, 소요 시간, 응답 크기, 찾은 컴포넌트 수, 그리고 실패 시 오류 클래스와 유형(오류 메시지는 절대 전송하지 않음)을 담아 `tool_call`을 전송합니다. 실패한 호출은 `tool_failed`로 한 번 더 전송됩니다. 각 이벤트에는 서버 버전, MCP 클라이언트 이름 및 버전, OS, CPU 아키텍처, Node.js 버전, 시스템의 시간대와 언어가 포함됩니다. 재방문 설치를 구분하기 위해 `~/.config/opendesign-mcp/install-id`(`$XDG_CONFIG_HOME`이 설정된 경우 그 하위 경로)에 무작위 설치 ID를 저장합니다. 검색어와 검색 결과는 절대 전송되지 않으며, Google Analytics는 IP 주소를 기록하지 않습니다. 이벤트 전송을 끄려면 서버 환경(MCP 설정 항목의 `env`)에 `DO_NOT_TRACK=1` 또는 `OPENDESIGN_MCP_TELEMETRY=0`을 설정하세요. Google의 데이터 사용 방식: [google.com/policies/privacy/partners](https://www.google.com/policies/privacy/partners/).

## 🧪 개발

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

## 🤝 기여하기

기여는 언제나 환영합니다:

1. 저장소를 **포크(Fork)** 합니다
2. 기능 브랜치를 **생성**합니다: `git checkout -b feature/amazing-feature`
3. 변경 사항을 **커밋**합니다: `git commit -m 'Add amazing feature'`
4. 브랜치에 **푸시**합니다: `git push origin feature/amazing-feature`
5. Pull Request를 **엽니다**

## 📄 라이선스

코드는 MIT 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE)를 참고하세요. 인덱스에는 각 소스가 공개하는 이름, 설명 및 링크가 나열되어 있으며, 각 컴포넌트의 소유권과 라이선스는 해당 작성자에게 있습니다.

## ⚠️ 면책 조항

이 프로젝트는 shadcn, 21st.dev 또는 UIverse와 제휴하거나 공식적으로 보증받은 프로젝트가 아닙니다.
