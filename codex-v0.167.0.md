# Codex CLI v0.167.0

> 배포일: 2026-11-06
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (6건)
- **에이전트 커맨드 센터** — `codex agents --no-daemon` 으로 백그라운드 데몬 없이 에이전트 커맨드 센터를 연다. 커맨드 센터와 세션 선택기에서 아직 확인하지 않은 결과가 표시된다.
- **백엔드 간 세션 전환** — 터미널 세션 선택기에서 연결된 백엔드를 바꿀 수 있다. 바꿔도 작성 중인 초안은 남는다.
- **로컬 이미지 미리보기** — 지원 터미널에서는 입력창에 첨부한 로컬 이미지를 썸네일로 보여 준다. 대화 기록에 나온 이미지 경로를 클릭하면 그 이미지를 연다.
- **로그인 방식 메뉴 정리 + Vertex AI 설정 마법사** — API 키와 클라우드 제공자 로그인은 "Sign in another way" 하위 메뉴로 옮겨졌다.
  - `gcp_setup_wizard` 를 켜면 Google Cloud Vertex AI 를 ADC(Application Default Credentials) 또는 자격 증명 파일로 설정할 수 있다.
- **시스템 프록시 사용(실험)** — `/experimental` 에서 macOS·Windows 시스템 프록시 설정을 따르도록 켤 수 있다.
- **승인 중 패치 펼쳐 보기** — 승인 프롬프트가 떠 있는 동안 대화 기록 안에서 패치 내용을 바로 펼쳐 볼 수 있다.

## 개선/수정 (10건)
- **모델 제공자 변경 후에도 저장된 대화 유지** — 제공자를 바꿔도 저장된 대화가 목록에 남는다. 이어서 할 수 없는 대화는 기록을 읽고, 수정 가능한 프롬프트로 만들어 새 대화에서 이어 간다.
- **`Ctrl+L` 동작 변경** — 터미널 화면만 지운다. 이전 메시지는 `Ctrl+T` 로 다시 볼 수 있다.
- **앞쪽 `!` 처리 수정** — 글자를 지우다가 맨 앞에 `!` 가 남아도 셸 명령으로 바뀌지 않고 일반 채팅 초안으로 남는다.
- **네트워크 승인 프롬프트 정리** — 요청이 끝나면 승인 프롬프트도 닫힌다. 같은 엔드포인트에 동시에 요청이 오면 승인 프롬프트를 하나씩 띄운다.
- **realtime V3 대화 기록 저장** — 긴 음성 대화에서 대화 기록이 길어지는 동안 끝난 발화를 차례로 채팅 기록에 저장한다.
- **자동 컨텍스트 압축 계산 보정** — 실패한 응답에서 남은 출력과 토큰 사용량 정보가 없는 응답도 압축 시점 계산에 넣는다.
- **app-server README 보강** — `[permissions.network]` 아래의 관리형 네트워크 제한과, 매번 사람이 새로 승인해야 하는 `prompt-user` 명령 규칙을 설명한다.
- **`openai-docs` 스킬 개선** — 지원 종료된 모델에서 옮겨 갈 때 문서에 나온 대체 모델을 추천한다.
- **DotSlash 매니페스트 정리** — 릴리스와 함께 배포되는 Cargo 패키지를 가리키도록 바뀌었다.
- **Linux musl 메모리 절감** — 메모리 할당기(jemalloc)의 arena 수를 줄였다. 대화를 내린 뒤 유휴 메모리 사용량이 줄어든다.

## 이번 버전의 핵심 키워드
**"여러 세션 · 여러 백엔드를 한 터미널에서"** — 커맨드 센터와 세션 선택기가 읽지 않은 결과를 표시하고, 백엔드·제공자를 바꿔도 대화와 초안이 끊기지 않는다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.167.0 · 2026-11-06

## 새 기능

- `codex agents --no-daemon` 으로 에이전트 커맨드 센터를 연다. 커맨드 센터와 세션 선택기에 읽지 않은 결과가 표시된다 (#58238, #58239, #58263, #58264).
- 터미널 세션 선택기에서 연결된 백엔드를 전환한다. 전환해도 초안이 유지된다 (#58280, #58457).
- 지원 터미널에서 입력 중 로컬 이미지 첨부를 미리 보고, 대화 기록의 클릭 가능한 경로로 열람한 로컬 이미지를 연다 (#58261, #58446).
- API 키와 클라우드 제공자 옵션은 "Sign in another way" 아래에 있다. `gcp_setup_wizard` 를 켜면 Application Default Credentials 또는 자격 증명 파일로 Google Cloud Vertex AI 를 설정할 수 있다 (#57857, #58427).
- `/experimental` 에서 macOS 또는 Windows 시스템 프록시 설정 사용을 선택할 수 있다 (#58157).
- 승인 프롬프트가 열려 있는 동안 대화 기록에서 패치 세부 내용을 바로 펼칠 수 있다 (#58281).

## 버그 수정

- 모델 제공자를 바꾼 뒤에도 저장된 대화가 보인다. 대화를 이어갈 수 없으면 기록을 읽고, 새 대화에서 이어갈 수정 가능한 프롬프트를 준비할 수 있다 (#58202).
- `Ctrl+L` 은 터미널 화면을 지우되, 이전 메시지는 `Ctrl+T` 로 계속 볼 수 있다 (#58266).
- 텍스트를 지워 맨 앞의 `!` 가 드러나도 채팅 모드에서 일반 초안으로 유지된다 (#58412).
- 네트워크 승인 프롬프트는 요청이 끝나면 닫힌다. 같은 엔드포인트로의 동시 요청은 하나씩 승인을 묻는다 (#58350, #58351).
- 긴 realtime V3 대화에서 기록이 늘어나는 동안 완료된 발화를 채팅 기록에 저장한다 (#58221).
- 자동 컨텍스트 압축이 실패한 응답에서 남은 출력과 토큰 사용량 데이터가 없는 응답을 반영한다 (#58404).

## 문서

- app-server README 가 `[permissions.network]` 아래의 관리형 네트워크 제약과, 새로운 사람 승인을 요구하는 `prompt-user` 명령 규칙을 다룬다 (#58045, #58182).
- `openai-docs` 스킬이 지원 종료 모델에서 옮겨 갈 때 문서화된 대체 모델을 추천한다 (#58134).

## 기타 작업

- DotSlash 매니페스트가 릴리스와 함께 배포되는 Cargo 패키지를 참조한다 (#58717, #58757).
- Linux musl 빌드는 대화 언로드 후 유휴 메모리를 줄이기 위해 더 적은 할당기 arena 를 쓴다 (#58399).

## 변경 로그

전체 변경 로그: https://github.com/openai/codex/compare/rust-v0.166.0...rust-v0.167.0

- #57848 Code Mode 의 출력 수집·렌더링에 크기 상한을 둔다 @seanh-oai
- #57850 Code Mode 런타임에 크기 상한이 있는 출력 수집을 연결한다 @seanh-oai
- #57855 설치된 플러그인에서 TUI 플러그인 멘션을 불러온다 @zamoshchin-openai
- #57857 TUI 온보딩에 Google Cloud Vertex AI 설정을 추가한다 @alexsong-oai
- #57859 제공자 OAuth 로그인 시간 제한을 10분으로 늘린다 @smurching-oai
- #57861 호스팅된 Apps 에서는 리소스 템플릿 탐색을 건너뛴다 @khong-oai
- #57862 여러 백엔드에 걸친 resume 선택기 페이지 넘김이 계속 동작하게 한다 @bc-openai
- #57864 Responses Lite 턴 취소 시 upstream 중단을 허용한다 @liame-oai
- #57866 일시적인 환경 시작 실패를 다음 턴에 재시도한다 @pansul47-oai
- #57870 Code Mode 세션에서 서버 측 출력 잘라내기를 켠다 @seanh-oai
- #57876 기본 설정에서 캐시된 런타임 keymap 을 재사용한다 @bc-openai
- #57883 하단 레이아웃·애니메이션을 거쳐도 상태 표시줄 하이퍼링크를 유지한다 @joesavona
- #57970 상태 표시줄용 실험적 UI 트리 렌더러를 추가한다 @joesavona
- #57974 MCP 설정 새로고침 시 세션 플러그인 재정의를 적용한다 @TAFOYA-OAI
- #57978 공유 MCP 연결에 대화별 lease 를 추가한다 @charliemarsh-oai
- #57985 MXC 샌드박스에서 읽기 전용 볼륨 루트 확장을 건너뛴다 @iceweasel-oai
- #58013 rust-clippy 브랜치 이름 변경 후 argument comment lint 테스트를 고친다 @seanh-oai
- #58025 Noise relay 요청 진행에 trace-safe 진단을 추가한다 @apanasenko-oai
- #58028 기록된 exec 호출을 Guardian 이 직접 검토하게 한다 @swastik-oai
- #58034 성공한 SSE delta 로그를 끄는 옵션을 추가한다 @jif-oai
- #58040 Guardian 검토 과정에서 네이티브 도구 호출 증거를 보존한다 @ioanbudea-OAI
- #58045 사람의 새로운 승인이 필요한 관리형 명령 체크포인트를 추가한다 @jif-oai
- #58057 agent host 테스트 fixture 에서 `native_call` 을 초기화한다 @jif-oai
- #58071 Guardian 컨텍스트 전달 토큰 한도를 공유한다 @ioanbudea-OAI
- #58075 적응형 Guardian 검토에 serving assessment 를 사용한다 @jif-oai
- #58083 Bazel 스키마 생성에 전용 바이너리를 쓴다 @jif-oai
- #58091 메모리 추출·통합용 기본 모델을 갱신한다 @jif-oai
- #58110 Windows 전용 libz-sys 의존성에 대해 RUSTSEC-2026-0418 을 무시한다 @swastik-oai
- #58119 주입된 스레드 명령에 실험적 Guardian 검토를 추가한다 @swastik-oai
- #58121 제공자 요청 준비 단계의 인증 검사를 한곳으로 모은다 @sgarg-oai
- #58122 점진적 exec 도구 기능 플래그를 추가한다 @akira-oai
- #58123 Guardian 용 검증된 탄력적 섹션 예산 설정을 추가한다 @ioanbudea-OAI
- #58125 Code Mode 클라이언트에서 협상된 서버 측 잘라내기를 지원한다 @seanh-oai
- #58127 TUI 시작 도움말에서 tooltip 설정을 따른다 @imac-oai
- #58129 자식 저장소를 만들기 전에 subagent 관계를 저장한다 @radai-oai
- #58130 skills 토글 화면에서 붙여넣은 검색어를 지원한다 @xma-oai
- #58134 지원 종료로 인한 모델 이전 시 문서화된 대체 모델을 우선한다 @kkahadze-oai
- #58140 단독 웹 검색을 스레드의 워크스페이스 컨텍스트로 보낸다 @sgarg-oai
- #58144 추가 컨텍스트의 개수·크기·잘라내기 지표를 기록한다 @akira-oai
- #58147 단독 웹 검색 실패를 모델에 돌려준다 @sgarg-oai
- #58157 시스템 프록시 지원을 실험적 설정으로 노출한다 @abhinav-oai
- #58159 code-mode 호스트 출력 잘라내기 기능 플래그를 추가한다 @seanh-oai
- #58161 MCP 승인 메타데이터에 도구 이름과 annotation 힌트를 포함한다 @brisebois-oai
- #58165 원격 플러그인 번들 URL 을 진단 정보에서 뺀다 @mzeng-openai
- #58166 rollout 기록 실패와 완료를 명시적으로 처리한다 @cassirer-openai
- #58168 Windows 에서 MXC deny 경로의 없는 상위 디렉터리를 만든다 @iceweasel-oai
- #58171 취소·트레이싱 테스트를 안정화한다 @aakash-oai
- #58172 replay 중 trace 완료 레코드와 payload UTF-8 을 검증한다 @cassirer-openai
- #58182 `permissions.network` 아래의 관리형 네트워크 요구사항을 지원한다 @viyatb-oai
- #58189 단독 웹 검색에 턴 범위 권한을 사용한다 @sayan-oai
- #58190 제공자가 Cyber 접근 프로그램에 참여할 수 있게 한다 @jamy-OAI
- #58195 구버전 executor 와의 원격 읽기 호환성을 유지한다 @dkovalenko-oai
- #58196 Bazel 릴리스 아티팩트를 필수로 하고 DotSlash 매니페스트를 배포한다 @dkovalenko-oai
- #58198 TOML 설정 역직렬화를 한곳으로 모은다 @dkovalenko-oai
- #58202 모델 제공자가 바뀌어도 대화에 접근할 수 있게 한다 @abhinav-oai
- #58219 gateway OAuth 자격 증명용 파일 기반 저장소를 추가한다 @alexsong-oai
- #58221 realtime V3 기록을 대화 기록에 보존한다 @guinness-oai
- #58237 스레드 보관·삭제 시 관련 없는 곁가지 대화를 보존한다 @etraut-openai
- #58238 내장 세션에서 에이전트 커맨드 센터를 켠다 @etraut-openai
- #58239 내장 모드에서 에이전트 커맨드 센터를 켠다 @etraut-openai
- #58240 내장 app-server 세션에서 TUI 작업 도구를 켠다 @etraut-openai
- #58241 `mio` 를 1.2.0 에서 1.2.4 로 올린다 @euroelessar
- #58251 토큰 교체 중에도 원격 executor 자격 증명을 안전하게 다시 불러온다 @tgrue-openai
- #58260 TUI 입력창 전체에서 `LocalImageAttachment` 를 재사용한다 @etraut-openai
- #58261 TUI 입력창에 로컬 이미지 썸네일을 추가한다 @etraut-openai
- #58263 TUI 커맨드 센터에 읽지 않은 결과를 표시한다 @etraut-openai
- #58264 선택기에 읽지 않은 세션을 표시하고 본 기록은 확인 처리한다 @etraut-openai
- #58266 Ctrl+L 로 터미널을 지워도 대화 기록을 보존한다 @xma-oai
- #58270 Rex 터미널을 인식하고 pets 에 Kitty 그래픽을 켠다 @etraut-openai
- #58280 앱 내 resume 선택기에서 연결된 백엔드를 재사용한다 @bc-openai
- #58281 승인 프롬프트 중 인라인 패치 검토를 허용한다 @etraut-openai
- #58324 토큰 갱신 중 인증 다시 불러오기 실패를 일시적 오류로 처리한다 @jif-oai
- #58341 message-board 도구용 MCP 어댑터를 추가한다 @jif-oai
- #58343 keyring 을 읽을 수 없을 때도 대체 토큰 갱신을 유지한다 @jif-oai
- #58350 요청이 끝나면 네트워크 승인 프롬프트를 정리한다 @charliemarsh-oai
- #58351 수동 네트워크 승인 프롬프트를 엔드포인트별로 하나씩 처리한다 @charliemarsh-oai
- #58352 초기 도구 목록 완료 전에도 Apps 카탈로그 탐색을 허용한다 @bkotsopoulos
- #58355 원격 executor 인증 시간 초과 복구를 고친다 @jif-oai
- #58357 pre-tool-use 훅 처리를 helper 로 분리한다 @swastik-oai
- #58361 런타임 해석 과정에서 모델 메타데이터 출처를 보존한다 @ioanbudea-OAI
- #58368 Guardian 직접 검토 정책 검사 전에 PreToolUse 훅을 적용한다 @swastik-oai
- #58378 에이전트 MCP 메타데이터를 호스트가 고른 플러그인 등록 범위로 한정한다 @rhan-oai
- #58380 스레드 섹션 변경을 연결된 클라이언트에 알린다 @charliemarsh-oai
- #58381 워크스페이스 전환 후 끝나지 않은 새로고침 감지를 고친다 @jif-oai
- #58385 V8 inline typed array 저장 한도를 테스트한다 @fcoury-oai
- #58388 Guardian 컨텍스트에 항목 단위 탄력 할당을 추가한다 @ioanbudea-OAI
- #58390 호스트가 관리하는 자식 시작에 부모 컨텍스트를 노출한다 @rhan-oai
- #58395 MCP 도구 요청에 범위 지정 호스트 메타데이터 훅을 추가한다 @rhan-oai
- #58399 Linux musl 빌드의 jemalloc arena 수를 줄인다 @dkovalenko-oai
- #58403 Windows 외 플랫폼에서 패키지 업데이트를 프로젝트 밖에서 실행한다 @viyatb-oai
- #58404 사용 가능한 usage 가 없는 응답의 컨텍스트 토큰 추정을 고친다 @dkovalenko-oai
- #58405 점진적 모델 변경 안내를 숨기는 옵션을 추가한다 @chetan-oai
- #58406 호스트에서 상속하는 스레드 지침과 실행 정책을 추가한다 @rhan-oai
- #58410 지연 도구 world state 를 기본으로 켠다 @adaley-openai
- #58411 입력을 소비하지 않는 입력 활동 대기를 호스트에 노출한다 @rhan-oai
- #58412 채팅 입력창에서 드러난 맨 앞 `!` 를 글자 그대로 유지한다 @xma-oai
- #58418 기록된 exec 명령 검토를 단순화한다 @swastik-oai
- #58427 다른 로그인 방법을 하위 메뉴로 묶는다 @alexsong-oai
- #58428 플러그인 설정에서 앱 설정을 지원한다 @mzeng-openai
- #58430 오디오 파일 참조를 추가하되 런타임에서 명시적으로 거부한다 @hung-oai
- #58434 오디오 검증 실패를 재시도하지 않는 입력 오류로 처리한다 @hung-oai
- #58436 인라인 시각화에 대화형 컨트롤을 추가하고 스타일을 새로 고친다 @philipp-oai
- #58441 모델 카탈로그 메시지에서 Apps 사용 지침을 보존한다 @goodman-oai
- #58444 탄력 할당 전에 Guardian 컨텍스트 항목 수에 상한을 둔다 @ioanbudea-OAI
- #58446 TUI 에서 열람한 이미지 경로를 클릭할 수 있게 한다 @etraut-openai
- #58454 Guardian 컨텍스트 준비에 탄력적 예산 배분을 추가한다 @ioanbudea-OAI
- #58456 실패한 추론 trace 에 완료되지 않은 응답 출력을 보존한다 @cassirer-openai
- #58457 TUI 에서 백엔드 간 세션 전환을 켠다 @bc-openai
- #58459 Bazel CI 스냅샷 처리와 OTLP 테스트 정리를 강화한다 @imac-oai
- #58713 TUI 세션 시작에서 새 세션 채택 로직을 분리한다 @bc-openai
- #58714 에이전트 센터 작업을 상태 그룹 안에서 최신순으로 정렬한다 @etraut-openai
- #58716 GNU screen 을 거치는 OSC 52 클립보드 전달을 지원한다 @etraut-openai
- #58717 Bazel 검사를 권고용으로 바꾸고 Bazel 릴리스 아티팩트를 일시 중단한다 @dkovalenko-oai
- #58718 TUI 대화를 inset 영역 안에 그릴 수 있게 한다 @fcoury-oai
- #58719 전체 Rust CI 에 네이티브 음성 의존성을 연결한다 @bc-openai
- #58720 subagent 선택기에서 대기 중인 승인을 먼저 보여 준다 @tamird
- #58722 TUI 백엔드 세션용 이름 붙이기·이동 helper 를 추가한다 @bc-openai
- #58727 음성 릴리스 빌드에 로컬 Bazel 을 쓴다 @fcoury-oai
- #58751 실시간 페이지 기록에서 대체된 assistant 텍스트를 해제한다 @btraut-openai
- #58757 DotSlash 릴리스 설정에서 Bazel 출력을 제거한다 @fcoury-oai
