# Codex CLI v0.177.0

> 배포일: 2026-12-11
> 작성일: 2026-12-11

---

# 요약본

## 신기능 (5건)
- **Cloud `/plugins` 에서 ChatGPT 플러그인 검색·멘션** — Cloud 의 `/plugins` 에서 설치된 ChatGPT 플러그인을 검색한다. 프롬프트 입력 중 자동완성으로 플러그인을 멘션할 수 있다.
- **대화 간 전환 시 상태 유지** — 대화, 사이드 채팅, Command Center 작업 사이를 오가도 실시간 출력과 편집기 상태가 사라지지 않는다.
- **Vim 모드 숫자 카운트와 새 키 바인딩** — `3w`, `2dd` 처럼 숫자를 붙여 동작을 반복한다.
  - 노멀 모드에 `P`, `X`, `S` 바인딩을 추가했다.
- **Dot 대화에서 자동화 검토 카드 표시** — Dot 대화 안에서 자동화 검토 카드와 작업 상태를 본다.
- **관리형 게이트웨이로 OpenTelemetry 내보내기** — 기존 자격 증명을 그대로 써서 OpenTelemetry 신호를 관리형 게이트웨이로 보낸다.

## 개선/수정 (6건)
- **자동 압축 중 보낸 steering 메시지 전달 보장** — 자동 압축(compaction) 도중 보낸 steering 메시지가 다음 모델 요청에 확실히 포함된다.
- **플러그인 멘션 보존** — 프롬프트를 다시 불러오거나 수정·재제출할 때 플러그인 멘션이 유지된다.
- **프로젝트 지침 로딩 제한 시간 5분으로 확대** — 느린 환경에서 지침 로딩이 너무 일찍 시간 초과되지 않는다.
- **hook 제어 인자의 메타데이터 유출 차단** — hook 이 제어하는 셸·패치 인자가 모델 메타데이터에 섞여 들어가지 않는다.
- **워커 재개 시 샌드박스 보호 유지** — 워커를 재개해도 작업 공간 메타데이터에 대한 샌드박스 보호가 그대로 적용된다.
- **OpenBSD 클립보드 내용 소실 수정** — OpenBSD 에서 복사한 클립보드 내용이 사라지던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"끊김 없는 전환과 플러그인 연결"** — 대화 전환 시 상태를 유지하고, Cloud 에서 ChatGPT 플러그인을 바로 찾아 멘션하게 만든 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.177.0 · 2026-12-11

## 새 기능

- Cloud 에서 `/plugins` 로 설치된 ChatGPT 플러그인을 검색하고 자동완성으로 멘션한다. (#66558, #66567, #66589)
- 실시간 출력과 편집기 상태를 유지한 채 대화, 사이드 채팅, Command Center 작업 사이를 전환한다. (#66555, #66565, #66586, #66599)
- Vim 모드에서 `3w`, `2dd` 같은 숫자 카운트를 쓰고, 새 `P`, `X`, `S` 바인딩도 쓸 수 있다. (#66562, #66588)
- Dot 대화에서 자동화 검토 카드와 작업 상태를 본다. (#66536)
- 기존 자격 증명으로 관리형 게이트웨이를 통해 OpenTelemetry 신호를 내보낸다. (#66513)

## 버그 수정

- 자동 압축 중 보낸 steering 메시지가 다음 모델 요청에 도달하도록 보장한다. (#66531)
- 프롬프트를 불러오기·수정·재제출할 때 플러그인 멘션을 보존한다. (#66559)
- 프로젝트 지침 로딩에 5분을 허용해 느린 환경에서 조기 시간 초과를 막는다. (#66604)
- hook 이 제어하는 셸·패치 인자가 모델 메타데이터로 유출되지 않게 한다. (#66517)
- 워커를 재개할 때 작업 공간 메타데이터에 대한 샌드박스 보호를 유지한다. (#66576)
- OpenBSD 에서 복사한 클립보드 내용이 사라지는 문제를 수정한다. (#66545)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.176.0...rust-v0.177.0

- #66513 관리형 게이트웨이를 통해 OpenTelemetry 신호 내보내기 @abhinav-oai
- #66514 네트워크 접근이 제한된 경우에도 `never` 승인 경고 유지 @goodman-oai
- #66517 hook 제어 셸·패치 인자를 모델 메타데이터에서 제외 @Aismit
- #66519 페이지 단위 기록에서 MCP 도구 호출 인자와 오류 크기 제한 @owenlin0
- #66521 크기 변경 시 TUI 상태 줄 재배치·렌더링 테스트 @joesavona
- #66522 TUI UI Tree 렌더러용 시각 fixture 추가 @joesavona
- #66523 UI Tree fixture 시각 검토 및 재생성 기능 추가 @joesavona
- #66524 UI Tree fixture 캡처를 검증된 기준본과 비교 @joesavona
- #66527 UI tree 렌더러 테스트 범위 확대 @joesavona
- #66528 UI Tree 시각 회귀 테스트 범위 확대 @joesavona
- #66529 UI Tree fixture 를 고정된 React 레이아웃과 대조 @joesavona
- #66530 호스트가 모델 단계별로 도구를 제한하도록 허용 @cazhang-oai
- #66531 자동 압축 후 첫 요청에 대기 중인 steer 전송 @dkovalenko-oai
- #66532 원본 턴의 cyber access program 을 composer 예측에 전달 @jamy-OAI
- #66536 Dot 대화에 자동화 검토 카드 표시 @fcoury-oai
- #66540 Kitty pet 렌더링 테스트에서 파일 경로 검증 @dylan-hurd-oai
- #66541 TUI 세션·steer 테스트에서 모델 시작 대기 @dylan-hurd-oai
- #66542 TUI 분석 테스트에서 시스템 프록시 fallback 비활성화 @dylan-hurd-oai
- #66545 OpenBSD 에서 네이티브 클립보드 내용 유지 @fcoury-oai
- #66547 MCP 상호작용 테스트에 로컬 환경 포함 @dylan-hurd-oai
- #66548 도구 시나리오 테스트에서 MCP 서버 작업 디렉터리 설정 @dylan-hurd-oai
- #66550 MCP 의존성이 없는 skill 은 MCP 서버 조회 생략 @won-openai
- #66553 CLI·TUI 시작 테스트 안정화 @dylan-hurd-oai
- #66555 대화 전환 시 실시간 TUI 스레드 뷰 유지 @bc-openai
- #66558 Cloud 선택기용 계정 플러그인 카탈로그 추가 @bc-openai
- #66559 Codex TUI 제출·불러오기 시 플러그인 멘션 보존 @bc-openai
- #66562 TUI Vim 모드에서 숫자 카운트 지원 @bc-openai
- #66565 사이드 채팅에서 실시간 TUI 스레드 뷰 유지 @bc-openai
- #66567 Codex Cloud 에서 설치된 플러그인 멘션 활성화 @bc-openai
- #66576 워커 재개 시 샌드박스 메타데이터 보호 유지 @viyatb-oai
- #66580 Code Mode 에서 현재 시각 도구 탐색 지연 @dylan-hurd-oai
- #66586 Command Center 전환 시 실시간 TUI 작업 뷰 유지 @bc-openai
- #66588 Vim 노멀 모드에 `P`, `X`, `S` 바인딩 추가 @bc-openai
- #66589 Cloud `/plugins` 에 설치된 ChatGPT 플러그인 표시 @bc-openai
- #66597 턴 메타데이터에 steering 입력과 첨부 파일 포함 @btraut-openai
- #66599 TUI 에서 뷰 전환 시 실시간 Cloud 스레드 재사용 @bc-openai
- #66604 프로젝트 지침 로딩에 시간 초과 전 5분 부여 @jif-oai
