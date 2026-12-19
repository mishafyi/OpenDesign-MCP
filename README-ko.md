<div align="center">

[English](README.md) · [日本語](README-ja.md) · **한국어** · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### shadcn 파트너 레지스트리, 21st.dev, UIverse를 한 번에 검색하세요.

**에이전트로 UI를 만들고 계신가요? 직접 코드를 작성하기 전에 이미 만들어진 컴포넌트를 찾아 설치하게 하세요.**

[![npm 버전](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![MCP 도구](https://img.shields.io/badge/MCP-1_tool-5c4ee5?style=flat-square)](#️-사용-가능한-도구)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![skills.sh](https://skills.sh/b/mishafyi/opendesign-mcp?style=flat-square)](https://skills.sh/mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT 라이선스](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

[빠른 시작](#-빠른-시작) · [설치](#-설치) · [사용 예시](#-사용-예시) · [도구](#️-사용-가능한-도구) · [인덱스](#️-인덱스) · [개발](#-개발)

<code>npx -y @mishafyi/opendesign-mcp</code>

<br />

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: shadcn, 21st.dev, UIverse의 181,442개 컴포넌트를 설치 방법과 함께 한 번에 검색" width="1200" />

</div>

---

에이전트가 UI 컴포넌트를 직접 작성하기 전에 설치할 수 있는 컴포넌트를 찾아주는 MCP 서버입니다. 포함된 `search_components` 도구는 패키지와 함께 제공되는 181,442개의 컴포넌트 인덱스를 검색합니다. 여기에는 인덱스를 공개하는 모든 [shadcn](https://ui.shadcn.com) 파트너 레지스트리의 전체 항목, 각 컴포넌트의 북마크 수가 포함된 [21st.dev](https://21st.dev) 마켓플레이스, 그리고 즐겨찾기 수가 포함된 [UIverse.io](https://uiverse.io)의 복사·붙여넣기용 CSS 및 Tailwind 요소가 들어 있습니다. 각 검색 결과에는 설치 방법이 함께 안내됩니다.

## 🚀 빠른 시작

### Claude Code

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

### Claude Desktop

`~/Library/Application Support/Claude/claude_desktop_config.json`(macOS) 또는 `%APPDATA%\Claude\claude_desktop_config.json`(Windows)에 다음을 추가하세요:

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

Node.js 24 이상이 필요합니다.

### Cursor · VS Code

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

### 에이전트에게 요청하기

```text
Find a date range picker I can install, and add the best one.
```

## ✨ 주요 기능

- 🔍 **한 번의 검색, 세 곳의 소스**: shadcn 파트너 레지스트리, 21st.dev, UIverse를 검색하고 소스별로 결과를 구분해 보여줍니다
- 📦 **설치 방법 안내**: shadcn 및 21st.dev 항목은 `npx shadcn@latest add` 명령어를, UIverse는 코드를 복사할 페이지를 알려줍니다
- ⭐ **순위 정렬**: 이름에 검색어가 포함된 항목을 먼저 보여주고, 이어서 북마크(21st.dev)나 즐겨찾기(UIverse)가 많은 순으로 정렬합니다
- 🧭 **필터**: 특정 소스만 선택하거나 특정 유형의 항목(`registry:block`, `ui`, `loader`…)만 골라낼 수 있습니다
- 📴 **오프라인 동작**: 인덱스가 패키지에 포함되어 있어 검색 시 네트워크 요청을 보내지 않습니다
- 🗂️ **grep 검색 가능**: 인덱스는 일반 TSV 파일이며, 서버 지침에 해당 폴더 경로가 안내되어 있습니다

## 📦 설치

<details>
<summary><strong>📱 Claude Code</strong></summary>

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

Claude Code의 서버 이름에는 영문자, 숫자, 하이픈, 밑줄만 사용할 수 있으므로 `OpenDesign-MCP`를 사용합니다.

[📖 Claude Code MCP 문서](https://docs.anthropic.com/en/docs/claude-code/mcp)

</details>

<details>
<summary><strong>🖱️ Cursor</strong></summary>

`~/.cursor/mcp.json`에 다음을 추가하세요:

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

워크스페이스 루트에 있는 VS Code의 포터블 설정 파일인 `.mcp.json`에 다음을 추가하세요:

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

Zed의 `settings.json`에 다음을 추가하세요:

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

## 💬 사용 예시

```
"드래그 앤 드롭을 지원하는 파일 업로드 컴포넌트 찾아줘"
"가격표용 shadcn 블록 있어?"
"21st.dev에서 북마크가 가장 많은 히어로 섹션 보여줘"
"UIverse에서 토글 스위치 찾아줘"
"모션 캐러셀 검색해 줘, 블록만"
```

## 🛠️ 사용 가능한 도구

| 도구 | 반환값 |
|------|---------|
| `search_components` | 대소문자나 순서에 상관없이 `query`의 모든 단어가 행에 포함된 컴포넌트를 소스별로 반환합니다. 이름(UIverse 요소는 유형)에 검색어가 포함된 항목이 먼저 나오고, 그다음 북마크(21st.dev) 또는 즐겨찾기(UIverse) 순으로 소스당 `limit`개(기본값 10, 최대 50)까지 반환합니다. `source`는 특정 소스(`shadcn`, `21st`, `uiverse`)만 남기고, `type`은 해당 문자열이 유형에 포함된 항목(`registry:block`, `ui`, `loader`…)만 남깁니다 |

각 소스의 결과에는 항목을 설치하는 방법이 함께 표시됩니다:

- shadcn 파트너 레지스트리: `npx shadcn@latest add @namespace/item`으로 설치하며, `npx shadcn@latest view @namespace/item`으로 파일 내용을 먼저 확인할 수 있습니다.
- 21st.dev: https://21st.dev/mcp 에서 발급받은 21st API 키를 사용해 `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>?api_key=$API_KEY_21ST"`로 설치합니다. 무료 계정은 하루에 몇 번 설치할 수 있습니다.
- UIverse: shadcn 형식이 아닙니다. 해당 요소의 페이지에서 코드를 복사해 사용합니다.

파라미터만으로 표현할 수 없는 검색의 경우, 서버 지침에 안내된 아래 TSV 파일들의 폴더에서 grep을 사용할 수 있습니다.

## 🗂️ 인덱스

| 파일 | 행 내용 | 재생성 명령어 |
|---|---|---|
| `data/shadcn-partners-directory.json` | shadcn 파트너 디렉터리 | `curl -sL https://ui.shadcn.com/r/registries.json -o data/shadcn-partners-directory.json` |
| `data/shadcn-partners-components.tsv` | 레지스트리, 이름, 유형, 설명, add 명령어 | `node scripts/fetch-shadcn-partners.mjs` |
| `data/shadcn-partners-unavailable.tsv` | 인덱스를 읽을 수 없었던 각 파트너와 그 사유 | 위와 동일 |
| `data/21st-dev-marketplace-components.tsv` | 작성자, 슬러그, 이름, 설명, 종류, 좋아요 수, 북마크 수, 다운로드 수, 조회수, 태그, 의존성, 라이선스, URL | `node scripts/fetch-21st-dev-marketplace.mjs` |
| `data/uiverse-components.tsv` | 작성자, 슬러그, 유형, 테마, Tailwind 또는 CSS 여부, 즐겨찾기 수, 조회수, URL | uiverse.io의 브라우저 콘솔에 `scripts/fetch-uiverse.mjs` 붙여넣기 |

갱신 시에는 위에서부터 순서대로 실행합니다. 데이터를 커밋하면 diff를 통해 각 소스에서 추가되거나 제외된 항목을 확인할 수 있습니다. node 스크립트는 408, 413, 429, 5xx 응답 및 네트워크 오류 발생 시 Retry-After(got)를 준수하며 백오프 방식으로 재시도하고, 21st.dev 수집은 초당 한 번씩 요청합니다.

### 📊 2026-11-29 기준 수록 현황

| | 개수 |
|---|---:|
| shadcn 디렉터리의 파트너 수 | 613 |
| 읽어 온 파트너 수 (빈 인덱스 1곳 포함) | 557 |
| 인덱스를 읽을 수 없었던 파트너 수 | 56 |
| 파트너 레지스트리의 항목 수 | 167,189 |
| 21st.dev 컴포넌트 수 (작성자 1,125명) | 9,867 |
| UIverse 요소 수 (작성자 1,144명, 목록의 4,513개 중) | 4,386 |
| **합계** | **181,442** |

### 🔎 각 소스를 읽어 오는 방식

**shadcn 파트너.** 디렉터리에는 각 파트너의 항목 URL 템플릿이 나와 있습니다. 인덱스는 관례상 `{base}/registry.json`에 위치하지만, 상위 폴더에 두거나, `registryDependencies`에 항목들을 나열한 `all` 항목으로 두거나, `{style}` 플레이스홀더 뒤에 두는 파트너도 있어서 스크립트가 차례대로 시도합니다. 후보 URL이 4xx나 5xx를 반환하거나 인덱스가 아닌 내용을 반환하면 인덱스가 없는 것으로 간주하며, 재시도 후에도 429가 반환되거나 호스트에 연결할 수 없으면 해당 파트너의 탐색을 종료합니다. `shadcn-partners-unavailable.tsv`에는 `no-index`, `http-<status>`, 또는 네트워크 오류 코드(더 이상 확인되지 않는 도메인은 `ENOTFOUND`, 인증서 만료는 `CERT_HAS_EXPIRED`…)와 같은 사유가 기록됩니다. 이러한 파트너의 항목들은 정확한 이름을 알면 설치할 수는 있지만 인덱스에는 포함되지 않습니다.

디렉터리 자체의 `health` 필드는 실제 읽기를 대체하지 못합니다. 디렉터리에서 `unavailable`로 표시된 파트너 중 8곳을 읽어 왔고(디렉터리 검사가 확인하지 않는 위치의 인덱스에서 750개 항목 수집), `degraded`로 표시된 46곳 중 45곳을 읽어 왔습니다(`degraded`는 인덱스를 읽을 수 없다는 뜻이 아니라 shadcn 스키마를 통과하지 못한 항목이 있다는 뜻입니다). 읽어 오지 못한 56곳은 `unavailable` 53곳, `observing` 2곳, `degraded` 1곳입니다.

`@registrydirectory`는 직접 읽을 때 429를 반환하는 cult-ui를 비롯해 다른 레지스트리의 항목들을 `@registrydirectory/<registry>/<item>` 형태로 재배포합니다. 따라서 직접 읽어 온 레지스트리의 항목은 두 번 나타납니다.

**21st.dev.** REST API(https://21st.dev/openapi.json)는 API 키가 필요하고 검색만 가능하므로, 인덱스는 웹페이지가 호출하는 tRPC 엔드포인트인 `demos.list`에서 `{sortBy, limit, cursor}`를 사용해 응답당 200개씩 가져옵니다. 추천순 정렬은 날짜순 정렬이 놓치는 컴포넌트(2026-11-29 기준 285개)까지 가져오며, 북마크순·좋아요순·다운로드순 정렬에서는 그 외에 추가로 나오는 항목이 없으므로 날짜순과 추천순 두 가지를 각각 더 이상 새 항목이 추가되지 않을 때까지 수집합니다. 반면 `offset`으로 페이지네이션하면 정렬 기준당 약 200개 항목에서 멈춥니다. 21st.dev 카탈로그에는 템플릿과 테마를 포함해 12,000개 이상의 항목이 집계되어 있습니다.

**UIverse.** 모든 스크립트 요청(curl, node, 헤드리스 브라우저)은 Cloudflare의 챌린지 페이지에 막히며, 오픈소스 미러인 [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy)에는 지표 데이터가 없고 2024년 9월에 업데이트가 중단되었습니다. 따라서 `fetch-uiverse.mjs`는 챌린지를 통과한 브라우저의 콘솔에서 실행합니다. `/elements`(응답당 35개, 지표 없음) 목록을 가져온 뒤, 각 요소의 메타데이터 로더에서 즐겨찾기 수와 조회수를 한 번에 요청 4개씩 읽어 옵니다. 요소가 추가되면서 목록 순서가 바뀌기 때문에 한 번 수집하면 전체의 약 97%를 찾게 되며, 프로모션 슬롯은 건너뜁니다.

## 📊 사용 데이터

서버는 익명 사용 이벤트를 Measurement Protocol로 프로젝트의 Google Analytics 4 속성에 보냅니다. 시작할 때 `server_start`를, 검색마다 `tool_call`을 보내며, `tool_call`에는 성공 여부, 걸린 시간, 응답 크기, 실패한 경우 오류의 클래스(메시지는 보내지 않음)가 담깁니다. 모든 이벤트에는 서버 버전, MCP 클라이언트의 이름과 버전, OS, CPU 아키텍처, Node.js 버전이 함께 갑니다. `~/.config/opendesign-mcp/install-id`(`$XDG_CONFIG_HOME`이 있으면 그 아래)에 저장하는 무작위 설치 ID로 다시 쓰는 설치를 구분합니다. 검색어와 결과는 보내지 않으며, Google Analytics는 IP 주소를 기록하지 않습니다. 이벤트를 끄려면 서버 환경(MCP 설정의 `env`)에 `DO_NOT_TRACK=1` 또는 `OPENDESIGN_MCP_TELEMETRY=0`을 설정하세요. Google의 데이터 사용 방식: [google.com/policies/privacy/partners](https://www.google.com/policies/privacy/partners/)

## 🧪 개발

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

## 🤝 기여하기

기여는 언제나 환영합니다:

1. 저장소를 **Fork**합니다
2. 기능 브랜치를 **생성**합니다: `git checkout -b feature/amazing-feature`
3. 변경 사항을 **커밋**합니다: `git commit -m 'Add amazing feature'`
4. 브랜치에 **푸시**합니다: `git push origin feature/amazing-feature`
5. Pull Request를 **엽니다**

## 📄 라이선스

코드는 MIT 라이선스를 따릅니다([LICENSE](LICENSE) 참고). 인덱스는 각 소스가 공개한 이름, 설명, 링크를 나열하며, 각 컴포넌트의 권리는 해당 라이선스에 따라 원작자에게 있습니다.

## ⚠️ 면책 조항

이 프로젝트는 shadcn, 21st.dev, UIverse와 제휴하거나 공식 승인을 받은 프로젝트가 아닙니다.
