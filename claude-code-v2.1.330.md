# Claude Code v2.1.330

> 작성일: 2026-11-29

---

# 📋 요약본

## 🎉 신기능 (10건)
- **Enterprise Admin Console 조직 로그인** — Anthropic Enterprise Admin Console이 관리하는 조직에 로그인할 수 있다. `claude auth login` 뒤에 조직 설정을 적용하고, 조직이 정한 클라우드 제공자나 게이트웨이를 쓴다.
- **내장 차트 mod `easel`** — 차트를 요청하거나 MCP 지표 결과가 나오면 차트를 그린다. Pro·Max 요금제에서 쓸 수 있고, 지원되는 경우 Team·Enterprise에서도 쓸 수 있다. 운영체제는 macOS·Linux만 지원한다.
  - 자동 차트는 `/config`에서 끈다.
- **`CLAUDE_CODE_FULL_SIGN_IN_LINK=1`** — 로그인 링크를 줄이지 않고 전체로 출력한다. 짧은 링크가 오류를 내거나 스크립트가 링크 안의 값을 읽어야 할 때 쓴다.
- **Self-hosted runner `--start-dir`** — `SELF_HOSTED_RUNNER_START_DIR`로도 지정한다. 저장소 안의 하위 폴더에서 작업을 시작한다. 설정과 hook은 이 옵션이 없을 때와 똑같이 불러온다.
- **플러그인 저장소 접근 실패 안내** — 클라우드 세션과 self-hosted runner 세션에서 마켓플레이스 저장소를 가져올 수 없거나, Anthropic이 관리하는 git이 플러그인 저장소를 거부하면 안내를 띄운다. 안내에는 해당 플러그인 이름과 해결 방법이 나온다.
- **`claude plugin install --json` 결과 필드 추가** — `commandPrinted`는 설치 명령이 stderr에 출력했을 때 true가 된다. `commandFailed`는 설치 명령이 실패했거나, 강제 종료됐거나, 시간 초과로 끝났을 때 true가 된다.
- **Self-hosted runner `/metrics` 지표 2종** — `..._order_to_registered_seconds`는 작업 지시부터 runner 등록 승인까지 걸린 초를 잰다. `..._order_to_first_session_seconds`는 작업 지시부터 첫 세션을 넘겨받기까지 걸린 초를 잰다.
- **[VSCode] `/fork`·`/workflows`** — `/fork`는 마지막 답변 시점에서 대화를 갈라 새 대화를 만든다. `/workflows`는 실행 중인 workflow를 에이전트 지도로 보여 준다.
- **[VSCode] 새 설정 3종** — `claudeCode.escapeStopsClaude`를 끄면 Esc를 눌러도 Claude가 멈추지 않는다. `claudeCode.pinPrompt`를 끄면 내 메시지가 위에 고정되지 않고 스크롤된다. `claudeCode.contextUsageThreshold`는 컨텍스트 사용량 표시가 나타나는 기준을 정한다.
- **[VSCode] 단축키·메뉴 확장** — "Open in Side Bar" 명령에 `prompt` 인자를 넘길 수 있다. 세션 그룹 메뉴에 위로 이동·아래로 이동이 생겼다.

## 🛠️ 개선/수정 (30건)
- **compact 직후 멈춤 수정** — 아주 긴 대화를 압축(compact)한 직후 최대 몇 분 동안 멈추던 문제를 고쳤다.
- **WebFetch 수정** — 일부 페이지에서 세션이 몇 분씩 멈추던 문제와, 일부 페이지에서 빈 결과를 돌려주던 문제를 고쳤다. 게이트웨이가 작고 빠른 모델을 거부할 때 페이지 요약이 `/effort` 수준을 무시하던 문제도 고쳤다.
- **다른 세션의 worktree 삭제 방지** — `ExitWorktree`와 worktree 종료 대화상자가 다른 Claude Code 세션이 작업 중인 worktree를 지우던 문제를 고쳤다.
- **동시 저장 시 데이터 유실 수정** — 여러 프로세스가 동시에 저장할 때 사용자 설정, 플러그인 설치 목록, 작업(task)의 의존 관계와 메타데이터가 사라지던 문제를 고쳤다. 디스크가 꽉 찼을 때 불완전한 `~/.claude.json` 백업이 정상 백업을 밀어내던 문제도 고쳤다.
- **`--continue`·`--resume` 수정** — 마지막 메시지의 타임스탬프가 없거나 잘못됐을 때 빈 세션이 열리거나 실행에 실패하던 문제를 고쳤다.
- **플랫폼별 지연 수정** — Linux·WSL에서 잠자기 후 끊긴 연결을 3분간 기다리던 문제를 고쳤다. Linux에서 `node_modules` 같은 큰 무시 폴더가 있는 저장소에서 Bash가 느려지던 문제도 고쳤다. Windows에서 Git Bash가 늦게 시작된 뒤 세션 내내 Bash가 느려지던 문제도 고쳤다.
- **MCP 수정 묶음** — 고친 문제는 다음과 같다.
  - API가 거부하는 입력 스키마 때문에 "JSON schema is invalid" 오류가 나던 문제
  - @-멘션한 리소스가 첨부되지 않던 문제
  - subagent 하나가 끝날 때 다른 쪽이 아직 쓰는 MCP 서버까지 꺼지던 문제
  - `/mcp` 목록이 플러그인 서버를 내장 서버로 보여 주던 문제
  - 같은 URL을 쓰는 connector가 누락되던 문제
  - `easel` 차단 경고가 매번 뜨던 문제
- **Code Mode 수정·개선** — 수백 개 파일을 읽은 뒤 길게 멈추던 문제를 고쳤다. 차트 도구 실패, 턴 종료 요청을 무시하던 문제, thinking 유실, Esc 이후 파일이 복원되지 않던 문제, `/context` 과소 집계도 고쳤다. 이미지·PDF를 보는 방법을 Claude에게 알려 주도록 했고, Esc를 누르면 "Interrupted"로 표시하며, 멈춤 시간도 줄였다.
- **백그라운드 에이전트·세션 수정** — 멈춘 백그라운드 subagent가 다시 살아나던 문제를 고쳤다. 끝난 에이전트를 계속 기다리던 문제와, 계획 승인 후 이전 권한 모드로 깨어나던 문제도 고쳤다.
- **입력 유실 수정** — `/rewind`가 이전 버전 파일을 복원하던 문제를 고쳤다. 권한 승인 때 덧붙인 텍스트·이미지가 사라지던 문제와, fullscreen 모드에서 계획이 도착하면 입력 중이던 내용이 사라지던 문제도 고쳤다.
- **Remote Control 수정** — 휴대폰에서 Stop을 누르면 터미널에 내가 입력한 것처럼 메시지가 뜨던 문제를 고쳤다. 모바일 앱에서 Diff·PR 버튼이 숨거나 상태가 틀리게 보이던 문제도 고쳤다.
- **`claude -p` 수정** — `--continue`로 이어갈 때 SessionStart hook이 설정한 환경변수가 사라지던 문제를 고쳤다. 디스크가 꽉 차면 이제 오류를 출력하고 exit 1로 끝난다. Agent Platform에서 `fastMode` 설정을 무시하던 문제도 고쳤다.
- **LSP 수정** — 응답이 느린 언어 서버를 Esc로 끊을 수 없던 문제를 고쳤다. 언어 서버가 시작되는 중에 여러 호출이 겹치면 실패하던 문제도 고쳤다.
- **내장 도구 수정** — 고친 문제는 다음과 같다.
  - Grep 패턴에 줄바꿈이 있으면 "일치 없음"으로 보고하던 문제
  - BOM이 붙은 Jupyter 노트북을 잘못된 JSON으로 읽던 문제
  - Read에서 쪽 범위를 지정하면 펼친 두 쪽이 겹쳐 보이던 문제
  - HTML 주석이 있는 CLAUDE.md에서 링크 참조 정의가 사라지던 문제
  - Edit가 정상적인 hook 명령을 거부하던 문제
- **Self-hosted runner 수정 묶음** — 세션 무시, prompt cache 유실, 권한 프롬프트 유실, 푸시한 작업 유실, `pkill -f`가 자기 셸을 끄던 문제, 디스크가 꽉 찼을 때의 동작, 403 로그 문구, 경고(warn) 모드가 첫 발견에서 멈추던 문제 등 다수를 고쳤다.
- **UI·기타 수정** — 고친 문제는 다음과 같다.
  - `/stats`가 UTC 기준으로 날짜를 세던 문제(이제 로컬 시간대 기준)
  - `/ultrareview`가 다른 저장소의 코드를 리뷰하던 문제
  - markdown에서 글자가 숨던 문제
  - Mermaid 다이어그램에서 줄바꿈이 빠지던 문제
  - `/config` 선택 화면에 일부 항목만 보이던 문제
  - Monitor가 대화를 메모리에 계속 붙잡고 있던 문제
  - `claude daemon logs`가 끝나지 않던 문제
- **모델 선택 수정** — Bedrock에서 고정한 Opus를 무시하던 문제를 고쳤다. 모델을 바꾼 뒤 시스템 프롬프트가 이전 모델 것으로 남던 문제와, plan 모드에서 subagent가 엉뚱한 모델로 돌던 문제도 고쳤다. `forceLoginOrgUUID`를 쓸 때 일시적 오류 한 번으로 시작이 거부되던 문제도 고쳤다.
- **`max_tokens` 자동 재시도 복원** — 2.1.329에서 제거했던 재시도를 되돌렸다. 요청한 `max_tokens`가 모델이나 게이트웨이 한도를 넘으면 다시 자동으로 재시도한다.
- **로그인 링크 단축** — `/login`, `claude auth login`, `claude setup-token`이 보여 주는 링크가 훨씬 짧아졌다.
- **속도 개선** — Windows에서 Grep·Glob이 빨라졌다. 파일 diff 계산도 빨라졌다.
- **화면 개선 묶음** — 개선 내용은 다음과 같다.
  - `/config` 검색이 더 정확해졌다.
  - `/resume` 목록에서 화면만 열었다 닫은 세션을 뺀다.
  - `/mcp`·`/plugin`에서 Reconnect가 실패하면 원인이 보이는 화면을 그대로 둔다.
  - sandbox 오류, `/ultrareview` 비용 안내, Windows 드라이브 오류의 문구를 개선했다.
- **`/loop`·예약 작업 최대 30일** — 반복 작업이 7일이 아니라 최대 30일까지 돈다. 단, 이번 버전 전에 만든 작업은 그대로 7일에 끝난다.
- **위험한 `rm` 승인 강화** — 루트·홈·최상위 폴더·작업 폴더를 겨냥한 `rm`을 더 많이 승인 대상으로 잡는다. 승인할 사람이 없는 환경에서는 실행을 거부한다.
- **`deniedMcpServers` 이름 항목 범위 축소** — 이름으로 적으면 그 이름의 claude.ai connector만 숨긴다. 같은 URL의 connector를 모두 막으려면 정확한 URL을 적는다.
- **`claude --teleport` 동작 변경** — 일부 환경에서는 브랜치를 직접 바꾸지 않고 바꾸는 데 필요한 git 명령만 출력한다.
- **알 수 없는 모델명의 프롬프트** — 이름에 "sonnet"·"haiku"가 들어 있어도 알 수 없는 모델명이면 짧은 시스템 프롬프트를 쓴다. 모든 모델에 전체 프롬프트를 쓰려면 `CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT=0`을 설정한다.
- **skill `model` 설정 범위 축소** — skill에 `model`을 지정해도 그 skill이 띄운 subagent·fork·압축·`/recap`은 세션 모델로 돈다. 단, `context: fork` skill은 예외다. 또 subagent가 대체 모델(fallback)로 전환되면, 그 subagent가 띄우는 하위 에이전트도 같은 대체 모델을 쓴다.
- **prompt hook 모델 별칭 허용** — prompt hook의 `model` 필드에 `haiku`·`sonnet` 같은 별칭을 쓸 수 있다.
- **`spawn-runner` hook 병렬 실행** — 이전 hook이 끝나기 전에 다음 hook을 시작한다. 동시 실행 수는 `--hook-concurrency`로 정하며 기본값은 4다. Bash diff 생략, checkout hook이 108로 끝나면 즉시 중단하는 동작도 바뀌었다.
- **`/design-sync`·진행 요약 변경** — `/design-sync`의 대체 빌드는 프로젝트에 설치된 Storybook만 쓴다. Claude apps 게이트웨이에서는 subagent 진행 요약을 짧은 메모로 만들어 토큰을 크게 줄인다.
- **[VSCode] 수정 묶음** — 고친 문제는 다음과 같다.
  - 매 프롬프트마다 터미널 창에 포커스가 가던 문제
  - 코드 블록을 복사하면 끝에 줄바꿈이 붙어 붙여넣는 즉시 실행되던 문제
  - 확인 없이 삭제·복원되던 문제
  - Enter 키 오작동
  - macOS 단축키가 동작하지 않던 문제
  - diff 화면의 버튼 오작동
  - 경로에 `#`가 있는 파일의 변경을 놓치던 문제
  - 선택 줄 수가 한 줄 많게 세지던 문제
  - fork한 대화가 옛 프롬프트나 `/loop`를 다시 실행하던 문제
  - advisor 호출 표시 오류

## 🔑 이번 버전의 핵심 키워드
**"동시성과 안정성 대청소"** — 여러 프로세스·세션이 함께 돌 때 생기던 유실·멈춤을 대거 잡고, self-hosted runner와 Enterprise 운영 기능을 넓혔다.

---

# 📜 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- Anthropic Enterprise Admin Console에서 관리하는 조직 로그인 추가: `claude auth login` 뒤에 Claude Code가 조직 설정을 적용하고, 조직의 클라우드 제공자나 게이트웨이를 쓴다
- 요청하면 차트를 그리고 MCP 지표 결과 아래에도 차트를 그리는 내장 mod `easel` 추가. Pro·Max에서, 가능한 경우 Team·Enterprise에서, macOS·Linux에서 동작한다. 자동 차트는 `/config`에서 끈다
- 짧은 로그인 링크가 오류를 내거나 스크립트가 링크에서 값을 읽을 때 전체 링크를 출력하는 `CLAUDE_CODE_FULL_SIGN_IN_LINK=1` 추가
- Self-hosted runner: `--start-dir` / `SELF_HOSTED_RUNNER_START_DIR` 추가. Claude가 저장소 안의 폴더에서 작업을 시작하고, 설정과 hook은 이 옵션이 없을 때처럼 불러온다
- 클라우드·self-hosted runner 세션에서 플러그인 마켓플레이스 저장소가 세션의 저장소가 아니어서 가져올 수 없을 때 안내 추가
- Self-hosted runner: Anthropic이 관리하는 git이 플러그인 자체 저장소를 거부할 때 플러그인 이름과 해결 방법을 알려 주는 안내 추가
- `claude plugin install --json` 결과에 `commandPrinted` 추가(플러그인 설치 명령이 stderr에 출력했으면 true), 그리고 `commandFailed` 추가(오류로 끝났거나, 강제 종료됐거나, 시간 초과일 때)
- self-hosted runner의 `/metrics`에 `claude_code_self_hosted_runner_order_to_registered_seconds` 추가: 오케스트레이터가 띄운 runner에서 작업 지시 발행부터 등록 승인까지 걸린 초
- self-hosted runner의 `/metrics`에 `claude_code_self_hosted_runner_order_to_first_session_seconds` 추가: 세션용으로 시작한 runner에서 작업 지시부터 첫 세션 인계까지 걸린 초
- 아주 긴 대화를 압축한 직후 Claude Code가 최대 몇 분간 멈추던 문제 수정
- WebFetch가 일부 페이지에서 세션을 몇 분간 멈추게 하고, 다른 일부 페이지에서 빈 결과를 돌려주던 문제 수정
- `ExitWorktree`와 worktree 종료 대화상자가 다른 실행 중인 Claude Code 세션이 작업하던 worktree를 지우던 문제 수정
- 여러 Claude Code 프로세스가 동시에 저장할 때 사용자 설정 변경이 사라지던 문제 수정
- 마지막으로 저장된 메시지의 타임스탬프가 없거나 잘못됐을 때 `--continue`·`--resume`이 빈 세션을 열거나 실패하던 문제 수정
- Linux·WSL에서 2분 이상 잠자기 후 첫 프롬프트가 이미 끊긴 연결을 3분간 기다리던 문제 수정
- 많은 MCP 도구가 API가 거부하는 입력 스키마를 가질 때 턴이 "JSON schema is invalid"로 실패하고 세션 파일이 수 MB씩 커지던 문제 수정
- Linux: `node_modules` 같은 큰 무시 폴더가 있는 느린 저장소에서 Bash 명령이 몇 초씩 기다리고 세션 내내 파일 diff를 보여 주지 않던 문제 수정
- Windows: 사용자 시작 파일이 없는 컴퓨터에서 Git Bash 시작에 10~60초가 걸린 뒤 세션 내내 Bash 명령이 느려지던 문제 수정
- 파일을 바꾼 턴 직후 대기 중인 프롬프트 두 개나 겹친 skill이 함께 실행될 때 `/rewind`가 가끔 더 오래된 파일 버전을 복원하던 문제 수정
- 권한 프롬프트를 승인할 때 덧붙인 텍스트·이미지가, 승인된 명령이나 도구가 실패하면 사라지던 문제 수정
- claude.ai connector와 플러그인 서버의 MCP 리소스를 터미널 프롬프트 입력창에서 @-멘션해도 첨부되지 않던 문제 수정
- subagent가 선언한 MCP 서버가, 다른 subagent나 세션이 아직 쓰는데도 그중 하나가 끝나면 종료되던 문제 수정
- 짧은 연결 문제 뒤 Chrome이 열려 있고 로그인돼 있는데도 Claude in Chrome이 "not connected" 상태로 남던 문제 수정
- Amazon Bedrock(Mantle)에서 모델 선택 없이 시작한 터미널 세션이 고정된 Opus 모델을 무시하고, 대체 모델 전환을 알린 뒤에도 사용 불가한 기본 모델을 계속 호출하던 문제 수정
- fullscreen 모드에서 계획이 도착하면 입력 중이던 나머지 내용이 사라지던 문제 수정
- 이름이 다른 claude.ai connector가 같은 서버 URL을 공유하면 누락되던 문제 수정 (anthropics/claude-code#101856)
- 여러 `claude plugin` 명령이 동시에 실행될 때 설치 목록에서 플러그인이 사라지던 문제 수정
- 여러 작업(task) 업데이트가 동시에 실행될 때 작업 의존 관계와 메타데이터가 사라지던 문제 수정
- 디스크가 꽉 찼을 때 불완전한 `~/.claude.json` 백업이 남아 정상 백업을 밀어내던 문제 수정
- 경로 범위 규칙이나 Read 거부 규칙이 있는 프로젝트에서, 코드가 수백 개 파일을 읽은 뒤 Code Mode가 길게 멈추던 문제 수정
- Claude가 Code Mode에서 내장 차트 도구를 호출하면 실패하던 문제 수정
- auto·bypass permissions 모드에서 Code Mode가 스크립트 안 MCP 도구의 턴 종료 요청을 무시하던 문제 수정
- auto 모드에서 스크립트가 skill을 불러온 뒤 mod가 메모를 추가하면 Code Mode가 이전 thinking을 버리고 prompt cache를 다시 쓰던 문제 수정
- Esc와 `/compact` 뒤 Code Mode가 스크립트가 읽었던 파일을 복원하지 않던 문제 수정
- Claude의 첫 답변 전 Code Mode에서 `/context`가 시스템 도구를 적게 세던 문제 수정
- 멈춘 백그라운드 subagent가 가끔 멈춘 상태로 남지 않던 문제 수정
- 앱이나 SDK가 실행한 세션에서, 끝나는 순간 멈춘 백그라운드 에이전트를 Claude가 계속 기다리던 문제 수정
- 계획 승인 후 백그라운드 세션이 가끔 이전 권한 모드로 깨어나던 문제 수정
- Remote Control: 휴대폰이나 웹에서 Stop으로 종료한 백그라운드 에이전트에 대한 메모가 터미널에 내가 입력한 것처럼 보이던 문제 수정
- Remote Control: 대화 중간에 켰을 때 모바일 앱이 Diff·pull request 버튼을 숨기거나 멈춘 세션을 작업 중으로 보여 주던 문제 수정
- `claude -p --continue`에서 SessionStart hook이 쓴 환경변수가 사라지던 문제 수정
- 출력이 꽉 찬 디스크의 파일로 갈 때 `claude -p`가 메시지 없이 0으로 종료하던 문제 수정: 이제 오류를 출력하고 1로 종료한다. 단 꽉 찬 NFS export는 감지하지 못할 수 있다
- `/context` 뒤 첫 메시지 전에 모델을 바꾸면 시스템 프롬프트가 이전 모델의 지침을 유지하던 문제 수정
- 턴 도중 모델이 바뀐 뒤 Claude가 가끔 커밋 attribution 알림에 답하고 턴을 일찍 끝내던 문제 수정. managed settings가 PR attribution 줄을 지정한 경우에는 여전히 생길 수 있다
- 느리거나 멈춘 언어 서버를 기다리는 LSP 도구 호출을 Esc로 끝낼 수 없던 문제 수정
- 언어 서버가 시작 중일 때 여러 호출이나 편집이 도착하면 LSP 도구 호출과 진단이 실패하던 문제 수정
- `/mcp`가 플러그인 서버를 내장으로 표시하던 문제 수정: 이제 "Plugin MCPs" 아래에, `--mcp-config`와 내장 서버는 "Other MCPs" 아래에 표시되고, 서버 페이지에 해당 플러그인 이름이 나온다
- MCP 허용·거부 목록이 내장 차트 도구를 제외할 때 시작할 때마다 "MCP server blocked by enterprise policy: easel" 경고가 뜨던 문제 수정. 도구는 계속 차단된다
- `/stats`가 새 활동을 로컬 시간대가 아닌 UTC 날짜로 세던 문제 수정
- 셸이 다른 저장소로 이동한 뒤 `/ultrareview`가 실패하거나 엉뚱한 코드를 리뷰하던 문제 수정: 이제 멈추고 두 폴더를 모두 알려 준다
- multiline 모드 없이 패턴에 줄바꿈이 있으면 Grep이 일치 없음으로 보고하던 문제 수정. 이제 거부된 패턴을 알려 준다
- BOM이 붙어 저장된 Jupyter 노트북을 Read·NotebookEdit 도구가 잘못된 JSON으로 보고하던 문제 수정
- HTML 주석이 있는 CLAUDE.md와 메모리 파일에서 링크 참조 정의가 사라지던 문제 수정
- 실행 중인 Monitor가 끝날 때까지 이전 대화를 메모리에 붙잡고 있던 문제 수정
- 일부 Claude Desktop 서드파티 제공자 세션(예약 작업 제외)에서 긴 대화 뒤 컨텍스트 창보다 큰 PDF가 오면 "Prompt is too long"으로 턴이 끝나던 문제 수정
- 같은 이름을 선언한 사용자·프로젝트 agent 파일 두 개 중 무엇을 고를지가 파일 검색 순서에 따라 달라지던 문제 수정
- 로그 파일이 없을 때 git 저장소 안에서 `claude daemon logs`가 끝나지 않던 문제 수정
- 문단 뒤쪽에서 이모지 앞에 백슬래시가 오면 markdown이 굵게·기울임 텍스트 뒤 글자 한두 개를 숨기던 문제 수정
- Claude 설정 파일의 정상적인 hook 명령을 Edit가 거부하던 문제 수정
- 쪽 범위를 지정한 `Read`가 스캔한 두 쪽 펼침면의 양쪽 절반을 각 쪽에 모두 보여 주던 문제 수정
- HTML artifact의 Mermaid 다이어그램에서 줄바꿈과 클래스 스테레오타입이 빠지던 문제 수정
- 24줄 fullscreen 창에서 `/config`의 Project instructions 선택 화면이 네 선택지 중 하나만 보여 주던 문제 수정
- `opusplan`이나 `haiku`를 쓰는 plan 모드에서 subagent의 하위 subagent·fork가 plan 모드 모델로 돌던 문제 수정
- 게이트웨이가 작고 빠른 모델을 거부할 때 WebFetch 페이지 요약이 `/effort` 수준을 무시하던 문제 수정
- Google Cloud Agent Platform의 `claude -p`가 모델이 `ANTHROPIC_MODEL`이나 설정 파일에서 올 때 `--settings '{"fastMode":true}'`를 무시하던 문제 수정. 이제 이런 실행은 fast mode 가격으로 과금된다
- `forceLoginOrgUUID` 아래에서 일시적 서버 오류나 연결 끊김 한 번으로 시작이 거부되던 문제 수정
- `claude mcp remove`가 claude.ai connector에 대해 방법을 알려 주지 않던 문제 수정: 이제 /mcp에서 끄거나 claude.ai에서 지우라고 안내한다
- claude.ai에 서버 URL의 쿼리를 뺀 주소로 connector가 있을 때 /mcp의 "Connect on claude.ai" 확인이 "not connected"라고 하던 문제 수정
- 보류된 계정에서 `/install-github-app`·`/design-login`이 보류 안내와 이의 제기 링크 대신 일반 실패를 보여 주던 문제 수정
- 세션을 백그라운드로 옮기면 실행 중인 MCP 작업이 멈춘 것으로 보고되던 문제 수정. 이제 백그라운드 세션이 작업을 따라가지만, 서버가 stdio를 쓰거나 헤더를 설정하면 따라가지 못한다
- 실패 보고가 사라졌거나 세션이 같은 runner에 되돌아갔을 때 self-hosted runner가 종료할 때까지 그 세션을 무시하던 문제 수정
- 재시작 때 준비할 수 없는 저장소 목록이 바뀌면 self-hosted 세션이 prompt cache와 이전 thinking을 잃던 문제 수정
- Self-hosted runner: telemetry가 꺼진 세션에서 새 runner가 권한 프롬프트를 넘겨받으면 그 뒤의 도구 호출이 결과 없이 사라지던 문제 수정
- `--push-outcome-on-release`가 설정된 큰 저장소에서 재개한 self-hosted runner 세션이 푸시한 작업 없이 시작하던 문제 수정
- Claude Code가 시작할 때마다 멈추고 `--startup-timeout-min`이 2~약 6일 때 self-hosted runner 세션이 작업 중으로 표시되던 문제 수정
- Linux self-hosted runner 세션에서 `pkill -f`가 자기 셸을 exit code 144로 끝내거나 runner를 끝내던 문제 수정 (`--ignore-ancestors`를 지원하는 `pkill` 필요)
- telemetry가 꺼져 있거나 서드파티 제공자를 쓸 때 self-hosted runner의 예약 작업에 소유자에게 알릴 도구가 없던 문제 수정
- Self-hosted runner: 느린 `spawn-runner` hook 하나 때문에 오케스트레이터가 빈 슬롯의 세션을 가져가지 못하던 문제 수정. 이제 슬롯이 비어 있는 동안 4~6초마다 폴링한다
- Self-hosted runner: IP 허용 목록 등에서 온 403이 잘못된 secret·token으로 기록되던 문제 수정. 이제 대부분의 해당 로그가 서버가 준 이유로 시작하므로, 옛 문구에 맞춘 로그 알림은 고쳐야 한다
- self-hosted runner의 저장소 설정 warn 모드가 대부분 종류에서 첫 발견에서 멈추던 문제 수정: 이제 세션당 최대 50건까지 계속하고, 일찍 멈추면 알려 준다
- Self-hosted runner: 꽉 찬 디스크에서 시작한 runner가 세션을 받아 실패시키던 문제 수정. 이제 공간이 생기길 기다리고, 작업 지시로 시작하지 않았다면 1분간 세션이 없을 때 1로 종료한다
- Self-hosted runner: runner 컴퓨터에 git 자격 증명이 없는데 시작 실패 시 재시도를 권하던 문제 수정. 이제 누구에게 요청할지와 저장소가 잘못됐을 때 할 일을 알려 준다
- runner가 한 번도 폴링에 성공하지 않았는데 self-hosted runner의 `last_poll_age_seconds`가 0으로 나오던 문제 수정
- 조직 이름이 없는 건너뛴 예약 작업 안내 수정: 실행 중인 세션 안의 `/resume`으로는 작업이 실행되지 않으므로 `--resume`으로 Claude Code를 시작하라고 안내한다
- `claude plugin validate`가 mod의 `AbovePrompt`·`AbovePromptList` hook이 VS Code에서 실행되지 않는다고 잘못 경고하던 문제 수정
- Claude Design이 파일을 바뀐 이름으로 저장하면 `/design-sync`가 방금 올린 파일을 지우던 문제 수정
- `max_tokens`가 모델이나 게이트웨이 한도를 넘을 때의 자동 재시도를 없앴던 2.1.329의 변경을 되돌림
- /login, `claude auth login`, `claude setup-token`이 보여 주는 claude.ai 로그인 링크 개선: 훨씬 짧아졌다
- Windows: 로컬 경로에 대한 내장 ripgrep 검색마다 콘솔 호스트를 띄우지 않아 Grep·Glob 속도 개선
- 파일 diff 속도 개선
- `/config` 검색 개선: 입력한 글자로 시작하는 설정이 대부분 먼저 나오고, "effort"로 Model을, "dark"·"light"로 Theme를 찾는다
- `/resume` 개선: `/model` 같은 화면만 열고 나간 세션은 더 이상 목록에 나오지 않는다
- `/mcp`·`/plugin`의 Reconnect 개선: 서버가 여전히 실패하거나 로그인이 필요하면 원인이 보이는 상태로 서버 페이지가 열려 있다
- macOS에서 sandbox 거부 목록이 너무 길 때의 오류 개선: 긴 목록과 줄이는 방법을 알려 준다
- fullscreen 모드의 `/plugin` 개선: 오류가 있는 플러그인 페이지가 그 오류부터 보여 준다
- Team·Enterprise 요금제의 `/ultrareview` 비용 확인 개선: 남은 월 지출 한도가 보통 리뷰 비용보다 적으면 남은 금액을 알려 준다
- Amazon Bedrock이나 Google Cloud Agent Platform의 self-hosted runner 세션이 계정이 첫 모델을 거부해 다른 기본 모델로 시작하면 그 사실을 알리도록 개선
- Windows: Claude Code가 확인할 수 없는 드라이브에 세션 폴더가 있을 때의 오류 개선: 이유와 재시도가 도움이 되는지를 알려 준다
- Code Mode 개선: 이미지·PDF를 보는 방법을 Claude에게 알려 준다
- Code Mode 개선: Esc 뒤 빨간 오류 대신 멈춘 명령 아래에 "Interrupted"를 보여 준다
- Code Mode 개선: subagent 스크립트가 수천 번 도구를 호출한 뒤 터미널이 멈추는 시간이 크게 줄었다
- 반복 예약 작업과 `/loop`가 세션이 유지되는 동안 7일이 아니라 최대 30일까지 돌고, 끝날 때 알리도록 변경. 이번 릴리스 전에 만든 작업은 여전히 7일에 끝난다
- 루트·홈·최상위 폴더·작업 폴더를 겨냥한 더 많은 `rm` 명령이 승인을 요구하도록 변경. 응답할 사람이 없으면 거부한다
- `deniedMcpServers` 이름 항목이 같은 URL의 다른 connector가 아닌 이름 붙은 claude.ai connector만 숨기도록 변경. 모두 막으려면 정확한 URL을 거부한다
- 일부 환경에서 `claude --teleport`가 브랜치 전환을 실행하지 않고 git 명령을 출력하도록 변경. `-p`와 함께면 직접 전환할 때까지 1로 종료한다
- "sonnet"·"haiku"가 들어간 알 수 없는 모델명이 다른 알 수 없는 이름처럼 짧은 시스템 프롬프트를 쓰도록 변경. `CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT=0`이면 모든 모델이 전체 프롬프트를 쓴다
- Claude가 `model` 설정과 함께 실행하는 skill(`context: fork` skill 제외)이 subagent·fork·압축·`/recap`을 세션 모델로 두도록 변경
- subagent의 대체 모델이 이어지도록 변경: 그 뒤 시작하는 모델 미지정 에이전트와 fork는 대체 모델로 돌고, 그들이 시작하는 에이전트는 그 Bedrock 리전을 쓴다
- Self-hosted runner: `spawn-runner` hook이 이전 hook이 아직 실행 중일 때도 오케스트레이터당 `--hook-concurrency`(기본 4)까지 시작하도록 변경. 동시 실행이 안 되는 hook이면 1로 설정한다
- Self-hosted runner: Bash 명령이 필요 없을 때 파일 diff를 건너뛰도록 변경하여 transcript에 diff가 없을 수 있다. 모든 diff가 필요하면 managed settings에서 `bashEditDiffEnabled`를 true로 설정한다
- checkout hook이 상태 108로 끝나면 self-hosted runner가 다른 runner를 시도하지 않고 즉시 세션 시작을 멈추도록 변경
- prompt hook의 `model` 필드에 `haiku`·`sonnet` 같은 모델 별칭을 허용하도록 변경
- `/design-sync`의 참조 Storybook 대체 빌드가 프로젝트에 설치된 Storybook만 쓰도록 변경
- Claude apps 게이트웨이에 로그인한 터미널 세션에서 subagent 진행 요약을 전체 대화 대신 짧은 메모로 작성해 토큰을 크게 줄이도록 변경
- [VSCode] 마지막 답변 뒤에서 대화를 가르는 `/fork` 추가 (anthropics/claude-code#69272)
- [VSCode] 실행 중인 workflow가 있는 에이전트 지도를 여는 `/workflows` 추가
- [VSCode] `claudeCode.escapeStopsClaude` 설정 추가. 끄면 Escape가 Claude를 멈추지 않는다 (anthropics/claude-code#91536)
- [VSCode] 메시지가 고정되지 않고 스크롤되도록 하는 `claudeCode.pinPrompt` 설정 추가
- [VSCode] 컨텍스트 표시가 나타나는 시점을 정하는 `claudeCode.contextUsageThreshold` 설정 추가 (anthropics/claude-code#93036)
- [VSCode] 키 바인딩과 확장을 위해 "Open in Side Bar" 명령에 `prompt` 인자 추가
- [VSCode] 세션 그룹 메뉴에 위로 이동·아래로 이동 추가 (anthropics/claude-code#98654)
- [VSCode] 연결된 터미널 세션의 프롬프트마다 VS Code가 터미널을 열고 포커스하던 문제 수정
- [VSCode] 코드 블록 복사 시 끝에 줄바꿈이 붙어 붙여넣으면 명령이 실행되던 문제 수정 (anthropics/claude-code#96976)
- [VSCode] `/rewind`에서 Enter를 누르고 있으면 파일이 복원되고, Remove·Delete를 더블클릭하면 메모리·MCP 서버·플러그인 마켓플레이스가 확인 없이 제거되던 문제 수정
- [VSCode] 질문 카드에서 Enter가 포커스된 선택지 대신 이전 답을 보내고, "Other" 답 뒤 화살표 키가 동작하지 않던 문제 수정. 답한 질문은 내 선택으로 다시 열린다
- [VSCode] Enter를 누르고 있으면 쓰다 만 메시지가 전송되거나 입력 중인 slash 명령이 실행되던 문제 수정
- [VSCode] macOS의 이름 바꾸기 입력창과 대화상자에서 Cmd+A, C, V, X, Z가 동작하지 않던 문제 수정
- [VSCode] macOS 메시지 입력창에서 Ctrl+F·Ctrl+P가 커서를 옮기지 않던 문제 수정
- [VSCode] 새 창으로 옮긴 제안 diff에서 Accept·Reject 버튼이 동작하지 않던 문제 수정
- [VSCode] Accept·Reject Proposed Changes가 채팅·터미널 탭·다른 파일 위에 나오던 문제 수정. 이제 제안 diff에만 나온다
- [VSCode] 느리게 시작한 Claude 탭이 입력 중이던 파일의 키보드 포커스를 가져가던 문제 수정
- [VSCode] macOS·Linux에서 경로에 `#`, `?`, `%20`이 있는 파일(예: `C#` 폴더)의 저장 안 한 변경과 새 문제를 놓치던 문제 수정
- [VSCode] 줄 전체 선택 시 선택 칩·@-멘션·Claude에 전달되는 내용이 한 줄 더 세지고, 파일 링크가 범위의 마지막 줄을 빠뜨리던 문제 수정
- [VSCode] 패널에서 fork한 대화가 창을 새로 고친 뒤 답하지 않은 옛 프롬프트를 저절로 다시 실행하던 문제 수정
- [VSCode] fork한 대화가 원래 대화의 `/loop` 일정을 한 번 더 실행하던 문제 수정
- [VSCode] 새로 신뢰한 폴더의 CLAUDE.md와 설정 없이 세션이 계속 실행되는데도 /clear가 아무 표시를 하지 않던 문제 수정
- [VSCode] 텍스트 선택을 가장자리 밖으로 끌면 대화상자가 닫히고 입력한 텍스트가 사라지던 문제 수정
- [VSCode] advisor 호출이 "Unsupported content type"으로 표시되던 문제 수정 (anthropics/claude-code#73499, anthropics/claude-code#64158, anthropics/claude-code#90471, anthropics/claude-code#73637)
- [VSCode] 세션 목록이 사이드바 채팅 세션의 상태를 보여 주지 않던 문제 수정 (anthropics/claude-code#93898)
- [VSCode] 단어를 빠르게 더블클릭하면 계획 미리보기의 Add Comment 버튼이 사라지던 문제 수정
- [VSCode] Edit Notebook Cell 줄의 긴 줄 잘림, 좁은 패널에서 권한 규칙이 짓눌림, 잘 안 보이는 질문 카드 표시, 신뢰 프롬프트를 거절한 뒤 메뉴가 채팅을 밀어내던 문제 수정
- [VSCode] 보류된 계정으로 로그인할 때 보류 안내와 이의 제기 링크 대신 일반 실패를 보여 주던 문제 수정

---

## 🎯 챌린지

이번 버전에서 내 환경에 적용해볼 만한 항목입니다.

### 1. 체인지로그 동기화의 실패 감지 보강
- **파일**: `~/.claude/skills/claude-changelog-sync/` (버전별 문서를 만드는 스크립트)
- **근거**: 이번 버전부터 `claude -p`는 디스크가 꽉 차면 0 대신 exit 1로 끝난다. 매일 08:00에 cron으로 `claude -p --model opus`를 돌리므로, 종료 코드가 0이 아니면 해당 버전 파일을 저장하지 않고 실패로 기록하게 바꾼다. 빈 문서나 잘린 문서가 `~/claude-ver-doc/`에 쌓이는 것을 막는다.
- **난이도**: ★☆☆ (약 10분)

### 2. 안 쓰는 claude.ai connector 숨기기
- **파일**: `~/.claude/settings.json`
- **근거**: 지금 Asana·HubSpot·monday.com 등 인증되지 않은 connector 20여 개가 세션마다 목록에 뜬다. 이번 버전부터 `deniedMcpServers`에 이름을 적으면 그 connector만 정확히 숨긴다. 쓰지 않는 connector 이름을 적어 두면 세션 시작 목록이 짧아진다.
- **난이도**: ★☆☆ (약 10분)

### 3. skill의 `model` 지정 점검
- **파일**: `~/.claude/skills/*/SKILL.md` (frontmatter의 `model` 줄)
- **근거**: 이번 버전부터 skill에 `model`을 지정해도, 그 skill이 띄운 subagent·압축·`/recap`은 세션 모델(현재 `opus`)로 돈다. 단 `context: fork` skill은 예외다. "모든 subagent는 Opus" 규칙(§5)과 어긋나는 `model` 지정이나 `context: fork` 조합이 있는지 찾아 정리한다.
- **난이도**: ★★☆ (약 15분)
