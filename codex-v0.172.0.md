# Codex CLI v0.172.0

> 배포일: 2026-11-24
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (6건)
- **터미널에서 스레드 링크 열기** — 검색 결과나 대화 기록에 있는 스레드 링크를 따라가 저장된 대화와 하위 에이전트를 터미널 안에서 연다.
- **슬래시 명령 인자 `Tab` 자동완성** — 지원하는 슬래시 명령에서 `Tab` 을 누르면 인자가 완성된다. 예: `/mcp lo` → `/mcp login`.
- **에이전트 커맨드 센터 그룹 이동** — `Shift+Up` · `Shift+Down` 으로 작업 그룹 사이를 건너뛴다.
- **stdio MCP 서버 지연 시작이 기본값으로 바뀜** — 도구 목록이 캐시된 선택형(optional) stdio MCP 서버는 첫 도구 호출 때 시작한다. 세션 시작이 빨라진다.
- **앱 도구별 승인 검토자 지정** — `config.toml` 에서 연결된 앱의 도구마다 승인 검토자를 따로 정한다.
- **Amazon Bedrock Runtime 선택** — app-server 클라이언트가 설정·로그인 단계에서 Amazon Bedrock Runtime 을 고를 수 있다.

## 개선/수정 (9건)
- **`codex exec resume` 상태 복원** — 저장된 샌드박스 권한, 작업 디렉터리, 작업 공간 루트를 그대로 되살린다. 직접 덮어쓴 값은 그 값을 따른다.
- **다른 OS 간 원격 세션 경로 유지** — 클라이언트와 서버의 OS가 달라도 작업 디렉터리, 작업 공간 루트, 쓰기 가능 경로가 유지된다.
- **오류 즉시 보고** — 응답 스트림에 제공자 오류가 들어오는 즉시 알린다. 어느 API 지출 한도에 걸렸는지도 알려 준다.
- **하위 에이전트 답장 보존** — 상위 턴을 중단해도 하위 에이전트의 대기 중인 답장이 다음 턴으로 넘어간다.
- **긴 선택지 페이지 이동** — 답변 영역보다 긴 선택지를 `PageUp` · `PageDown` 으로 읽고 고른다.
- **클라우드 답장 순서 유지** — 기록이 로드된 뒤에 끝난 클라우드 답장이 제자리에서 갱신된다. 대화 기록 순서가 섞이지 않는다.
- **`openai-docs` 스킬 갱신** — GPT-6.2 Astra · Sol 로 옮기는 방법(엔드포인트 선택, 도구 호출 요건)을 다룬다.
- **Code Mode gRPC 전환** — 모든 호스트 연결에 gRPC를 쓴다. `code_mode_host_grpc` 설정은 폐기 예정(deprecated)이다.
- **의존성 해시 검증** — Python 포맷팅과 SDK 타입 생성 시 저장소 lockfile 기준으로 의존성 해시를 검사한다.

## 이번 버전의 핵심 키워드
**"이어서 하기와 원격 작업이 안 끊긴다"** — 재개·원격·하위 에이전트 상태를 보존하고, MCP 지연 시작과 `Tab` 자동완성으로 TUI 사용감을 다듬은 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.172.0 · 2026-11-24

## 신기능

- 검색 결과와 대화 기록의 스레드 링크를 따라가 저장된 대화와 중첩 에이전트를 터미널에서 연다. (#62332)
- 지원하는 슬래시 명령에서 `Tab` 을 눌러 인자를 완성한다. 예를 들어 `/mcp lo` 는 `/mcp login` 으로 완성된다. (#62343)
- 에이전트 커맨드 센터에서 `Shift+Up` 과 `Shift+Down` 으로 작업 그룹 사이를 이동한다. (#62200)
- 도구 목록이 캐시된 선택형 stdio MCP 서버는 이제 기본적으로 첫 도구 호출 때 시작한다. (#62366)
- `config.toml` 에서 연결된 앱 도구마다 승인 검토자를 설정한다. (#62360)
- App-server 클라이언트는 설정 또는 로그인 중에 Amazon Bedrock Runtime 을 선택할 수 있다. (#62222)

## 버그 수정

- `codex exec resume` 은 명시적으로 덮어쓰지 않는 한 저장된 샌드박스 권한, 작업 디렉터리, 작업 공간 루트를 복원한다. (#62194)
- 클라이언트와 서버가 서로 다른 운영체제에서 실행될 때도 원격 세션이 작업 디렉터리, 작업 공간 루트, 쓰기 가능 경로를 유지한다. (#62375, #62376, #62377)
- Codex 는 응답 스트림에 제공자 오류가 도착하는 즉시 보고하고, 어떤 API 지출 한도에 도달했는지 알려 준다. (#62329, #62356)
- 상위 턴을 중단해도 하위 에이전트의 대기 중인 답장이 다음 턴을 위해 보존된다. (#62348)
- 터미널 답변 영역보다 긴 답변 선택지를 `PageUp` 과 `PageDown` 으로 읽고 제출한다. (#62209)
- 기록 로드 후에 끝난 클라우드 답장이 제자리에서 갱신되어 터미널 대화 기록 순서가 유지된다. (#62403)

## 문서

- 번들된 `openai-docs` 스킬이 이제 GPT-6.2 Astra 및 Sol 로의 마이그레이션을 다룬다. 엔드포인트 선택과 도구 호출 요건을 포함한다. (#62447)

## 잡무

- Code Mode 는 이제 모든 호스트 연결에 gRPC 를 사용한다. `code_mode_host_grpc` 설정은 폐기 예정이다. (#62476)
- Python 포맷팅과 SDK 타입 생성이 저장소 lockfile 기준으로 의존성 해시를 검증한다. (#62346)

## 변경 로그

전체 변경 로그: https://github.com/openai/codex/compare/rust-v0.171.0...rust-v0.172.0

- #62190 턴 및 응답 체크포인트를 rollout 예산 정책을 거치도록 라우팅 @anp-oai
- #62192 Windows 샌드박스 프로비저닝 시간 초과와 파이프 닫힘을 구분 @zm-oai
- #62194 `codex exec` 재개 시 저장된 샌드박스 권한 보존 @viyatb-oai
- #62200 에이전트 커맨드 센터에 작업 그룹 이동 추가 @bc-openai
- #62202 `/status` 에서 알 수 없는 서버 버전 생략 @bc-openai
- #62205 샌드박스 준비 상태를 명령 실행 시점까지 명령과 함께 유지 @viyatb-oai
- #62206 주입이 첫 턴과 경합할 때 초기 컨텍스트 중복 방지 @euroelessar
- #62209 비동기 질문의 긴 선택지를 페이지 단위로 넘길 수 있게 함 @bc-openai
- #62215 헬퍼 실행 전에 Linux 샌드박스 모드를 한 번만 결정 @viyatb-oai
- #62222 설정 및 로그인 중 Bedrock Runtime 선택 허용 @alexsong-oai
- #62225 Guardian 검토 횟수에 턴 출처 태그 추가 @cazhang-oai
- #62245 realtime 핸드오프와 기록 접근 리팩터링 @zahan-oai
- #62251 스레드 기록에서 realtime 입력 수신 확인 도출 @zahan-oai
- #62271 로컬 realtime 프레임 기록을 페이지 저장소 사용 여부로 제한 @zahan-oai
- #62274 관리형 Guardian 정책의 독립적 갱신 지원 @ioanbudea-OAI
- #62276 관리형 Guardian 정책을 MCP 와 독립적으로 갱신 @ioanbudea-OAI
- #62284 인메모리 MCP 메시지 보드에 시스템 시계 사용 @jif-oai
- #62288 턴 입력을 받기 전에 realtime 핸드오프 저장 @zahan-oai
- #62292 주입된 일반 텍스트 에이전트 메일을 네이티브 메일함으로 라우팅 @jif-oai
- #62299 통화 종료 시 대기 중인 realtime 음성 보존 @zahan-oai
- #62302 로컬 MCP 보드 알림을 응답 항목 주입으로 라우팅 @jif-oai
- #62308 Guardian 판정 실행과 보류 작업 컨텍스트 분리 @felixxia-oai
- #62309 동기 승인에 연결된 Guardian 검토자 사용 @felixxia-oai
- #62310 동기 승인에 Guardian V3 보드 증거 사용 @felixxia-oai
- #62314 권한 증거를 에이전트 포크 안에 로컬로 유지 @rhan-oai
- #62317 샌드박스 준비를 플랫폼 백엔드로 이동 @viyatb-oai
- #62320 MCP 바인딩 캡처와 도구 카탈로그 갱신 추적 @bkotsopoulos
- #62325 원격 exec-server 에서 인바운드 Noise 연결 수락 @richardopenai
- #62326 초기 컨텍스트 설정 중 플러그인 추천 지연 시간 측정 @bkotsopoulos
- #62329 API 지출 한도 오류를 범위별로 보고 @apcha-oai
- #62331 Windows MXC 샌드박스를 공개 V1 SDK 로 이전 @iceweasel-oai
- #62332 Codex 스레드 링크를 TUI 안에서 열기 @bc-openai
- #62335 제공자 오류 화면에서 커맨드 센터를 열 수 있게 함 @bc-openai
- #62337 영구 MCP 도구 승인을 위한 설정 재로드 future 를 Box 처리 @dylan-hurd-oai
- #62338 Bazel 에서 macOS 음성 빌드 병렬성 반영 @dylan-hurd-oai
- #62343 TUI 입력창에 슬래시 명령 인자 자동완성 추가 @bc-openai
- #62346 Python 저장소 도구 실행 시 의존성 해시 검증 @colby-oai
- #62348 상위 턴 중단 시 대기 중인 에이전트 메시지 보존 @jif-oai
- #62350 Seatbelt 샌드박스 명령 시작 시 파이프 I/O 지원 @charliemarsh-oai
- #62353 Linux 와 macOS 용 공용 샌드박스 런처 추가 @charliemarsh-oai
- #62354 상태 코드 없는 bio · cyber 정책 오류를 종료 오류로 처리 @charliemarsh-oai
- #62356 Responses 스트림 오류를 도착 즉시 표시 @charliemarsh-oai
- #62357 턴 임계 경로 캡처가 불완전한 이유 보고 @akak-oai
- #62358 Codex 설정에 자격 증명 권한 테이블 예약 @viyatb-oai
- #62360 Codex 앱의 도구별 승인 검토자 허용 @jameswt-oai
- #62362 사이드바 파일 미리보기 오류를 조치하기 쉽게 개선 @fcoury-oai
- #62366 stdio MCP 서버 지연 시작을 기본값으로 활성화 @charliemarsh-oai
- #62370 스냅샷 간 설정 레이어 항목 공유 @charliemarsh-oai
- #62372 Guardian V3 라우팅 및 검색 지침을 설정 가능하게 함 @felixxia-oai
- #62373 Guardian v3 용 선택형 인메모리 메시지 보드 추가 @felixxia-oai
- #62374 연결된 Guardian 검토에서 거부 판정 재검토 @felixxia-oai
- #62375 플랫폼 간 app-server 스레드 작업 디렉터리 보존 @etraut-openai
- #62376 클라이언트와 서버 플랫폼 간 샌드박스 쓰기 가능 루트 보존 @etraut-openai
- #62377 클라이언트와 서버 플랫폼 간 작업 공간 루트 보존 @etraut-openai
- #62378 `thread/sample` 의 4,000바이트 프롬프트 제한 제거 @keyz
- #62382 unified exec 출력이 닫히면 샌드박스 거부 대기 생략 @richardopenai
- #62384 대화 기록 오버레이 입력 라우팅 중앙화 @fcoury-oai
- #62386 샌드박스 명령마다 관리형 프록시 설정을 한 번만 준비 @viyatb-oai
- #62387 `/experimental` 에서 사용자 정의 상태 줄 노출 @joesavona
- #62388 Responses 요청에서 선택형 Apps 도구 결과 지원 @ssetty-oai
- #62389 런타임 샌드박스 무결성 검사 일시 중지 @iceweasel-oai
- #62390 전체 화면 TUI 에서 클릭 가능한 링크와 컨트롤을 마우스 오버 시 강조 @fcoury-oai
- #62392 적격 커넥터 결과를 ChatGPT Responses 로 전달 @ssetty-oai
- #62400 사이드바 선택기에서 저장된 채팅 마우스 오버 강조 테스트 @fcoury-oai
- #62403 TUI 대화 기록에서 미완료 클라우드 답장 조정 @bc-openai
- #62407 rollout 트레이스에서 큰 도구 출력 문자열 중복 제거 @cassirer-openai
- #62415 셸 스냅샷 파일시스템 테스트에서 네트워크 접근 허용 @TAFOYA-OAI
- #62419 `thread/sample` 에서 샘플별 모델 재지정 허용 @keyz
- #62420 응답 항목 주입이 반환하는 future 를 Box 처리 @charliemarsh-oai
- #62421 커넥터 결과 전달 시 제공자 쿼리 파라미터 거부 @ssetty-oai
- #62423 Code Mode 샘플링 요청에 중첩된 Apps 도구 결과 포함 @ssetty-oai
- #62430 Code Mode 에서 도구별 JavaScript 사전 로드 지원 @hlevy-openai
- #62432 설정 서버 로더에 선택형 OAuth 탐색 추가 @vishnu-oai
- #62434 인증 설정 전반으로 커넥터 결과 메타데이터 범위 확대 @ssetty-oai
- #62435 확장이 MCP 도구 요청에 메타데이터를 붙일 수 있게 함 @tepman-oai
- #62437 Git worktree 상태 조회를 턴 시작 시점까지 지연 @ningyi-oai
- #62439 Windows MXC 샌드박스 실행 진단 추가 @iceweasel-oai
- #62447 GPT-6.2 용 `openai-docs` 스킬 갱신 @kkahadze-oai
- #62474 승인된 커넥터 결과를 Responses WebSockets 로 전송 @ssetty-oai
- #62476 모든 code-mode 호스트 연결에 gRPC 사용 @cconger
- #62477 `spawn_thread` 의 스레드 시작 future 를 Box 처리 @charliemarsh-oai
- #62489 연결된 Guardian 검토에서 탄력 예산 준수 @felixxia-oai
- #62496 Codex 스레드 전반에서 관리형 Guardian 정책 갱신 @ioanbudea-OAI
- #62499 모델 탐색에서 Daybreak 사용 가능 여부 노출 @igorrybalka-oai
- #62507 `exec_command` 지연 시간용 Statsig 카운터 추가 @jif-oai
