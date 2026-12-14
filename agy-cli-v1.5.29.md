# Antigravity CLI v1.5.29

> 배포일: 2026-12-11
> 작성일: 2026-12-15

---

# 요약본

## 신기능 (4건)
- **`/diff` 파일 경로 필터** — `/diff` 검색에 `f:`, `-f:` 필터를 추가했다. `f:`는 지정한 경로의 파일만 남기고, `-f:`는 지정한 경로의 파일을 뺀다.
- **트랜스크립트 프롬프트 복사 단축키** — 전체 화면 트랜스크립트 모드에서 `c` 키를 누르면 포커스된 프롬프트 전체를 복사한다.
- **`<agent-embed>` 인라인 렌더링** — 로컬 HTML `<agent-embed>` 위젯을 Markdown 안에서 바로 렌더링한다.
- **`additionalAllowedUnauthenticatedHTTPHosts` 설정** — 플러그인 `auth.json`에 인증 없는 HTTP 접근을 허용할 호스트를 추가로 지정할 수 있다.

## 개선/수정 (4건)
- **보안 강화** — 아래 네 곳의 보안을 강화했다.
  - `mcp_config.json`
  - `--json-schema`
  - `run_workflow`
  - Remote Control
- **`GEMINI_API_KEY` Flash-Lite 404 수정** — `GEMINI_API_KEY`로 Flash-Lite 모델을 호출할 때 404가 나던 문제를 고쳤다.
- **`/usage` 표시 수정** — `/usage` 출력 표시 오류를 고쳤다.
- **권한·경로 검증 엣지 케이스 수정** — 권한 처리와 경로 검증에서 드물게 생기던 예외 상황을 고쳤다.

## 이번 버전의 핵심 키워드
**"탐색 편의와 보안 강화"** — `/diff` 필터와 트랜스크립트 복사로 작업 탐색을 편하게 하고, 설정 파일·워크플로·원격 제어의 보안을 강화한 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.5.29 · 2026-12-11

### `/diff` 파일 경로 필터, 트랜스크립트 프롬프트 복사, 인라인 `<agent-embed>` 렌더링, 보안 강화

Antigravity CLI 1.5.29의 변경 사항은 다음과 같다.

- `/diff` 검색에 `f:`, `-f:` 파일 경로 필터를 추가했다.
- 전체 화면 트랜스크립트 모드에서 포커스된 프롬프트 전체를 복사하는 `c` 단축키를 추가했다.
- 로컬 HTML `<agent-embed>` 위젯의 인라인 Markdown 렌더링을 추가했다.
- 플러그인 `auth.json`에 `additionalAllowedUnauthenticatedHTTPHosts`를 추가했다.
- `mcp_config.json`, `--json-schema`, `run_workflow`, Remote Control의 보안을 강화했다.
- `GEMINI_API_KEY` Flash-Lite 404 오류, `/usage` 표시 오류, 권한·경로 검증 엣지 케이스를 수정했다.

#### 개선 사항 (0)

#### 수정 사항 (0)
