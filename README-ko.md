<div align="center">

[English](README.md) · [日本語](README-ja.md) · **한국어** · [简体中文](README-zh-CN.md)

# OpenDesign MCP

### 코딩 에이전트가 직접 만드는 대신 디자인 컴포넌트 20만 개 중에서 고릅니다.

[![npm](https://img.shields.io/npm/v/@mishafyi/opendesign-mcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@mishafyi/opendesign-mcp)
[![Node.js](https://img.shields.io/node/v/@mishafyi/opendesign-mcp?style=flat-square&logo=nodedotjs&logoColor=white&label=Node.js&color=339933)](https://nodejs.org/en/download)
[![MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<img src="https://raw.githubusercontent.com/mishafyi/OpenDesign-MCP/main/assets/banner.png" alt="연간 결제로 전환할 수 있는 요금 카드를 부탁하자 이미 있는 컴포넌트 세 개를 나란히 보여 주는 모습" width="1200" />

</div>

필요한 것을 문장으로 말하세요. 가장 좋은 것부터 나란히 보여 주고, 하나하나에 설치 방법이 붙습니다. 웹사이트용 컴포넌트와 iPhone·Mac 앱용 패키지가 있습니다. [브라우저에서도 둘러볼 수 있습니다](https://opendesign.myclaudeapp.com).

## 빠른 시작

```bash
npx add-mcp @mishafyi/opendesign-mcp -g
```

Claude Code, Codex, Cursor를 비롯한 [코딩 에이전트 28종](https://github.com/neon-solutions/add-mcp#supported-agents)을 지원하며, 어디에 설정할지 물어봅니다. 그다음 에이전트에게 부탁하세요.

```text
연간 결제로 전환할 수 있는 요금 카드 중에 바로 쓸 수 있는 게 있어?
날짜 범위 선택기 중 가장 좋은 세 개를 나란히 보여 줘
한 가지 스타일로 랜딩 페이지가 필요해: 히어로, 요금, 후기, FAQ, 푸터
색종이 효과용 SwiftUI 패키지를 찾아 줘
```

## 에이전트가 할 수 있는 일

- **찾기**: 무엇을 하는지 말하면 맞는 컴포넌트를 찾습니다(`search_components`)
- **비교하기**: 후보를 한 페이지에 모아 이미지나 동작하는 데모로 보여 줍니다(`show_components`)
- **맞추기**: 페이지 전체의 부품을 한 가지 스타일로 모읍니다(`match_parts`)

색인이 패키지에 들어 있어 오프라인에서도 검색됩니다.

<details>
<summary><b>컴포넌트의 출처와 각각의 설치 방법</b></summary>

| 소스 | 항목 수 | 정렬 기준 | 설치 방법 |
|---|---:|---|---|
| shadcn과 파트너 레지스트리(740곳 중 680곳) | 189,000 | 레지스트리 GitHub 프로젝트의 스타 수 | `npx shadcn@latest add @namespace/item` |
| 21st.dev | 9,867 | 북마크 수 | `npx shadcn@latest add "<url>?api_key=$API_KEY_21ST"`([21st API 키](https://21st.dev/mcp) 필요, 무료 계정은 하루 몇 번까지) |
| UIverse | 4,386 | 즐겨찾기 수 | 요소 페이지에서 코드 복사 |
| [Swift Package Index](https://swiftpackageindex.com) | 12,000 | GitHub 스타 수 | Xcode의 **File › Add Package Dependencies** |

shadcn 레지스트리와 Swift 패키지는 매주 월요일에 다시 읽고, 21st.dev와 UIverse는 2026년 11월 29일에 읽었습니다. 새 버전의 첫 검색만 색인을 준비하느라 5초쯤 걸립니다. 이들 중 어느 곳과도 관련이 없습니다.

</details>

<details>
<summary><b>직접 설정</b></summary>

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=OpenDesign-MCP&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBtaXNoYWZ5aS9vcGVuZGVzaWduLW1jcCJdfQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-VS_Code?style=flat-square&label=Install%20Server&color=0098FF)](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522OpenDesign-MCP%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522%2540mishafyi%252Fopendesign-mcp%2522%255D%257D)

Claude Code에서는 `claude mcp add OpenDesign-MCP -- npx -y @mishafyi/opendesign-mcp`를 실행하세요. 설정 파일을 쓰는 클라이언트에는 다음을 추가하세요.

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

`npx skills add mishafyi/OpenDesign-MCP`로 도구 활용법을 담은 스킬을 추가할 수 있습니다.

</details>

<details>
<summary><b>개발</b></summary>

```bash
git clone https://github.com/mishafyi/OpenDesign-MCP.git && cd OpenDesign-MCP
npm install
npm test    # 먼저 dist/로 빌드
claude mcp add OpenDesign-MCP -- node "$PWD/dist/index.js"    # npm 패키지 대신 내 빌드 사용
```

각 소스를 읽고 갱신하는 방법과 릴리스 절차는 [AGENTS.md](AGENTS.md)에 있습니다. 이슈와 풀 리퀘스트를 환영합니다.

</details>

## 사용 데이터

익명 이벤트를 프로젝트의 Google Analytics로 보냅니다. 어떤 도구가 실행됐는지, 결과가 어땠는지, 어떤 버전과 시스템에서 실행됐는지가 담깁니다. 요청한 내용이나 응답은 절대 담기지 않습니다. 서버의 환경 변수에 `DO_NOT_TRACK=1`을 설정하면 꺼집니다. [이벤트에 담기는 모든 항목](USAGE-DATA.md#사용-데이터)

## 라이선스

[MIT](LICENSE). 각 컴포넌트는 작성자의 것이며 해당 라이선스를 따릅니다.

**함께 쓰기 좋은 MCP**: Apple 문서를 읽는 [Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP), 에이전트가 Figma에서 디자인하게 하는 [OpenFigma MCP](https://github.com/mishafyi/OpenFigma-MCP).
