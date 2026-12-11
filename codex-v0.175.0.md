# Codex CLI v0.175.0

> 배포일: 2026-12-09
> 작성일: 2026-12-11

---

# 요약본

## 신기능 (6건)
- **`codex exec --cloud`로 Cloud 작업 실행** — 스크립트에서 Cloud 작업을 실행한다. 기존 Cloud 스레드를 이어서 실행할 수 있고, 결과를 JSON 스트림으로 받는다.
  - 비대화형 Cloud 실행은 이제 이 방식으로만 한다. 기존 `codex cloud`·`codex apply`는 제거됐다.
- **`/diff`가 worktree 전체를 표시** — 하위 디렉터리에서 실행해도 worktree 전체의 staged·unstaged·untracked 변경을 모두 보여준다.
- **`tui.max_conversation_width` 설정 추가** — `config.toml`에서 대화 영역과 프롬프트 입력창의 최대 너비를 정한다. 넓은 터미널에서 줄이 지나치게 길어지지 않는다.
- **Unicode 키보드 단축키 지원** — 단축키에 Unicode 문자를 지정할 수 있다. 단축키 안내에서 수정자 키 조합과 동작 이름을 함께 보여준다.
- **`/status`에 사용자 지정 모델 제공자의 rate limit 표시** — 사용자 지정 제공자가 보고한 사용량 한도를 `/status`에서 확인한다.
- **Agent Plugins에서 hook 선언** — `plugin.json`에 hook을 선언할 수 있다. 실행 전에 기존 hook 승인 절차를 그대로 거친다.

## 개선/수정 (10건)
- **이미지 처리 중 TUI 멈춤 해결** — 이미지 미리보기를 불러올 때와 WSL에서 Windows 클립보드 이미지를 붙여넣을 때도 TUI가 계속 반응한다.
- **비ASCII 키보드 배열의 Ctrl+C·Ctrl+D 복구** — 지원 터미널에서 다시 정상 동작한다.
- **`--add-dir` 디렉터리 유지** — 로컬 대화를 시작할 때 `--add-dir`로 넘긴 디렉터리가 사라지지 않는다. 다른 클라이언트에서 바꾼 workspace 설정도 반영한다.
- **`--approve-for-me` 적용 범위 축소** — 처음 시작한 대화에만 적용된다. `/new`나 `/resume`으로 연 대화에는 넘어가지 않는다.
- **Unix에서 `codex exec` 중단 가능** — 출력 파이프가 막혀 있어도 로컬 `codex exec` 실행을 중단할 수 있다.
- **터미널 색상 갱신** — 테마를 바꿨을 때, 터미널 포커스가 돌아왔을 때, 외부 편집기에서 돌아왔을 때 색상을 새로 적용한다.
- **app-server API 문서 보강** — assistant 텍스트 스트리밍과 제공자별 지출 한도 조회 방법을 문서화했다.
- **SSH 터널용 WebSocket transport 안내 추가** — HTTP `CONNECT`가 막힌 네트워크에서 WebSocket transport를 고르는 방법을 문서화했다.
- **`-c`·`--config` 지원 중단 예정** — 기존 설정 키에만 쓸 수 있도록 제한했다. 다른 설정은 전용 플래그나 `config.toml`로 지정한다.
- **`codex cloud`·`codex apply` 제거** — 비대화형 Cloud 실행에는 `codex exec --cloud`를 쓴다.

## 이번 버전의 핵심 키워드
**"Cloud 실행을 `codex exec --cloud`로 통일"** — 구형 Cloud 명령과 `--config`를 정리하고 실행 경로를 하나로 모았다. 여기에 TUI 반응성과 키보드 입력 문제를 함께 고쳤다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.175.0 · 2026-12-09

## 신기능

- `codex exec --cloud`로 스크립트에서 Cloud 작업을 실행하고, 기존 Cloud 스레드를 이어서 실행하며, 결과를 JSON 스트림으로 받는다. (#65586)
- `/diff`가 하위 디렉터리에서 실행해도 worktree 전체의 staged·unstaged·untracked 변경을 표시한다. (#65094, #65211)
- `config.toml`에 `tui.max_conversation_width`를 설정하면 넓은 터미널에서 대화 영역과 프롬프트 입력창의 너비를 제한한다. (#65216)
- Unicode 키보드 단축키를 설정한다. 단축키 안내에서 수정자 키 조합과 동작 이름을 확인한다. (#65112, #65176)
- 사용자 지정 모델 제공자가 보고한 rate limit을 `/status`에서 확인한다. (#65091)
- Agent Plugins가 기존 hook 승인 절차를 거쳐 `plugin.json`에 hook을 선언할 수 있다. (#65316)

## 버그 수정

- 이미지 미리보기를 불러오거나 WSL에서 Windows 클립보드 이미지를 붙여넣는 동안에도 TUI가 반응한다. (#65079, #65083, #65362)
- 지원 터미널의 비ASCII 키보드 배열에서 Ctrl+C·Ctrl+D가 다시 동작한다. (#65162)
- 로컬 대화를 시작할 때 `--add-dir`로 넘긴 디렉터리를 유지하고, 다른 클라이언트에서 바꾼 workspace 설정을 반영한다. (#65084, #65087)
- `--approve-for-me`가 `/new`나 `/resume`으로 연 이후 대화로 넘어가지 않는다. (#65563)
- Unix에서 출력 파이프가 막혀 있어도 로컬 `codex exec` 실행을 중단할 수 있다. (#65099)
- 테마를 바꿨을 때, 포커스가 돌아왔을 때, 외부 편집기에서 돌아왔을 때 터미널 색상을 갱신한다. (#65221, #65238)

## 문서

- app-server API로 assistant 텍스트를 스트리밍하는 방법과 제공자별 지출 한도를 읽는 방법을 문서화했다. (#65167, #65193)
- HTTP `CONNECT`를 막는 네트워크에서 SSH 터널에 WebSocket transport를 고르는 방법을 설명한다. (#65212)

## 기타 작업

- `-c`·`--config`를 지원 중단 예정으로 바꾸고 기존 설정 키에만 쓸 수 있게 제한했다. 다른 설정은 전용 플래그나 `config.toml`을 쓴다. (#65357)
- 기존 `codex cloud`·`codex apply` 명령을 제거했다. 비대화형 Cloud 실행에는 `codex exec --cloud`를 쓴다. (#65173, #65586)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.174.0...rust-v0.175.0

- #65066 로그인 자격 증명을 교체하기 전에 config server 정책을 검증 @vishnu-oai
- #65067 tool contributor별 단계 준비 과정을 trace로 기록 @wiltzius-openai
- #65069 파일시스템 sandbox 경로 검사의 반복 작업 감소 @dkovalenko-oai
- #65070 승인된 대상으로 OTLP HTTP export 허용 @karlr-openai
- #65071 Guardian context 예산에 더 큰 텍스트 항목 허용 @felixxia-oai
- #65076 V3 worker가 `send_message`로 결과를 보고하도록 요구 @jif-oai
- #65077 가로챈 `apply_patch` 명령에도 patch hook 실행 @Aismit
- #65079 TUI 이미지 미리보기를 백그라운드에서 불러오고 큰 JPEG을 축소 @fcoury-oai
- #65083 WSL에서 이미지를 붙여넣는 동안 TUI 반응성 유지 @fcoury-oai
- #65084 TUI가 turn을 시작할 때 스레드에서 선택한 workspace 유지 @etraut-openai
- #65086 프로젝트 없이 TUI를 시작할 때 세분화된 승인 기본값 수정 @etraut-openai
- #65087 로컬 TUI 스레드를 시작할 때 `--add-dir` 유지 @etraut-openai
- #65091 `/status`에 사용자 지정 제공자의 rate limit 표시 @etraut-openai
- #65092 `/model --speed`에 모델별 속도 적용 @etraut-openai
- #65093 파이프로 연결된 설치 프로그램에서 실행할 때 Codex 키보드 입력 수정 @etraut-openai
- #65094 하위 디렉터리에서도 `/diff`가 worktree 전체를 대상으로 하도록 변경 @etraut-openai
- #65099 출력이 막혀도 로컬 `codex exec`를 중단할 수 있게 변경 @etraut-openai
- #65101 원격 MCP 설정 읽기를 capability 탐색과 병렬로 실행 @bromano-oai
- #65103 공유 백그라운드 서버에서 `--search` 지원 @etraut-openai
- #65105 시작 시 prewarm을 첫 turn의 OpenTelemetry trace에 연결 @wiltzius-openai
- #65106 app-server 시작 클라이언트 간 runtime 등록 공유 @iceweasel-oai
- #65107 키보드·마우스 입력에서 composer 복사 처리를 공통화 @fcoury-oai
- #65108 TUI 백그라운드 작업을 시작한 app server에 묶어 둠 @bc-openai
- #65109 fork 시작 중 TUI worktree 테스트 안정화 @dylan-hurd-oai
- #65110 원격 모델 카탈로그 ETag 힌트 결과 집계 @aakash-oai
- #65111 fork를 만들 때 마지막으로 상속한 turn ID 전달 @owenlin0
- #65112 TUI 단축키 안내에 수정자 키 레이어와 동작 이름 표시 @bc-openai
- #65113 RPC 지연 테스트에서 reader 취소를 기다림 @owenlin0
- #65114 Noise relay handshake 실패를 재시도 가능한 연결 끊김으로 처리 @kchainani-oai
- #65115 exec server에 다중화 stdio transport 추가 @hesham-oai
- #65117 OAuth gateway에서 기본 인증 유지 @shuo-openai
- #65118 초기 환경 context에 host subagent 목록 포함 @wemmanuel-oai
- #65119 MCP HTTP 헤더 helper에 로컬 runtime 요구 @ostrowr
- #65120 MCP runtime 갱신 사유 기록 @won-openai
- #65123 모델 카탈로그 조회와 HTTP GET 시도 측정 @aakash-oai
- #65126 Codex TUI에서 작업 여는 진행 상황을 인라인으로 표시 @imac-oai
- #65127 오래된 GitHub release asset 리다이렉트 회피 @imac-oai
- #65128 compaction 중 활성 입력 context 순서 유지 @dylan-hurd-oai
- #65130 계정 skill과 Cloud 호환 plugin 설치 목록 표시 @bc-openai
- #65134 CLI config 플래그 확장을 한곳으로 통합 @bc-openai
- #65135 Codex 클라이언트 전반의 response 요청 ID 표준화 @anp-oai
- #65140 등록된 환경 ID에 세션 범위 별칭 추가 @anp-oai
- #65142 `codex doctor`에 workload identity 인증 보고 @ALVINF-OAI
- #65145 workload identity 로그인 중 TLS 실패를 드러냄 @ALVINF-OAI
- #65146 prediction fork에서 지연된 tool 선언 유지 @charliemarsh-oai
- #65154 TUI 재연결 복구를 영향받은 backend로 한정 @bc-openai
- #65156 transcript overlay의 상호작용 검사를 탐색 footer에 재사용 @fcoury-oai
- #65157 관리형 gateway 추론에 탐색된 OAuth 재사용 @arnavpatidar-OAI
- #65158 WebSocket turn frame을 보내기 전에 workspace Git 상태 갱신 @ningyi-oai
- #65159 늦게 도착한 터미널 색상 응답을 TUI 입력을 삼키지 않고 처리 @fcoury-oai
- #65162 비ASCII 키보드 배열에서 TUI Ctrl+C·Ctrl+D 수정 @fcoury-oai
- #65164 호스팅 TUI 스레드 탐색을 originator 기준으로 필터링 @bc-openai
- #65167 `thread/sample`에서 임시 텍스트 스트리밍 @dylan-hurd-oai
- #65168 사용자 지정 모델 제공자의 월간 지출 조회 추가 @alexsong-oai
- #65173 `codex cloud`·`codex apply` 명령 제거 @yansenzhou-oai
- #65176 TUI 키 바인딩에 Unicode 문자 지원 @fcoury-oai
- #65183 인증된 Responses 요청에 설치 ID 헤더 전송 @tejsudha-openai
- #65184 Amazon Bedrock에서 번들 tool capability 상속 @abhinav-oai
- #65185 Amazon Bedrock Runtime 프로필에 Responses Lite 활성화 @abhinav-oai
- #65186 Cloud 음성 signaling 추가 및 realtime 진단 정보 보호 @bc-openai
- #65188 관리형 gateway용 OAuth 설정 확장 @arnavpatidar-OAI
- #65190 TUI backend 간 스레드 식별 정보 검증 @bc-openai
- #65193 app-server 계정 rate limit에 gateway 지출 노출 @alexsong-oai
- #65200 config server OAuth 탐색에 client ID 요구 @arnavpatidar-OAI
- #65211 `/diff`에 staged 변경 표시 @etraut-openai
- #65212 OAuth SSH 터널에 WebSocket 대체 경로 추가 @apanasenko-oai
- #65216 TUI 대화 최대 너비 설정 추가 @charlie-openai
- #65218 환경 context에 모델용 ID 지원 @anp-oai
- #65221 외부 편집기에서 돌아온 뒤 TUI 터미널 색상 갱신 @fcoury-oai
- #65223 혼합 Code Mode에서 exec 전용 tool 설명 @jif-oai
- #65234 로컬 제공자 설정을 `codex-core`에서 분리 @jif-oai
- #65236 조건에 맞는 OpenAI 세션의 기본값을 자동 승인 검토로 설정 @jif-oai
- #65237 대상 스레드 설정에서 승인 reviewer 결정 @jif-oai
- #65238 터미널 테마 변경·포커스 복귀 시 TUI 색상 갱신 @fcoury-oai
- #65241 스레드 시작 시 Git attribution 정책 미리 가져오기 @dkovalenko-oai
- #65244 Guardian v2 soft reset에 보고된 token 사용량 사용 @jif-oai
- #65254 MCP callback trace를 Guardian 검토까지 이어서 기록 @bromano-oai
- #65262 권한·skill 기록 테스트에서 시계 고정 @jif-oai
- #65276 Guardian 실패 보고를 검토 ID·응답 ID와 연결 @jif-oai
- #65287 V1 multi-agent tool에서 세션 소유권 강제 @ioanbudea-OAI
- #65297 스레드 메시지 대기열 추가용 요청 타입 도입 @toml-openai
- #65299 transcript 프로필이 바뀌면 Guardian 분류기 기록 재구성 @jif-oai
- #65311 Computer Use 정리 알림을 turn metadata로 한정 @malsamiri-oai
- #65312 Guardian token 사용량을 요청한 turn에 기록 @sdcoffey
- #65313 Guardian 검토 보고에 입력 잘림 기록 @jif-oai
- #65315 수락된 steer 요청을 활성 turn span에 연결 @bromano-oai
- #65316 Agent Plugins에서 명시적으로 선언한 hook 지원 @tsarlandie-oai
- #65317 로그인 상태에 workload identity 계정 정보 표시 @ALVINF-OAI
- #65318 대규모 신규 검토 후 Guardian v2 비동기 기록 재사용 @jif-oai
- #65319 history·notes tool schema에 페이지네이션 커서 노출 @euroelessar
- #65323 Guardian이 topic channel 이름을 재사용하도록 안내 @felixxia-oai
- #65324 Guardian evidence channel에 누적 요약 유지 @felixxia-oai
- #65325 Guardian context에서 host가 선택한 MCP handoff 인식 @rhan-oai
- #65328 재시도 간 연결된 Guardian reviewer 세션 유지 @felixxia-oai
- #65330 설치 telemetry에 원격 plugin 아카이브 검증 결과 보고 @aionescu-oai
- #65332 로컬 스레드 읽기와 rollout metadata 해석 단순화 @ioanbudea-OAI
- #65335 첫 구독 시 Guardian channel 요약 반환 @felixxia-oai
- #65340 유지되는 TUI 대화 상태를 `BackendThreads`로 통합 @bc-openai
- #65341 turn이 sleep 상태로 들어가면 turn 중단 표시 생략 @owenlin0
- #65343 MCP 갱신을 executor capability 탐색과 병렬로 실행 @dkovalenko-oai
- #65348 대화 범위 MCP tool 승인 지원 @dermanyang-oai
- #65351 너무 큰 Guardian inbox 게시물을 잘린 evidence로 전달 @felixxia-oai
- #65352 Guardian evidence를 직렬화된 JSON 크기 기준으로 자름 @felixxia-oai
- #65353 관리형 로컬 Codex 정책을 클라이언트에 노출 @willwang-openai
- #65355 `--strict-config` 거부 예시로 `mcp` 사용 @yansenzhou-oai
- #65356 turn 분석에 제공자 오류 세부 사유 기록 @yuhan-oai
- #65357 `--config` 지원 중단 예정 처리 및 기존 키로 제한 @bc-openai
- #65359 로컬 하위 agent에 부모를 고려한 스레드 ID 할당 허용 @neerajrj-oai
- #65362 WSL 터미널의 클립보드 이미지 붙여넣기 수정 @fcoury-oai
- #65364 스레드 전환 시 초기 Cloud 기록을 병렬로 불러오기 @bc-openai
- #65367 Windows TUI에서 bracketed paste 활성화 @fcoury-oai
- #65368 선택 활성화형 TUI 목록 필터에서 Vim 편집 지원 @fcoury-oai
- #65369 대기열 처리·복구 과정에서 클라이언트 turn ID 유지 @toml-openai
- #65370 MCP tool 수명주기 hook에 realtime 입력 출처 노출 @dominicklim
- #65371 pets와 사용자 지정 pet 생성용 feature flag 추가 @willwang-openai
- #65374 route rate limit 테스트에서 `x-request-id` 사용 @felixxia-oai
- #65376 처음 일치한 assistant 텍스트 milestone을 게시 시점에 보고 @akak-oai
- #65401 비동기 사용자 메시지에 모델 카탈로그 override 허용 @rhan-oai
- #65403 첫 sampling 전 world-state contributor 지연 시간 추적 @wiltzius-openai
- #65406 공유 백그라운드 서버에서 `--oss` 지원 @etraut-openai
- #65410 TUI runtime override를 backend별로 한정 @bc-openai
- #65420 rollout trace에 수락된 assistant 출력 metadata 유지 @maxj-oai
- #65434 다중 환경 turn에서 tool 대상 명시 요구 @anp-oai
- #65438 worker·fork 간 모델용 ID 별칭 유지 @anp-oai
- #65463 관리형 권한 프로필 테스트의 준비 코드 공유 @jif-oai
- #65469 권한 프로필 loader 테스트에서 ConfigFixture 재사용 @jif-oai
- #65472 Bazel core 라이브러리 소스에서 config fixture 제외 @jif-oai
- #65473 백그라운드 compaction에서 스레드 자동 compaction 설정 준수 @jif-oai
- #65479 Guardian v3 인가 판단 근거를 원래 지시에 둠 @felixxia-oai
- #65483 TUI 설정 파싱 테스트를 `codex-config`로 이동 @jif-oai
- #65484 `ConfigToml` 파싱 테스트를 `codex-config`로 이동 @jif-oai
- #65486 MCP·권한 프로필 TOML 테스트를 `codex-config`로 이동 @jif-oai
- #65488 설정 진단 테스트를 `codex-config`로 이동 @jif-oai
- #65492 관리형 요구사항 단위 테스트를 codex-config로 이동 @jif-oai
- #65493 `CodexThread`에 시작 시 tool 허용 목록 노출 @jif-oai
- #65494 설정 layer 우선순위 테스트를 `codex-config`로 이동 @jif-oai
- #65496 macOS 관리형 환경설정 loader 테스트를 `codex-config`로 이동 @jif-oai
- #65498 Cloud 설정 layer 테스트를 `codex-config`로 이동 @jif-oai
- #65499 설정 layer 선택·탐색 테스트를 codex-config로 이동 @jif-oai
- #65500 프로젝트 신뢰 테스트를 config loader로 이동 @jif-oai
- #65505 worktree hook 테스트를 config loader crate로 이동 @jif-oai
- #65510 설정 layer loader 테스트 준비 코드 중복 제거 @jif-oai
- #65511 core 설정 테스트를 목적별 모듈로 분리 @jif-oai
- #65514 core 설정 테스트를 동작 기준으로 묶음 @jif-oai
- #65517 `codex-config`의 설정 테스트를 동작 기준으로 정리 @jif-oai
- #65518 TypeScript turn 실패 테스트에서 Codex CLI 종료를 기다림 @jif-oai
- #65520 너무 긴 Guardian channel 설명 자름 @felixxia-oai
- #65522 Guardian 정리 작업에서 라우팅되지 않은 channel 설명 무시 @felixxia-oai
- #65527 Guardian 라우팅에서 중복 channel 설명 중 마지막 것 유지 @felixxia-oai
- #65531 reviewer compaction에서 guardian 기록 checkpoint 건너뜀 @swastik-oai
- #65533 요구사항·TUI 설정 테스트 fixture 단순화 @jif-oai
- #65540 core 테스트 간 기본 설정 loader 공유 @jif-oai
- #65544 agent·MCP 설정 테스트 중복 제거 @jif-oai
- #65545 권한 프로필 테스트 준비 코드 단순화 @jif-oai
- #65550 관리형 설정 테스트의 준비 코드 중복 제거 @jif-oai
- #65551 사용자 지정 모드 힌트와 함께 호스팅 multi-agent skill 안내 유지 @rhan-oai
- #65552 web search·service tier 설정 테스트를 매개변수화 @jif-oai
- #65554 네트워크 권한 설정 테스트 통합 @jif-oai
- #65555 공유 fixture로 MCP 설정 테스트 단순화 @jif-oai
- #65560 일치하는 direct Apps tool이 시작되면 turn milestone 발생 @akak-oai
- #65561 keymap·notice 설정 편집 테스트 통합 @jif-oai
- #65562 설정 layer 테스트 통합 @jif-oai
- #65563 `--approve-for-me`를 처음 대화로 한정 @etraut-openai
- #65564 Code Mode tool 카탈로그 형식을 모델별로 override 허용 @adaley-openai
- #65569 reviewer fork에서 Guardian 기록 checkpoint 건너뜀 @swastik-oai
- #65570 turn 분석에 요청 인가 거부 기록 @yuhan-oai
- #65571 turn별 web search metadata 캐싱 기반 마련 @btraut-openai
- #65572 첫 WebSocket 재시도 대기가 길면 표시 @gpeal
- #65575 agent 설정 테스트 중복 제거 @jif-oai
- #65577 동기 Guardian 검토에서 MCP 계획 동작 수 상한 설정 @ioanbudea-OAI
- #65578 기존 CLI 설정 override 사용 현황 추적 @bc-openai
- #65580 입력 변경 시 사용자 지정 status line 갱신 및 읽기 재시도 @joesavona
- #65585 Guardian V2 WebSocket mock에서 늦게 온 중단 무시 @jif-oai
- #65586 `codex exec`에서 비대화형 Cloud 실행 지원 @bc-openai
- #65588 critical path 분석 이벤트 매개변수에 `Clone` derive 적용 @akak-oai
- #65589 이미지 편집에서 여러 환경의 참조 사용 허용 @sayan-oai
- #65590 시작 DA1 응답이 시간 초과되면 종료 시 대기 중인 마우스 보고 비움 @fcoury-oai
- #65591 TUI 사이드바의 파일 미리보기 메시지를 더 명확하게 표시 @fcoury-oai
