# Antigravity CLI v1.5.26

> 배포일: 2026-12-08
> 작성일: 2026-12-15

---

# 요약본

## 신기능 (4건)
- **단일 프로세스 `agy acp`에서 HTTP MCP 서버 지원** — 단일 프로세스로 도는 `agy acp`에서도 HTTP 방식 MCP 서버를 연결할 수 있다.
- **원격 세션 `/credentials` 명령** — `--remote-agent` 세션에서 `/credentials` 명령을 쓸 수 있다.
- **원격 대화 검색** — `--remote-agent` 세션에서 원격 대화를 검색할 수 있다.
- **`run_workflow` `agent()` 핸들의 `conversation_id` 속성** — `run_workflow`의 `agent()` 핸들에 읽기 전용 `conversation_id` 속성이 추가됐다. 각 에이전트가 어느 대화에 해당하는지 바로 알 수 있다.

## 개선/수정 (5건)
- **ACP MCP 서버 지연 로딩 기본화** — 클라이언트가 설정한 ACP MCP 서버를 기본으로 지연 로딩한다. 미리 띄우지 않고 실제로 쓸 때 불러온다.
- **원격 `/plugin` 라우팅 수정** — 원격 세션에서 `/plugin` 명령이 잘못된 곳으로 전달되던 문제를 고쳤다.
- **ACP 자격 증명 격리 수정** — ACP의 자격 증명(로그인 정보)이 세션 사이에서 제대로 분리되지 않던 문제를 고쳤다.
- **모델 스트림 유휴 타임아웃 수정** — 모델 응답 스트림이 일정 시간 멈췄을 때 적용되는 타임아웃 처리를 고쳤다.
- **Remote Control 데몬 재연결 수정** — Remote Control 데몬의 재연결 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"ACP와 원격 세션 기능 확충"** — 단일 프로세스 ACP에서 HTTP MCP를 쓸 수 있게 하고 원격 세션 명령을 늘렸으며, 자격 증명 격리와 연결 안정성을 바로잡았다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.5.26 · 2026-12-08

### 단일 프로세스 ACP HTTP MCP, 원격 `/credentials` 명령, `run_workflow` 대화 ID

- Antigravity CLI 1.5.26은 단일 프로세스 `agy acp`에 HTTP MCP 서버 지원을 추가했다. `--remote-agent` 세션에 `/credentials` 명령과 원격 대화 검색을 추가했다. `run_workflow`의 `agent()` 핸들에 읽기 전용 `conversation_id` 속성을 추가했다. 클라이언트가 설정한 ACP MCP 서버를 기본으로 지연 로딩하도록 바꿨다. 원격 `/plugin` 라우팅, ACP 자격 증명 격리, 모델 스트림 유휴 타임아웃, Remote Control 데몬 재연결 문제를 고쳤다.

#### 개선 사항 (0)

#### 수정 사항 (0)
