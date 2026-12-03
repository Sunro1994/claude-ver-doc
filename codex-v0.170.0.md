# Codex CLI v0.170.0

> 배포일: 2026-11-18
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (3건)
- **TUI 실시간 음성 통화에 WebRTC 연결 협상 추가** — TUI(터미널 화면)에서 실시간 음성 통화를 시작할 때 WebRTC로 연결 조건을 맞춘다.
- **OpenTelemetry HTTP exporter 인증 헤더 자동 갱신** — OTLP HTTP로 내보낼 때 쓰는 인증 헤더를 자동으로 새로 발급받는다. 토큰이 만료돼도 내보내기가 끊기지 않는다.
- **환경이 달라도 같은 이름의 MCP 서버 사용 (실험 기능)** — 이름이 같은 MCP 서버를 환경별로 따로 관리한다. 서로 섞이거나 덮어쓰지 않는다.

## 개선/수정 (7건)
- **큰 WebSocket 요청은 바로 HTTP로 전환** — 크기 한도를 넘는 요청은 불필요한 재시도 없이 곧바로 HTTP로 보낸다. 서버가 알려 준 메시지 크기 한도도 따른다.
- **MCP OAuth 인증 정보 경합 수정** — 취소·로그인·로그아웃이 겹칠 때 오래된 인증 정보가 새 정보를 덮어쓰던 문제를 고쳤다.
- **Cloud 대화 자동 재연결 개선** — 연결이 잠깐 끊긴 유휴 대화를 다시 잇는다. 클라이언트가 재연결해도 복구 중이던 턴(turn)을 유지한다.
- **Windows 안정성 수정** — 파일 교체(atomic write), 샌드박스를 다시 설정할 때 파일 권한 유지, 서비스 권한 오류 뒤 런타임 등록 복구를 고쳤다.
- **샌드박스 제한 유실 수정** — 권한을 바꾸거나 하위 스레드를 만들 때 기존 샌드박스 제한이 사라지던 문제를 고쳤다.
- **검색 결과 정리** — 파일 검색 결과가 중복으로 나오던 문제와, 공백이 들어간 검색어의 스레드 검색 미리보기 문구가 깨지던 문제를 고쳤다.
- **샌드박스 문서 갱신** — 권한 프로필(permission profile)과 파일시스템 규칙을 설명하도록 문서를 고쳤다.

## 이번 버전의 핵심 키워드
**"연결은 끊김 없이, 권한은 새지 않게"** — 네트워크 재연결·인증 갱신을 다듬고, 샌드박스 권한을 권한 프로필 하나로 맞춘 안정화 릴리스다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.170.0 · 2026-11-18

## 신기능
- TUI 실시간 음성 통화에 WebRTC 협상을 추가했다. (#61172)
- OpenTelemetry HTTP exporter에 자동 갱신되는 인증 헤더를 추가했다. (#61028)
- 환경이 달라도 같은 이름의 MCP 서버를 쓸 수 있도록 실험 기능으로 지원한다. (#60905)

## 버그 수정
- 크기가 큰 WebSocket 요청은 불필요한 재시도 없이 HTTP로 전환한다. (#60840, #60841)
- 취소·로그인·로그아웃 중 발생하던 MCP OAuth 인증 정보 경합을 고쳤다. (#60849, #60981)
- Cloud 대화의 자동 재연결을 개선했고, 클라이언트가 재연결할 때 진행 중인 복구 턴을 유지한다. (#60969, #61014)
- Windows 파일 교체, 샌드박스 권한 유지, 런타임 등록 복구를 고쳤다. (#60872, #60943, #60944)
- 권한 변경과 하위 스레드에서 기존 샌드박스 제한이 사라지던 문제를 고쳤다. (#60936, #61134)
- 중복 파일 검색 결과를 없앴고, 공백이 들어간 검색어의 스레드 검색 미리보기를 고쳤다. (#60845, #60846)

## 문서
- 권한 프로필과 파일시스템 규칙을 설명하도록 샌드박스 문서를 갱신했다. (#61133)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.169.0...rust-v0.170.0

- #60770 history·notes 도구 스키마를 타입 지정 요청에서 생성 @euroelessar
- #60771 저장된 히스토리에 모델용 ID 할당 보존 @euroelessar
- #60773 서브에이전트 턴마다 저장된 Daybreak 선택 해석 @sayan-oai
- #60784 동기 Guardian 리뷰어 선택 로직 일원화 @felixxia-oai
- #60839 rollout 재생 시 유지된 assistant 수정본 보존 @euroelessar
- #60840 크기가 큰 WebSocket 요청은 즉시 HTTP로 전환 @charliemarsh-oai
- #60841 서버가 알린 WebSocket 메시지 크기 한도 준수 @charliemarsh-oai
- #60842 제목 생성이 실패해도 TUI 스레드 제목이 유지되도록 보강 @etraut-openai
- #60845 겹치는 루트에서 나온 파일 검색 결과 중복 제거 @etraut-openai
- #60846 공백이 들어간 검색어의 스레드 검색 미리보기 수정 @etraut-openai
- #60848 GCP에서 증분 도구 선언을 기본으로 활성화 @akira-oai
- #60849 오래된 인증 정보 쓰기로부터 MCP OAuth 저장 보호 @mzeng-openai
- #60871 in-process 초기화 handshake 완료까지 대기 @goodman-oai
- #60872 Windows atomic write 수정 및 빌드 관리 갱신 @zm-oai
- #60882 취소 타이밍 테스트의 tracing 안정화 @bc-openai
- #60897 이슈 라벨 제안에 Responses API 사용 @GrantBirki
- #60898 루트 메타데이터 테스트 fixture에 번들 bubblewrap 포함 @sayan-oai
- #60904 답변 표시 지침에 버전을 붙이고 지원하지 않는 payload 제한 @psachdeva-oai
- #60905 환경이 달라도 같은 이름의 MCP 서버를 분리 유지 @sayan-oai
- #60914 선택된 Code Mode exec 결과에 Guardian 컨텍스트 예산 확보 @felixxia-oai
- #60929 backend 전환 시 Command Center 작업 소유권 유지 @bc-openai
- #60936 TUI 권한 변환에서 레거시 샌드박스 템플릿 유지 @ioanbudea-OAI
- #60942 재생·compaction 중 스레드 로컬 모델 ID 상태 유지 @euroelessar
- #60943 Windows 샌드박스 설정을 반복해도 파일 권한 유지 @zm-oai
- #60944 서비스 권한 오류 뒤 Windows 런타임 등록 재조정 @zm-oai
- #60948 사용자 확인 응답에 생체 인증 종류 포함 @bdavis-oai
- #60962 단축키 오버레이 바인딩 생성 리팩터링 @bc-openai
- #60964 요청 전에 이슈 라벨러의 API 키 검증 @GrantBirki
- #60969 일시적 스트림 끊김 뒤 유휴 Cloud 대화 재연결 @bc-openai
- #60972 모델 상태줄의 service tier 이름을 소문자로 표시 @bc-openai
- #60977 요청에 할당된 response item ID 유지 @euroelessar
- #60981 반응형 MCP OAuth 갱신을 취소에 안전하게 수정 @mzeng-openai
- #61014 클라이언트 재연결 시 진행 중인 복구 턴 유지 @apanasenko-oai
- #61017 reasoning 재생 제거 지표 기록 @akira-oai
- #61018 HTTP 헤더 helper 실행을 공용 crate로 분리 @abhinav-oai
- #61028 OTLP HTTP exporter에 갱신 가능한 헤더 추가 @abhinav-oai
- #61129 비큐레이션 플러그인 캐시 갱신 단순화 @smurching-oai
- #61133 샌드박스 테스트와 문서에 권한 프로필 사용 @ioanbudea-OAI
- #61134 세션 설정 승인 단계에서 권한 변경 정규화 @ioanbudea-OAI
- #61136 resume 샌드박스 override를 권한 프로필 라벨로 비교 @ioanbudea-OAI
- #61138 파일시스템 helper 샌드박스 준비 로직 일원화 @viyatb-oai
- #61141 포커스가 없는 채팅 창에서도 여러 줄 상태줄 유지 @fcoury-oai
- #61144 `Config`에서 레거시 샌드박스 정책 setter 제거 @ioanbudea-OAI
- #61153 프록시 HTTP 503 응답에 대한 code-mode 세션 승인 재시도 수정 @seanh-oai
- #61156 DNSSEC 비활성 상태에서 Hickory DNSSEC 권고 무시 @swastik-oai
- #61163 직접 리뷰에 Guardian 리뷰어 히스토리 재사용 @swastik-oai
- #61167 패널 중심으로 TUI 사이드바 레이아웃·포커스 처리 리팩터링 @fcoury-oai
- #61172 TUI에서 실시간 음성 통화 협상 @zahan-oai
