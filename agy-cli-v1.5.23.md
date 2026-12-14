# Antigravity CLI v1.5.23

> 배포일: 2026-12-03
> 작성일: 2026-12-15

---

# 요약본

## 신기능 (3건)
- **`adaptive` 색상 테마 옵션** — 색상 테마에 `adaptive` 옵션이 추가됐다.
- **ACP `session/fork` 지원** — ACP에서 `session/fork`를 지원한다. ACP는 에이전트와 클라이언트가 주고받는 통신 규약이다. 진행 중인 세션을 갈라 새 세션으로 이어 갈 수 있다.
- **`--remote-agent` 세션의 `!` bash 모드** — `--remote-agent` 세션에서도 `!`를 앞에 붙여 bash 명령을 바로 실행할 수 있다.

## 개선/수정 (4건)
- **`agy plugin validate` 검증 개선** — 검증 대상이 넓어졌다.
  - Agent Plugins 1.1.0 매니페스트를 검증한다.
  - workspace 규칙 파일의 frontmatter 처리가 나아졌다. frontmatter는 파일 맨 위에 적는 설정 블록이다.
- **전체 화면 스크롤 수정** — 전체 화면 모드의 스크롤 문제를 고쳤다.
- **`/btw` 펼치기 수정** — `/btw`의 내용 펼치기 문제를 고쳤다.
- **`/permissions` 저장 수정** — `/permissions`에서 바꾼 설정이 저장되지 않던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"세션 분기와 원격 bash"** — 세션을 갈라 쓰고 원격 에이전트에서도 bash를 바로 실행하는 등 세션 활용 범위를 넓힌 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- **v1.5.23 · 2026-12-03**
- **`adaptive` 색상 테마, ACP `session/fork`, 원격 에이전트 `!` bash 모드**
- Antigravity CLI 1.5.23은 `adaptive` 색상 테마 옵션, ACP `session/fork` 지원, `--remote-agent` 세션의 `!` bash 모드를 추가한다. `agy plugin validate`의 Agent Plugins 1.1.0 매니페스트 검증과 workspace 규칙 frontmatter 처리를 개선한다. 전체 화면 스크롤, `/btw` 펼치기, `/permissions` 저장 문제를 수정한다.
- **개선 사항 (0)**
- **수정 사항 (0)**
