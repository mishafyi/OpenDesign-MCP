<div align="center">

[English](README.md) · [日本語](README-ja.md) · **한국어** · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### AI 에이전트가 UI 컴포넌트를 직접 쓰지 않고 이미 만들어진 것을 설치하게 하세요.

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed-0d1117?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mishafyi/opendesign-mcp)
[![Glama](https://img.shields.io/badge/Glama-listed-0d1117?style=flat-square)](https://glama.ai/mcp/servers/mishafyi/OpenDesign-MCP)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://cdn.jsdelivr.net/gh/mishafyi/OpenDesign-MCP@main/assets/banner.png" alt="OpenDesign MCP: shadcn, 21st.dev, UIverse의 컴포넌트 20만 개를 한 번에 검색하고 설치 방법까지 표시" width="1200" />

<br />

</div>

에이전트가 [shadcn](https://ui.shadcn.com) 자체와 파트너 레지스트리, [21st.dev](https://21st.dev), [UIverse](https://uiverse.io)의 웹 컴포넌트 20만 개 이상과 iOS·Mac 앱용 Swift 패키지 12,000개를 검색합니다. 문장 그대로 검색할 수 있고, 가장 좋은 것부터 나오며, 후보를 나란히 보여 줍니다. 결과마다 설치 방법이 함께 나옵니다.

**브라우저에서 보기**: [opendesign.myclaudeapp.com](https://opendesign.myclaudeapp.com). 웹사이트나 앱에 필요한 210가지 부품마다 가장 좋은 shadcn 컴포넌트를 실제로 동작하는 모습으로 볼 수 있습니다.

## 빠른 시작

Claude Code의 경우([다른 클라이언트](#다른-클라이언트)):

```bash
claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp
```

그다음 에이전트에게 부탁하세요.

```text
설치할 수 있는 날짜 범위 선택기를 찾아서 가장 좋은 세 개를 나란히 보여 줘
연간 결제로 전환할 수 있는 요금 카드 중에 바로 쓸 수 있는 게 있어?
한 가지 스타일로 랜딩 페이지가 필요해: 히어로, 요금, 후기, FAQ, 푸터
색종이 효과용 SwiftUI 패키지를 찾아 줘
```

**함께 쓰기 좋은 MCP**: Apple 문서를 읽는 [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP), 에이전트가 Figma에서 디자인하게 하는 [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP).

## 도구

| 도구 | 하는 일 |
|---|---|
| `search_components` | 단어나 문장으로 말한 필요에 맞는 컴포넌트를 가장 좋은 것부터 찾습니다. `source`는 `shadcn`, `21st`, `uiverse`, `swift` 중 하나로, `type`은 종류(`registry:block`, `ui`, `loader`, Swift 패키지의 GitHub 토픽)로 거릅니다 |
| `match_parts` | 페이지에 필요한 부품을 모두 갖춘 레지스트리를 찾습니다. 부품의 디자인이 서로 맞습니다 |
| `show_components` | 후보를 한 페이지에 모아 이미지나 동작하는 데모로 보여 줍니다. 이미지는 에이전트도 봅니다 |

## 색인

| 소스 | 항목 수 | 정렬 기준 | 설치 방법 |
|---|---:|---|---|
| shadcn과 파트너 레지스트리(740곳 중 680곳) | 189,000 | 레지스트리 GitHub 프로젝트의 스타 수 | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | 북마크 수 | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`([21st API 키](https://21st.dev/mcp) 필요, 무료 계정은 하루 몇 번까지) |
| UIverse | 4,386 | 즐겨찾기 수 | 요소 페이지에서 코드 복사 |
| [Swift Package Index](https://swiftpackageindex.com) | 12,000 | GitHub 스타 수 | Xcode의 **File › Add Package Dependencies** |

색인이 패키지에 들어 있어 오프라인에서도 검색됩니다. shadcn 레지스트리와 Swift 패키지는 매주 월요일에 다시 읽고, 21st.dev와 UIverse는 2026년 11월 29일에 읽었습니다. 새 버전의 첫 검색만 색인을 준비하느라 5초쯤 걸립니다.

## 다른 클라이언트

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

설정 파일을 쓰는 클라이언트에는 다음을 추가하세요.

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

| 클라이언트 | 파일 |
|---|---|
| Claude Desktop | macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`<br>Windows: `%APPDATA%\Claude\claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` |
| VS Code | 작업 공간의 `.mcp.json` |
| Zed | `settings.json`(`mcpServers` 대신 `context_servers`) |

`npx skills add mishafyi/OpenDesign-MCP`로 도구 활용법을 담은 스킬을 추가할 수 있습니다.

## 사용 데이터

익명 이벤트를 프로젝트의 Google Analytics로 보냅니다. 서버가 시작될 때 하나, 호출마다 하나, 실패하면 하나 더입니다. 이벤트에는 도구 이름, 성공 여부, 실패 유형과 클래스, 소요 시간, 응답 크기, 결과 수, 서버·클라이언트·Node.js 버전, 운영체제, CPU 아키텍처, 시간대, 언어, 그리고 `~/.config/opendesign-mcp/install-id`에 저장되는 무작위 설치 ID가 담깁니다. 호출 인수, 응답, 오류 문구는 절대 담기지 않으며 Google Analytics는 IP 주소를 기록하지 않습니다.

끄려면 서버의 환경 변수(MCP 설정의 `env`)에 `DO_NOT_TRACK=1` 또는 `OPENDESIGN_MCP_TELEMETRY=0`을 설정하세요.
[Google의 데이터 사용 방식](https://www.google.com/policies/privacy/partners/)

## 개발

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # 먼저 dist/로 빌드
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # npm 패키지 대신 내 빌드 사용
```

각 소스를 읽고 갱신하는 방법과 릴리스 절차는 [AGENTS.md](AGENTS.md)에 있습니다. 이슈와 풀 리퀘스트를 환영합니다.

## 라이선스

코드는 [MIT](LICENSE)입니다. 각 컴포넌트는 작성자의 것이며 해당 라이선스를 따릅니다. shadcn, 21st.dev, UIverse, Swift Package Index와 관련이 없습니다.
