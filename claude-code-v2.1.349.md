# Claude Code v2.1.349

> 배포일: 2026-12-17
> 작성일: 2026-12-17

---

# 요약본

## 신기능 (6건)
- **MCP 서버 이벤트 구독** — MCP 서버가 보내는 이벤트를 구독할 수 있다. Pro, Max, Ultra 에서 opt-in 베타로 제공한다.
- **Claude Platform 내장 플러그인** — 작업하는 동안 Claude API 문서를 검색해 주는 플러그인이다. Pro, Max, Ultra 의 대화형 터미널 세션에서 기본으로 켜진다. `/plugin` 에서 끌 수 있다.
- **MCP 인증 로그인 안내** — 도구를 호출하다가 MCP 서버나 claude.ai 커넥터가 인증을 요구하면 로그인 안내를 띄운다.
- **`CLAUDE_CODE_WEB_SEARCH_MODEL` 환경변수** — 웹 검색을 실행하고 결과를 요약할 모델을 고를 수 있다.
- **[VSCode] `claudeCode.transcriptWidth` 의 `full` 옵션** — 새 화면 디자인에서 채팅이 패널 전체 폭을 쓴다.
- **[VSCode] `CLAUDE_CONFIG_DIR` 안내** — 이 값이 설정돼 `~/.claude/CLAUDE.md` 가 로드되지 않으면 한 번 알린다.

## 개선/수정 (22건)
- **샌드박스 네트워크 확인 방식 변경** — 허용하지 않은 사이트로 가는 명령은 바로 실패한다. 턴이 끝난 뒤 카드로 허용 여부를 묻는다.
  - `Ctrl+X O` 는 이번 세션만 허용, `Ctrl+X Y` 는 항상 허용한다. 허용하면 Claude 가 명령을 다시 실행한다.
- **동시 실행 서브에이전트 한도 상향** — 기본 한도를 20개에서 64개로 올렸다. 메모리가 4GB 이하면 32개다. `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` 로 바꿀 수 있다.
- **긴 `sleep` 명령 허용** — 이제 모든 provider 에서 차단하지 않고 실행한다. 타임아웃에 걸리거나 사용자가 메시지를 보내면 백그라운드로 넘어간다.
  - 이렇게 넘어간 명령은 `PostToolUse` 훅이 출력을 거의 받지 못한다. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` 로 피할 수 있지만 모든 백그라운드 작업이 꺼진다.
- **샌드박스 셸 환경 변경 (macOS·Linux)** — 셸 시작 파일을 빈 폴더에서 실행한다. 그래서 프로젝트에만 있는 alias·함수는 로드되지 않는다. Claude Desktop 의 변수도 로드되지 않으니 settings 의 `env` 에 지정해야 한다.
  - `.zshenv` 처럼 명령마다 읽는 시작 파일이 있으면, 샌드박스 밖에서 변수를 설정하는 Bash 명령은 실행 전에 묻는다. `claude -p` 에서는 거부한다.
  - 큰따옴표 alias 안의 `$PWD` 가 `/` 로 바뀌던 문제를 고쳤다. 이제 빈 폴더를 가리킨다. 현재 폴더가 필요하면 작은따옴표를 쓴다.
  - `allowRead`·`allowWrite` 경로가 공백으로 끝나면 그 공백까지 포함한 이름만 연다. 실수로 붙은 공백은 지워야 한다.
- **`git status`·`diff`·`log` 실행 전 확인** — 실행 전에 먼저 묻는다. auto mode 는 예외지만, 신뢰한 폴더가 저장소 안쪽 폴더뿐이면 묻는다. Windows 에서 Cygwin·MSYS2 의 `git` 을 쓰면 커밋하지 않은 작업이 있다고 간주한다.
- **플러그인 로딩 정책 변경** — 프로젝트의 `enabledPlugins` 에 있어도 설치하지 않은 플러그인은 대화형 세션에서 로드하지 않는다. 시작할 때 사용자 `enabledPlugins` 플러그인을 자동으로 받지 않는 경우도 생겼다. `claude plugin install` 또는 `/reload-plugins` 로 해결한다.
- **Claude Design 종료 반영** — `/design-sync` 는 Design System artifact 에만 게시한다. `/design-login`, `/design consent`, `/design revoke` 는 제거했다.
- **Self-hosted runner 변경 (breaking 포함)** — 작업 공간을 신뢰하지 않은 세션은 `Explore` 처럼 내장 에이전트와 이름이 같은 저장소 에이전트를 무시한다. `--release-idle-session-min` 은 중첩 서브에이전트가 권한 확인에서 기다리는 세션도 해제한다.
- **백그라운드 작업 재개 개선** — 2시간 한도에 걸리거나 메모리 부족으로 멈춘 명령을 Claude 가 다시 이어서 기다리거나 재개할 수 있다. 대기 중 `Ctrl+C` 로 멈춘 백그라운드 에이전트도 다시 이어 갈 수 있다. 클라우드 세션을 재시작해도 에이전트가 멈춘 채로 남지 않는다.
- **서브에이전트 수정** — 다음 문제를 고쳤다.
  - 큰 시작 프롬프트가 auto-compaction(긴 대화를 요약해 줄이는 기능)으로 사라지던 문제
  - `/login` 으로 계정을 바꾸면 400K auto-compact 창이 1M 으로 돌아가던 문제
  - 자기가 띄운 백그라운드 에이전트를 멈추지 못하던 문제
  - 동시에 가져온 웹 페이지의 내용을 서로 섞던 문제
  - auto mode 가 서브에이전트 안에서 막은 명령은, 서브에이전트가 끝난 뒤 사용자에게 묻는다(개선).
- **세션 재개·포크 안정성** — 응답 도중 강제 종료된 세션을 재개하면 Claude 에게 명령·편집이 이미 실행됐을 수 있다고 알린다. 포크한 세션이 메시지를 잃던 문제, `--fork-session` 의 `/goal` 혼동, 꺼 둔 idle compaction 이 그래도 실행되던 문제를 고쳤다.
- **권한·훅 처리 수정** — 다음 문제를 고쳤다.
  - 10,000자가 넘는 Bash 명령의 heredoc 안 문구를 deny/ask 규칙에 걸린 명령으로 오인하던 문제
  - `permissions.blockReadsOutsideWorkingDirectories` 를 켜면 일반 셸 명령까지 묻던 문제
  - 샌드박스 안의 Monitor 명령이 매번 권한을 묻던 문제
  - `PreToolUse` 훅이 미룬 도구 호출이 사라지거나 결과 대신 오류로 전달되던 문제
- **MCP 수정** — 도구 하나가 잘못 정의되면 서버의 도구 전체가 사라지던 문제를 고쳤다. 로그인할 때 서버가 지정한 scope(접근 권한 범위)를 요청하지 않던 문제와, `args` 가 없는 `.mcpb`·`.dxt` 서버가 시작하지 못하던 문제도 고쳤다.
- **플러그인 CLI 수정** — `claude plugin test` 가 긴 보고서의 끝부분을 잃던 문제를 고쳤다. `claude plugin validate` 는 이제 로드되지 않는 `hooks` 값(파일 경로·배열)을 경고한다.
- **스킬 로딩·결과 수정** — `context: fork` 스킬이 마지막 텍스트 대신 "Skill execution completed" 를 돌려주던 문제를 고쳤다. `permissions.additionalDirectories` 에 등록한 신뢰 폴더에서 스킬·에이전트가 로드되지 않던 문제도 고쳤다.
- **파일 편집 정확성 수정** — `\u00e9` 같은 이스케이프를 실제 문자로 바꿔 쓰던 문제를 고쳤다. 사용자가 저장한 편집을 Claude 가 덮어쓰던 문제와, 대기 중인 요청이 IDE 에서 새로 연 파일에 적용되던 문제도 고쳤다.
- **입력·화면 표시 수정** — 다음 문제를 고쳤다.
  - 재시도된 응답의 줄이 화면에서 빠지던 문제
  - rewind 메뉴를 연 상태에서 입력한 글자가 사라지던 문제
  - 여러 줄 붙여넣기가 `�` 로 이어진 한 줄로 바뀌던 문제
  - 인용 줄로 끝나는 이메일을 붙여넣으면 뒤의 요청을 무시하던 문제
  - Remote Control 에서 보낸 슬래시 명령이 일반 텍스트로 처리되던 문제
- **OpenTelemetry 정합성 수정** — 빠지던 `api_request` 이벤트를 보충하고 `request_status` 를 추가했다. 이제 `cost_usd` 는 재시도마다 따로 기록되므로 전체 비용은 모든 이벤트를 더해서 구한다. 누락되던 metrics·`llm_request` 토큰과 `OTEL_RESOURCE_ATTRIBUTES` 도 채운다.
- **플랫폼별 수정** — 다음 문제를 고쳤다.
  - macOS: `rm` 권한 대화상자가 반복해서 뜨던 문제
  - macOS: 덮개를 닫은 MacBook 이 깨어날 때마다 같은 요청을 다시 보내 사용량을 소모하던 문제
  - Linux: file watch(파일 변경 감시 슬롯)를 다 써 버리던 문제
  - Linux: `pgrep` 루프가 끝나지 않던 문제
  - Bedrock·Agent Platform: `deniedModels` 때문에 메시지가 실패하던 문제
  - Windows: 재부팅 후 시작 속도를 개선했다.
- **계정·클라우드 기타 수정** — `/web-setup` 은 만료되는 토큰을 올리는 대신 GitHub 연결 페이지를 연다. 취소한 예약 작업은 더 이상 실패로 표시하지 않는다. Team/Enterprise 결제 문제를 "조직이 비활성화함"으로 잘못 안내하던 문제를 고쳤다. `/code-review` 는 잘못 쓴 플래그를 알려 준다. 업데이트를 적용하려면 `claude respawn` 을 쓰라고 안내한다. 백그라운드 턴이 이어질 때 프롬프트 제안을 줄였다.
- **VS Code 수정·개선** — 다음을 고치거나 바꿨다.
  - 붙여넣기한 텍스트가 권한 확인 화면 뒤로 사라지던 문제
  - 사이드바가 빈 화면으로 돌아오던 문제
  - 세션·초안이 유실되던 문제
  - 권한 요청을 거절하면 서브에이전트 작업이 사라지던 문제
  - 로그인 화면이 반복해서 뜨던 문제, 커넥터가 빠지던 문제
  - MCP 설정 오류의 원인을 표시하지 않던 문제
  - 슬래시 메뉴·@-mention 목록이 누락되던 문제, 탭이 중복으로 열리던 문제, Install 버튼이 없던 문제
  - Autosave 는 셸로 읽기 전에도 저장한다.
  - Claude in Chrome 은 세션의 권한 모드를 따른다. plan 탭은 폭 설정을 따른다.
- **웹 버전 출력 누락 수정** — 실패한 명령의 출력이 30KB 를 넘으면 끝부분이 빠지던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"샌드박스 경계 재정비와 백그라운드·서브에이전트 안정화"** — 샌드박스와 git 실행 권한을 더 엄격하게 바꾸고, 백그라운드 작업과 서브에이전트가 끊기지 않고 이어지도록 대규모로 다듬은 버전이다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- MCP 서버의 이벤트 구독 기능 추가 (Pro, Max, Ultra 에서 opt-in 베타). https://code.claude.com/docs/en/mcp 참고, 피드백은 https://github.com/anthropics/claude-code/issues 에 남긴다
- Claude Platform 추가: Pro, Max, Ultra 의 대화형 터미널 세션에서 작업하는 동안 Claude API 문서를 검색해 주는 내장 플러그인이다. `/plugin` 에서 끌 수 있다
- 도구 호출 중 MCP 서버나 claude.ai 커넥터가 인증을 요구하면 로그인 안내를 띄우는 기능 추가
- 웹 검색을 실행하고 결과를 요약할 모델을 고르는 `CLAUDE_CODE_WEB_SEARCH_MODEL` 추가
- 10,000자가 넘는 Bash 명령에서, 커밋 메시지 같은 따옴표 heredoc 안에 `deny`·`ask` 규칙의 명령이 언급되면 차단되거나 확인을 묻던 문제 수정 (2.1.347 회귀)
- Opus 모델을 쓸 수 없고 `deniedModels` 가 Sonnet 을 막을 때 Amazon Bedrock 과 Google Cloud 의 Agent Platform 에서 메시지가 실패하던 문제 수정 (2.1.348 회귀)
- 샌드박스를 켜면 큰따옴표 셸 alias 안의 `$PWD` 가 `/` 로 확장되던 문제 수정 (macOS·Linux). 이제 빈 폴더로 확장된다. 현재 폴더가 필요하면 작은따옴표를 쓴다 (2.1.348 회귀)
- `permissions.blockReadsOutsideWorkingDirectories` 를 켜면 auto mode 와 plan mode 가 일반 셸 명령까지 묻던 문제 수정. 이제 auto mode 의 classifier 가 판단한다. `Read` 는 계속 작업 폴더 밖 파일을 거부한다
- 응답 도중 Claude Code 가 강제 종료되거나 크래시된 뒤 재개한 세션이 명령이나 편집을 다시 실행하던 문제 수정. 이제 Claude 에게 이미 실행됐을 수 있다고 알린다
- Claude Code 가 파일·편집·명령에 쓰인 `\u00e9` 같은 유니코드 이스케이프를 실제 문자로 바꾸던 문제 수정
- idle compaction 을 꺼 두었는데도 돌아왔을 때 긴 대화를 요약으로 바꾸던 문제 수정 (anthropics/claude-code#108089)
- 재개한 세션이나 formatter 훅 실행 후, 작은 파일의 다른 줄을 @-mention 하면 사용자가 저장한 편집을 Claude 가 덮어쓰던 문제 수정
- VS Code 나 Agent SDK 의 `forkSession()` 으로 포크한 세션이 아주 긴 메시지 이후 이전 메시지를 잃던 문제 수정
- 전체화면이 아닐 때, API 오류 뒤 재시도된 응답이나 `Ctrl+O`·`/status` 같은 긴 패널이 열린 상태에서 도착한 응답의 줄이 화면에서 빠지던 문제 수정
- rewind 메뉴가 열린 상태에서 입력한 글자가 사라지거나 메뉴 선택을 옮기던 문제 수정. 이제 메뉴를 닫고 프롬프트에 입력된다
- Claude 의 질문에 대한 답변에 여러 줄을 붙여넣으면 줄 사이에 `�` 가 들어간 한 줄로 보이던 문제 수정
- 백그라운드에서 MCP 서버가 다시 로드될 때 IDE 에서 연 파일이나 선택한 줄이 프롬프트에서 사라지던 문제 수정
- 요청을 보낸 뒤 IDE 에서 연 파일에 대기 중인 요청을 Claude 가 적용하던 문제 수정
- 데스크톱 앱과 VS Code 에서, 인용 줄로 끝나는 이메일을 붙여넣은 직후 입력한 요청을 Claude 가 무시하던 문제 수정 (2.1.347 회귀)
- 대기 중인 프롬프트에서 Ctrl+C 를 누르면 백그라운드 에이전트가 영구히 멈추던 문제 수정. 이제 요청하면 Claude 가 다시 이어 갈 수 있고, `claude --resume` 이후에도 가능하다
- 서브에이전트의 아주 큰 시작 프롬프트가 auto-compaction 으로 사라지던 문제와, 다른 계정으로 `/login` 하면 400K auto-compact 창이 1M 으로 초기화되던 문제 수정
- 서브에이전트가 자기가 시작한 백그라운드 에이전트를 멈추지 못하던 문제 수정
- 서브에이전트가 동시에 가져온 웹 페이지 사이의 사실을 섞던 문제 수정
- 백그라운드 에이전트가 시작된 뒤 사용자가 Claude 에게 메시지를 보냈다면 클라우드 세션 재시작 후 에이전트가 멈춘 채로 남던 문제, 그리고 중첩 에이전트와 포크된 스킬이 처음부터 다시 시작하던 문제 수정
- `-p`, SDK, VS Code, 데스크톱 앱, 클라우드 세션에서 `context: fork` 스킬이 마지막 텍스트 대신 "Skill execution completed" 나 "Command completed" 를 돌려주던 문제 수정
- `.claude/settings.local.json` 의 `permissions.additionalDirectories` 에 등록한 신뢰 폴더에서 스킬과 에이전트가 로드되지 않던 문제 수정
- 원본 세션이 열려 있는 동안 `--fork-session` 사본이 원본의 `/goal` 을 작업하던 문제 수정. 이제 goal 은 원본에 남고, 사본에서는 따로 설정할 수 있다
- Bedrock, Vertex, Foundry, API 키 사용 시, 그리고 최신 MCP 프로토콜 서버에서 도구 하나가 잘못 정의되면 MCP 서버의 도구 전체가 사라지던 문제 수정
- MCP 로그인 시 서버가 지정한 scope 를 요청하지 않아 서버가 거부하는 토큰을 받을 수 있던 문제 수정
- manifest 에 `args` 가 없으면 플러그인의 `.mcpb`·`.dxt` MCP 서버가 시작하지 못하던 문제 수정
- `claude plugin test` 가 긴 보고서의 끝부분을 잃어 합계가 가려지거나 통과한 테스트가 실패로 보일 수 있던 문제 수정 (anthropics/claude-code#103055, anthropics/claude-code#109252)
- `claude plugin validate` 가 `hooks` 가 파일 경로나 배열이라 로드되지 않는 marketplace 항목을 경고하지 않던 문제 수정
- `sandbox.autoAllowBashIfSandboxed` 를 켜도 샌드박스 안의 Monitor 도구 명령이 항상 권한을 묻던 문제 수정. 이제 Bash 의 권한 규칙을 따르며, 일부 경우에는 여전히 묻는다
- 한 응답에서 `PreToolUse` 훅이 여러 도구 호출을 미루면 `-p`·SDK 세션이 도구 호출 하나를 잃던 문제 수정. 첫 호출은 미룬 상태로 두고, 나머지는 다시 시도하라고 Claude 에게 알린다
- 같은 응답에 다른 도구 호출이 있을 때, `claude -p --resume` 이 훅이 미룬 도구 호출을 실행하고도 결과 대신 오류를 Claude 에게 주던 문제 수정
- `/web-setup` 이 클라우드 세션에서 갱신할 수 없는 만료형 GitHub CLI 토큰을 업로드하던 문제 수정. 이제 GitHub 연결 웹 페이지를 연다
- 예약 작업의 클라우드 실행을 취소한 뒤 실패로 표시하던 문제 수정
- 결제가 연체됐거나 플랜이 끝났거나 Claude Code 시트가 없는 Team·Enterprise 멤버에게 조직이 Claude Code 를 비활성화했다고 안내하던 문제 수정
- `/code-review` 가 `--fixx` 같은 잘못 쓴 플래그에 아무 말도 하지 않던 문제 수정. 이제 그 플래그를 지목하고 유효한 플래그 목록을 보여 준다
- 백그라운드 세션과 agent view 가 업데이트를 적용하지 못하는 재시작을 제안하던 문제 수정. 이제 실제로 적용하는 `claude respawn` 명령을 안내한다
- 중단·재시도된 응답, 과금되는 auto mode 검사, 백그라운드 요청, 시작 시 검사에서 OpenTelemetry `api_request` 이벤트가 빠지던 문제 수정. `request_status` 로 일찍 끝난 응답을 표시한다
- OpenTelemetry `api_request` 이벤트의 `cost_usd` 에 이전 시도까지 포함되던 문제 수정. 이제 시도마다 이벤트가 따로 생기므로 전체 비용은 모든 이벤트를 더해서 구한다
- OpenTelemetry metrics 에서 백그라운드 요청과 Claude apps gateway 에서 잘린 응답이 빠지고, `llm_request` span 에서 재시도·실패·중단된 응답의 토큰이 빠지던 문제 수정
- 일부 Claude Desktop 세션이 managed settings 의 `OTEL_RESOURCE_ATTRIBUTES` 없이 텔레메트리를 보내던 문제 수정
- macOS: 홈 폴더의 프로그램을 막는 관리형 Mac 에서 `rm` 권한 대화상자가 반복되던 문제 수정 (2.1.347 회귀)
- macOS: 덮개를 닫은 MacBook 이 짧게 깨어날 때마다 같은 긴 요청을 다시 보내 밤새 사용량을 소모한 뒤 턴이 실패하던 문제 수정
- Linux: Claude Code 가 시스템의 file watch 를 모두 써 버려 dev 서버 등 다른 프로그램이 "No space left on device" 로 멈추던 문제 수정
- Linux: `pgrep` 에 `--ignore-ancestors` 가 있는 시스템에서 `claude -p "Run X"` 실행 시 `pgrep -f X` 루프가 끝나지 않고 `kill $(pgrep -f X)` 가 Claude Code 를 종료하던 문제 수정
- Remote Control: Claude 가 작업 중일 때 웹·모바일 앱에서 보낸 슬래시 명령이 턴이 끝난 뒤 실행되지 않고 일반 텍스트로 처리되던 문제 수정
- auto mode 개선: Anthropic 에 직접 연결된 경우, 서브에이전트 안에서 막은 명령을 서브에이전트가 끝난 뒤 사용자에게도 묻는다
- 클라우드, `-p`, Agent SDK 세션 개선: 백그라운드 명령이 2시간 한도에 도달해도 Claude 가 긴 작업을 계속 기다리거나 재개할 수 있다
- 메모리 부족으로 멈춘 백그라운드 명령 개선: Claude 가 명령을 다시 시작해 계속 기다리거나 작업을 재개할 수 있다
- Windows: 컴퓨터를 재시작한 뒤 Claude Code 의 시작 속도 개선 (x64)
- 샌드박스 네트워크 확인 방식 변경: 허용하지 않은 사이트로 가는 명령은 즉시 실패하고, 턴이 끝난 뒤 카드로 묻는다. `Ctrl+X O` 는 이번 세션만 허용, `Ctrl+X Y` 는 항상 허용하며, 허용하면 Claude 가 다시 시도한다
- 한 세션에서 동시에 실행되는 서브에이전트의 기본 한도를 20개에서 64개로 변경 (메모리 4GB 이하는 32개). 다른 값은 `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` 로 지정한다
- 긴 `sleep` 이 들어간 명령을 이제 모든 provider 에서 차단하지 않고 실행하도록 변경. 타임아웃에 걸리거나 사용자가 메시지를 보내면 백그라운드로 이동한다
- 백그라운드로 이동한 `sleep` 명령에 대해 `PostToolUse` 훅이 출력을 거의 또는 전혀 받지 않도록 변경. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` 로 피할 수 있지만 모든 백그라운드 작업이 꺼진다
- 프로젝트의 `extraKnownMarketplaces` 가 설정돼 있으면, 대화형 세션이 그 프로젝트 `enabledPlugins` 의 설치되지 않은 플러그인을 더 이상 로드하지 않도록 변경. 설치하거나 `/reload-plugins` 를 실행한다
- 프로젝트만 marketplace 를 선언하거나 프로젝트가 사용자 지정 환경변수를 설정한 경우, 시작할 때 사용자 `enabledPlugins` 의 플러그인을 다운로드하지 않도록 변경. `claude plugin install` 을 실행한다
- macOS·Linux 의 샌드박스 세션이 셸 시작 파일을 빈 폴더에서 실행하도록 변경. 프로젝트 전용 alias·함수는 로드되지 않고, Claude Desktop 의 변수도 로드되지 않는다 (settings 의 `env` 에 설정한다)
- 셸이 `.zshenv` 처럼 명령마다 시작 파일을 읽으면, 샌드박스 세션은 변수를 설정하는 Bash 명령을 샌드박스 밖에서 실행하기 전에 묻고 `claude -p` 에서는 거부하도록 변경
- macOS, Linux, WSL 에서 공백으로 끝나는 샌드박스 경로 처리 변경: `allowRead`·`allowWrite` 는 공백까지 포함한 정확한 이름만 연다. 실수로 붙은 공백은 지워야 한다
- 클라우드 세션, 데스크톱 앱, VS Code 에서 백그라운드 작업이 시작한 턴이 8번 연속되면 프롬프트 제안이 덜 나오도록 변경. 사용자가 돌아올 때까지 사용량을 아낀다
- 단독 Claude Design 이 종료됨에 따라 `/design-sync` 가 Design System artifact 에만 게시하도록 변경
- Claude 의 `git status`, `diff`, `log` 가 먼저 묻도록 변경. auto mode 는 예외지만, 저장소 안쪽 폴더만 신뢰하면 묻는다. 저장소 최상위 폴더를 신뢰하거나, 홈 폴더라면 `--add-dir ~` 를 쓴다
- Windows: `git` 이 Cygwin 이나 MSYS2 에서 온 경우 auto mode 가 커밋하지 않은 작업이 있다고 간주하도록 변경. 확인하게 하려면 `PATH` 에서 Git for Windows 를 앞에 둔다
- 단독 Claude Design 이 종료됨에 따라 `/design-login`, `/design consent`, `/design revoke` 제거
- Self-hosted runner: (breaking) 작업 공간을 신뢰하지 않은 세션은 `Explore` 처럼 내장 에이전트와 이름이 같은 저장소 에이전트를 도구·턴 한도와 함께 무시하도록 변경. 이름을 바꿔야 한다
- Self-hosted runner: `--release-idle-session-min` 이 중첩 서브에이전트의 권한 확인에서 기다리는 세션도 해제하도록 변경. 커밋하지 않은 변경은 `post-session` 훅에서 저장한다
- [VSCode] `claudeCode.transcriptWidth` 설정에 `full` 옵션 추가. 새 화면 디자인에서 채팅이 패널 전체를 채운다
- [VSCode] `CLAUDE_CONFIG_DIR` 이 설정돼 `~/.claude/CLAUDE.md` 가 더 이상 로드되지 않으면 한 번 알리는 안내 추가
- [VSCode] 채팅을 클릭한 뒤 붙여넣은 텍스트가 권한 확인 화면 뒤로 사라지고, Enter 를 누르면 요청이 승인되던 문제 수정
- [VSCode] Claude 가 작업을 시작한 지 10분이 넘은 뒤 창을 다시 로드하거나 확장을 재시작하면, Remote Control 이 없는 사이드바 채팅이 빈 화면으로 돌아오고 작업이 멈추던 문제 수정
- [VSCode] 로딩 중에 탭이나 사이드바를 숨기면 세션이 다시 열리지 않고 초안을 잃던 문제 수정
- [VSCode] 서브에이전트의 권한 요청에 No 로 답하면 서브에이전트의 작업이 사라지던 문제 수정
- [VSCode] 사이드바에 채팅을 여러 개 연 상태로 Anthropic Console 에 로그인하면 메시지마다 로그인 페이지가 다시 뜨던 문제 수정
- [VSCode] 회사가 특정 조직을 요구하는 환경에서 로그인이 철회되면 로그인 화면이 브라우저를 열지 않던 문제 수정
- [VSCode] 로그인한 세션에서 claude.ai 커넥터가 빠지던 문제 수정
- [VSCode] `type` 누락이나 `.mcp.json` 의 잘못된 JSON 같은 설정 오류로 서버가 로드되지 않았을 때 MCP 서버 대화상자가 이유를 보여 주지 않던 문제 수정
- [VSCode] 프로젝트나 홈 폴더에 처음 추가한 스킬·명령이 새 사이드바 세션의 슬래시 메뉴에 나오지 않던 문제 수정
- [VSCode] 최상위 `lib` 만 제외했는데 @-mention 목록이 `src/lib` 같은 중첩 폴더까지 숨기던 문제와, multi-root workspace 에서 폴더 자체의 `files.exclude` 를 무시하던 문제 수정
- [VSCode] 로딩 중이거나 열기에 실패한 클라우드 세션을 다시 클릭하면 탭과 사본이 중복으로 생기던 문제 수정
- [VSCode] 다른 프로젝트에만 설치된 플러그인에 Plugins 대화상자가 Install 버튼을 보여 주지 않던 문제 수정
- [VSCode] Autosave 개선: Claude 가 `cat`·`head` 같은 단순 셸 명령으로 파일을 읽기 전, 그리고 일부 `sed` 편집 전에도 파일을 저장한다
- [VSCode] 기본으로 켜진 Claude in Chrome 이 세션의 권한 모드를 따르도록 변경: auto mode 와 bypass mode 에서는 브라우저 동작 전에 묻지 않는다
- [VSCode] 새 화면 디자인에서 plan 탭이 `claudeCode.transcriptWidth` 설정을 따르도록 변경. plan 을 이전보다 넓게 볼 수 있다
- [Claude Code on the web] 실패한 명령이 30KB 를 넘게 출력하면 Claude 가 출력의 끝부분을 놓치던 문제 수정
