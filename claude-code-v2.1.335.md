# Claude Code v2.1.335

> 배포일: 2026-12-03
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (16건)
- **`claude mcp add --web`** — 터미널에서 원격 MCP 서버를 claude.ai 커넥터로 추가한다. 유료 플랜 전용.
- **인자 Tab 자동완성** — `/model`, `/effort`, `/mcp`, `/advisor`, `/tui`, `/color` 인자를 Tab으로 완성한다.
  - 이 명령들과 `/plugin`, `/config` 메뉴에서 Enter는 입력한 내용을 실행한다. 화살표로 행을 고른 경우만 그 행을 실행한다.
- **클릭해서 파일 보기** — 전체화면 모드에서 답변이나 도구 행의 파일 경로를 클릭하면 채팅 옆에 해당 줄 위치로 파일이 열린다.
  - 조건: VS Code 밖, git 저장소 안, 창 너비 110열 이상.
- **클라우드 세션의 저장소 플러그인·모드 로드** — 클라우드 세션이 저장소의 `.claude/skills` 안 플러그인과 모드를 불러온다.
  - 훅이 `../`로 자기 플러그인 폴더 밖에 접근하면 실패하고, 셸 명령까지 막을 수 있다.
- **게이트웨이 로그인 마무리** — `/login`에서 조직 게이트웨이의 ID 공급자를 거쳐 로그인을 끝낼 수 있다. SSH 환경이나 화면 없는 Linux에서도 된다.
- **Linux `/desktop`** — Linux 데스크톱에서 `/desktop`, `claude --desktop`을 지원한다.
- **`/claude-api harness-audit`** — 예전 모델에 맞춰 짠 에이전트 하네스 코드(루프 제한, 서브에이전트, 컨텍스트 관리, 주입 리마인더, 세션 시작 코드)를 찾아 diff 형태로 수정안을 낸다.
- **모드 `session.start` 안의 `on()`** — 모드가 `session.start` 훅 안에서 `on()`을 호출할 수 있다. fetch나 MCP 호출 결과에 따라 훅을 등록할 수 있다.
- **`session.stop` 이벤트 출처 정보** — `source`, `via` 필드로 Stop을 누가 보냈고 어떤 경로로 왔는지 알려 준다.
- **`requiredByOrganization`** — `claude plugin list --json`에 조직 필수 플러그인 표시가 추가됐다.
- **`Interrupt` 훅 이벤트** — 턴이 중단될 때 발생한다. 사람, 다른 세션, 시스템 중 누가 멈췄는지 알려 준다.
- **`/access`** — claude.ai 계정이 속한 인증 프로그램(예: Cyber Verification Program)을 보여 준다.
- **`disableWindowsBashCommandSplit` 관리 설정 (Windows)** — Pro·Max에서 `true`면 명령줄 매칭 도구용으로 Bash 명령을 한 인자로 유지한다. 긴 명령은 실패할 수 있다. v2.1.319 이상.
- **[VSCode] 모델 전환 버튼** — 모델을 쓸 수 없어 실패한 답변 아래에 Switch model 버튼이 뜬다. 새 화면(new look) 전용.
- **[VSCode] `claudeCode.openSessionsInActiveGroup`** — 세션 목록에서 연 세션을 새 편집기 그룹이 아닌 현재 그룹에 연다.
- **[VSCode] 창 다시 불러오기 버튼** — "Something went wrong" 페이지에 Reload window 버튼이 추가됐다.

## 개선/수정 (15건)
- **Windows 긴 Bash 명령 잘림 수정** — Git Bash로 가는 긴 명령이 잘리지 않고 통째로 가거나, 메시지와 함께 거부된다. Pro·Max 플랜.
- **`~/.claude.json` 초기화 사고 수정** — 시작할 때 드라이브가 I/O 오류나 타임아웃을 내면 설정 파일이 기본값으로 덮어써지던 문제를 고쳤다.
- **`/import` 의 `CLAUDE.md` 파손 수정** — UTF-8이 아닌 기존 `CLAUDE.md`를 망가뜨리던 문제를 고쳤다.
- **worktree 종료 시 Remove 수정** — 질문 창이 "변경 없음"이라 보여 준 뒤 그동안 생긴 파일·커밋까지 지우던 문제를 고쳤다.
- **worktree 에이전트 동시 시작 오류 수정** — 여러 개를 한꺼번에 띄우면 가끔 "failed to read commondir"로 실패하던 문제를 고쳤다.
- **MCP OAuth 토큰 갱신 수정** — 5분짜리 토큰을 쓰는 서버가 요청마다 토큰을 갱신하던 문제를 고쳤다. 이제 수명이 짧은 토큰은 수명의 절반 동안 쓴다.
- **Enterprise 로컬 MCP 서버 정지** — Enterprise Admin Console에서 "Allow local MCP servers"가 꺼져 있으면 로컬 MCP 서버를 멈춘다. 관리자 허용 목록에 있는 서버는 예외다.
- **computer use 승인 만료** — computer use를 2시간 안 쓰면 승인이 끝난다(클립보드·시스템 단축키는 30분). 승인 후 24시간이 지나면 무조건 끝난다.
- **Bitbucket SSH 처리 변경** — `ssh.bitbucket.org`를 Bitbucket Cloud로 본다. self-hosted runner의 `--git-ssh-rewrite`는 사용자 CLI가 업데이트되기 전에 먼저 업데이트해야 한다.
- **`/mcp enable`·`/mcp disable` 동작 변경** — 서버 이름 없이 쓰면 MCP 화면이 열린다. 전체를 바꾸려면 `all`을 입력한다.
- **`/claude-api prompt-audit` 개선** — 범위가 넓은 "먼저 물어보기" 규칙, "항상 위임하라" 지시, "이전 답은 끝난 것으로 보라" 문구를 잡아낸다. 모델에 필요한 조기 종료 지침은 남긴다.
- **"Autocompact is thrashing" 오류 개선** — 컨텍스트를 가장 많이 차지하는 게 `CLAUDE.md` 같은 지침 파일이면 그 이름을 알려 준다.
- **호스트 앱 연결 끊김 처리 개선** — 앱 도구를 실행할 수 없다고 Claude에게 알려서, 도구마다 재시도하지 않고 넘어가게 한다.
- **[VSCode] 모드 메뉴·단축키 변경** — "Edit automatically"를 "Accept edits"로 바꿨다. Windows 단축키는 Alt+Y(Claude 포커스)와 Shift+Alt+Y(새 탭)로 바꿨다.
- **[VSCode] 한중일 첫 단어 깨짐 수정** — 새 화면에서 모델·모드를 고른 뒤 처음 입력한 한국어·일본어·중국어 단어가 깨지던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"세션 바깥으로 넓히고, 데이터 사고는 막는다"** — 원격 MCP·클라우드 플러그인·Linux 데스크톱으로 쓸 수 있는 범위를 넓히고, 설정 파일·`CLAUDE.md`·worktree 데이터가 날아가던 사고와 Windows Bash 명령 잘림을 고친 버전이다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- `claude mcp add --web` 추가: 유료 플랜에서 터미널로 원격 MCP 서버를 claude.ai 커넥터로 추가한다
- `/model`, `/effort`, `/mcp`, `/advisor`, `/tui`, `/color` 인자 Tab 자동완성 추가. 이 명령들과 `/plugin`, `/config` 메뉴에서 Enter는 화살표로 행을 고르지 않는 한 입력한 내용을 실행한다
- 클릭해서 보기 추가: VS Code 밖 전체화면 모드에서, git 저장소 안이고 창 너비가 110열 이상이면 답변이나 도구 행의 파일 경로를 클릭해 채팅 옆에 해당 줄 위치로 파일을 볼 수 있다
- 클라우드 세션이 저장소 `.claude/skills`의 플러그인과 모드를 불러오도록 지원 추가. 훅이 `../`로 자기 플러그인 폴더 밖에 접근하면 실패하고 셸 명령을 막을 수 있다
- `/login`에서 조직 게이트웨이의 ID 공급자를 통해 로그인을 마무리하는 방법 추가. SSH 환경이나 디스플레이 없는 Linux에서도 된다
- Linux: Linux 데스크톱에 `/desktop`, `claude --desktop` 추가
- `/claude-api harness-audit` 추가: 예전 모델용으로 작성된 에이전트 하네스 코드(루프 제한, 서브에이전트, 컨텍스트 관리, 주입 리마인더, 세션 시작 코드)를 찾아 diff로 수정안을 제시한다
- 모드가 `session.start` 훅 안에서 `on()`을 호출하도록 지원 추가. fetch나 MCP 호출 결과에 따라 훅을 등록할 수 있다
- `session.stop` 모드 이벤트에 `source`, `via` 추가: 누가 Stop을 보냈고 어떤 경로로 도착했는지 알려 준다
- 조직이 요구하는 플러그인에 대해 `claude plugin list --json`에 `requiredByOrganization` 추가
- `Interrupt` 훅 이벤트 추가: 턴이 중단될 때 발생하며 사람, 다른 세션, 시스템 중 누가 멈췄는지 알려 준다
- `/access` 추가: claude.ai 계정이 속한 인증 프로그램(예: Cyber Verification Program)을 보여 준다
- Windows: `disableWindowsBashCommandSplit` 관리 설정 추가: Pro·Max에서 `true`면 명령줄을 매칭하는 도구를 위해 Bash 명령을 한 인자로 유지한다. 긴 명령은 실패할 수 있다(v2.1.319 이상)
- 클라우드 세션에서 `/model` 후 Claude 모바일 앱의 모델 버튼이 이전 모델을 유지하던 문제 수정
- self-hosted runner가 서비스가 세션을 보관하거나 가져간 뒤 그 세션을 실패로 보고하던 문제 수정. 이제 세션 후 훅은 대체로 `completed` 또는 `interrupted`를 받는다
- `/schedule`이 조직의 self-hosted 환경을 나열하지 않고, 그 환경을 쓸 수 있는데도 클라우드 환경을 만들던 문제 수정
- 차트가 일부 셀을 잘못 읽던 문제 수정: `(7`을 음수로 그림, `$1.2bn`의 배수 누락, `1e-400`과 잘못된 기간 값을 0으로 처리, 헤더 없는 표의 첫 행 누락
- `claude -p`가 SIGTERM으로 멈출 때 실행 중이던 명령 결과가 세션 기록에서 빠지던 문제 수정
- TaskUpdate가 존재하지 않는 작업에 대한 의존성을 추가됐다고 보고하던 문제 수정
- worktree 격리 에이전트 여러 개를 동시에 시작하면 가끔 "failed to read commondir"로 실패하던 문제 수정
- 관리 설정의 `forceLoginOrgUUID`가 ID를 대문자로 쓰면 자기 조직을 거부하던 문제 수정
- 다른 조직에서 공유된 artifact의 저장 데이터에 Claude가 접근하지 못할 때 Artifact 도구가 소유자 조직 탓으로 돌리던 문제 수정
- Artifact 도구가 페이지의 누락된 소스 파일을 복구한 뒤, 다음 게시 때 대부분 페이지의 기본 스타일이나 body 태그에 대한 사용자 수정을 버리던 문제 수정
- 코드 표시 수정: 일부 CSS 템플릿 리터럴에서 `${` 앞에서 구문 강조가 줄을 끊던 문제, 백틱 바로 앞 `~` 뒤에서 인라인 코드 서식이 사라지거나 링크로 바뀌던 문제
- macOS 샌드박스에서 zsh 명령의 백그라운드 작업마다 "nice(5) failed: operation not permitted"가 출력되던 문제 수정
- 클라우드, self-hosted runner, Remote Control 세션이 재시작된 뒤 권한 프롬프트에서 멈췄던 답변이 다시 실행되던 문제 수정
- 백그라운드 서비스가 죽은 직후 `claude stop`, `claude rm`이 출력도 효과도 없이 종료되던 문제 수정
- Windows에서 Claude Code 경로에 비ASCII 문자가 있으면 Claude in Chrome이 연결되지 않던 문제 수정
- Windows이거나 경로에 공백이 있으면 `/insights`의 보고서 URL이 열리지 않던 문제 수정
- Windows에서 `/setup-vertex` 마법사가 `~\keys\key.json` 형태로 준 서비스 계정 키를 찾지 못하던 문제 수정
- `/terminal-setup`이 끝에 쉼표가 있는 VS Code `settings.json` 업데이트를 거부하던 문제 수정
- `/import`가 UTF-8로 저장되지 않은 기존 `CLAUDE.md`를 망가뜨리던 문제 수정
- 끌어다 놓은 경로를 따옴표로 감싸는 터미널에서, 파일 이름에 아포스트로피가 있는 이미지를 놓으면 첨부 대신 경로가 붙여넣어지던 문제 수정
- 편집기가 설치되지 않았을 때 `/keybindings`, `/plan open`이 파일을 열었다고 보고하고 Ctrl+G가 아무것도 안 하던 문제 수정
- 시작 시 드라이브가 I/O 오류나 타임아웃을 내면 `~/.claude.json`이 기본 설정으로 교체되던 문제 수정
- 게이트웨이가 모델 하나에 `"display_name": null`을 반환하면 `/model`이 게이트웨이 모델을 하나도 나열하지 않던 문제 수정
- 페르시아어·힌디어 단어나 일부 이모지처럼 이름에 폭 없는 문자가 있는 세션을 `claude --resume <name>`, `/resume <name>`이 찾지 못하던 문제 수정
- 선택 텍스트 필드를 채웠다가 다시 비우면 MCP 폼을 수락할 수 없던 문제 수정
- `/config`가 "Show tips"나 "Reduce motion"을 저장하지 못했을 때 알리지 않던 문제 수정
- 관리 설정이 결정하는 플러그인에 대해 `claude plugin list`와 VS Code의 Manage plugins가 켜짐/꺼짐 상태를 잘못 표시하던 문제 수정
- 플러그인의 답 없는 질문이나 답을 기다리는 창 때문에 IDE 확장과 Desktop 앱의 메시지가 최대 1분까지 대기하던 문제 수정
- 요청 실패 후 재시작하면 재시도하거나 수정한 메시지가 클라우드 세션 컨텍스트에 다시 들어오던 문제 수정
- git의 `diff.suppressBlankEmpty`가 켜져 있으면 `/diff`가 빈 줄을 빼고 줄 번호를 잘못 표시하던 문제 수정
- git의 `color.ui`가 `always`일 때 대화 시작 시 Claude가 보는 git status에 터미널 색상 코드가 섞이던 문제 수정
- 클라우드·Remote Control 세션의 추가/삭제 줄 수에서 `++`나 `--`로 시작하는 변경 줄이 빠지던 문제 수정
- API 엔드포인트가 도구 검색을 거부한 뒤에도 `/context`가 MCP 도구를 지연(deferred)으로 표시하던 문제 수정
- 커밋된 변경이 건드리지 않은 폴더에만 REVIEW.md가 있는 저장소에서 대상 없는 `/code-review`가 "REVIEW.md wasn't followed"를 출력하던 문제 수정
- Esc를 누를 때 메시지가 대기열에 있으면 `/rewind`가 멈춘 `context: fork` 스킬의 행을 빼서 그 수정이 이전 프롬프트로 집계되던 문제 수정
- 프로젝트 설정에 지정한 Haiku, Sonnet, Opus 서브에이전트 모델이 Claude Desktop의 Code 탭에서 적용되지 않던 문제 수정
- Stop 후 MCP 폼이 열린 채 남았거나 MCP 링크를 수락한 뒤 Remote Control이 세션을 입력 대기로 표시하던 문제 수정
- 압축된 세션을 재개한 뒤 `/design-sync`와 artifact 업데이트가 팀원의 더 최근 수정을 덮어쓰던 문제 수정
- 첫 로그인 직후 세션을 두 번 시작하기 전까지 `claude plugin marketplace add --claudeai`가 거부하던 문제 수정
- 클라우드·Remote Control 세션이 깨어나거나 재시작할 때 포커스 보기를 잊던 문제 수정
- 재개된 세션(VS Code 포함)이 만료되거나 스스로 끝난 Monitor에 대해 "Background shell command didn't finish"를 표시하던 문제 수정
- 5분짜리 OAuth 액세스 토큰을 쓰는 MCP 서버가 요청마다 토큰을 갱신하던 문제 수정. 이제 수명이 짧은 토큰은 수명의 절반 동안 사용한다
- macOS에서 `NODE_EXTRA_CA_CERTS`의 인증서에 빈 줄이 있으면 샌드박스 `git`이 모든 HTTPS 호스트에서 실패하던 문제 수정
- worktree 종료 질문의 Remove가 아무것도 없다고 보여 준 뒤, 질문이 열려 있는 동안 생긴 파일이나 커밋을 지우던 문제 수정
- macOS에서 손쉬운 사용(Accessibility) 권한을 준 뒤 Claude Code를 재시작하기 전까지 computer use가 "Try again"을 거부하던 문제 수정
- `gh api`로 열거나 병합한 풀 리퀘스트가 기록에서 그렇게 인식되지 않던 문제 수정
- `/background`가 백그라운드 세션이 이어 가는 대화에 자기 명령을 남기던 문제 수정
- 기록을 저장하지 않는 세션에서 깨어난 백그라운드 에이전트가 작업을 잃던 문제 수정
- 모드: 전체화면 밖에서 토스트가 알림 줄의 경고를 밀어내던 문제, `placement: "full"` 창이 오래 기다린 뒤 도킹되던 문제, 패널이 없는데 ctrl+x ctrl+a가 "plugin panel hidden"이라 말하던 문제 수정
- 조직 밖 사람이 편집할 수 있는 대형 디자인 시스템에서 `/design-sync`가 "no design system"으로 멈추던 문제 수정
- 일회성 자동 압축 프롬프트가 기록 검색이나 메뉴 위에 열리던 문제 수정
- macOS에서 Claude 시작 시 터미널이 앞에 있었다면, 턴이 끝난 뒤 computer use가 터미널을 Claude가 쓰던 앱 뒤에 두던 문제 수정
- 유휴 터미널에서 `/exit`하면 세션 재개 시 다른 터미널에서 한 턴이 숨겨지던 문제 수정
- 새 세션에서 `/exit`하면 `--continue`가 열 빈 대화가 남던 문제 수정
- Windows: Git Bash로 가는 긴 Bash 명령이 잘리던 문제 수정. 이제 통째로 전달되거나 메시지와 함께 거부된다(Pro·Max 플랜)
- `/claude-api prompt-audit` 개선: 범위가 넓은 "먼저 물어보기" 규칙, "항상 위임하라" 지시, "이전 답은 끝난 것으로 보라" 문구를 표시하고, 모델에 필요한 조기 종료 지침은 유지한다
- "Autocompact is thrashing" 오류 개선: `CLAUDE.md` 같은 지침 파일이 컨텍스트를 가장 많이 차지하면 그 이름을 알려 준다
- 스크린 리더용 `/usage` 개선: 각 한도의 퍼센트를 두 번이 아닌 한 번만 읽는다
- 호스트 앱 연결이 끊긴 세션 개선: 앱 도구를 실행할 수 없다고 Claude에게 알려 도구마다 재시도하지 않고 넘어가게 한다
- Windows: Git Bash 경로와 실패한 명령에 대해 Claude에게 주는 정보, 작업 폴더 추적 개선(Pro·Max 플랜)
- macOS computer use를 새 안전 규칙으로 업데이트: 더 많은 동작이 거부되고 더 많은 앱의 접근이 줄어든다
- `/claude-api managed-agents-onboard`의 Bug hunter 템플릿을 Claude Console과 같게 동시 에이전트 최대 20개로 업데이트
- `/claude-api` 스킬 업데이트: SDK 오류 코드와 스트림 오류 추가, 재시도 안내 단순화, 속도 제한 헤더 이름과 C# 예외 클래스 수정
- Anthropic Enterprise Admin Console에서 관리되는 조직의 Claude Code가 "Allow local MCP servers"가 꺼져 있으면 로컬 MCP 서버를 멈추도록 변경. 관리자 허용 목록에 있는 서버는 예외
- 조직이 플러그인만 활성화하는 경우 관리 설정 승인 대화상자를 더 이상 표시하지 않도록 변경
- computer use 승인을 2시간 미사용 시 종료(클립보드·시스템 단축키는 30분), 승인 후 24시간이 지나면 항상 종료하도록 변경
- macOS `/mcp`에서 computer use를 켤 때 경고와 함께 대화상자로 먼저 묻도록 변경. 이미 켜 둔 사용자에게는 묻지 않는다
- ssh.bitbucket.org를 Bitbucket Cloud로 취급하도록 변경: 세션 출처를 bitbucket.org로 표시하고, `--teleport`가 이를 매칭하며, OpenTelemetry 저장소 속성이 bitbucket.org로 보고된다
- Self-hosted runner: `--git-ssh-rewrite ssh.bitbucket.org`가 bitbucket.org 출처도 다루도록 변경. 해당 키에 그 저장소 접근 권한이 필요하다. 사용자 CLI보다 runner를 먼저 업데이트할 것
- Amazon Bedrock(Mantle)과 Claude Platform on AWS의 터미널 세션에서 서브에이전트 진행 요약을 짧은 메모로 작성해 토큰을 훨씬 적게 쓰도록 변경
- Read의 PDF 페이지 이미지 변경: 훅과 스크립트는 나중이 아니라 호출과 그 호출이 기다리는 `PostToolUse` 훅이 실행되는 동안 읽어야 한다
- `/status`의 Telemetry 행이 데이터 도착 여부는 알 수 없으므로, 세션이 조직 수집기로 무엇을 보내도록 설정됐는지 표시하도록 변경
- `ssh.bitbucket.org`, `altssh.bitbucket.org` 출처 전송 방식 변경: `--git-ssh-rewrite`에 이 호스트만 적힌 self-hosted runner는 사용자 CLI보다 먼저 업데이트해야 한다. 그렇지 않으면 https로 클론한다
- 터미널에서 서버 이름 없이 `/mcp enable`, `/mcp disable`을 쓰면 MCP 화면을 열도록 변경. 모든 서버를 바꾸려면 `all`을 입력한다
- 메인 모델이 다른 표기의 small fast model인 경우 Bedrock·Mantle 요청이 `ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION`이 아닌 메인 AWS 리전을 쓰도록 변경
- 헤드리스 첫 시작(`-p`, Agent SDK) 중 가져온 플러그인 변경: 다음 시작이나 SDK 리로드 전까지 로드되지 않을 수 있다
- [VSCode] 새 화면에서 모델을 쓸 수 없어 실패한 답변 아래에 Switch model 버튼 추가
- [VSCode] 세션 목록의 세션을 새 편집기 그룹 대신 현재 그룹에 여는 `claudeCode.openSessionsInActiveGroup` 설정 추가
- [VSCode] "Something went wrong" 페이지에 Reload window 버튼 추가
- [VSCode] macOS·Windows에서 이름 변경을 거부하는 폴더에서 저장이 중단되면 `~/.claude/settings.json`이 비어 버리던 문제 수정
- [VSCode] 이름에 "network"가 있거나 npm이 없다고 하는 패키지에 대해 플러그인 설치·업데이트가 소스에 연결할 수 없다고 말하고, git 연결이 끊기면 일반 오류를 보이던 문제 수정
- [VSCode] 이모지 하나를 다른 이모지로 바꾸는 제안 변경을 하나만 거절하면 깨진 문자가 남던 문제 수정
- [VSCode] Windows에서 Claude 작업 중 패널을 옮기거나 Reload Webviews를 실행하면 채팅이 약 7초간 "Loading…"만 보이던 문제 수정
- [VSCode] 자주 다시 그리는 플러그인 문제 수정: 버튼 클릭이 무시되고, 긴 대화가 시간이 갈수록 느려지던 문제
- [VSCode] 새 화면에서 권한 프롬프트의 Yes 클릭이 일부 경우 무시되던 문제 수정
- [VSCode] 새 화면에서 에이전트 기록이나 백그라운드 명령 출력을 닫은 뒤 입력이 사라지던 문제, Escape가 코멘트를 보내는데 계획 카드 힌트가 "Esc to cancel"이라 하던 문제 수정
- [VSCode] 매우 깊게 중첩된 인용이나 목록이 있는 답변에서 패널이 충돌하던 문제 수정
- [VSCode] 명령이 끝난 뒤 채팅이 가끔 새 출력을 따라가지 않던 문제 수정
- [VSCode] Cloud 탭 수정: 열린 폴더가 첫 저장소가 아니면 여러 저장소를 가진 세션이 빠지고, 보관된 세션이 활성처럼 보이던 문제. 이제 Archived sessions 아래에 나온다
- [VSCode] 세션이 400K 자동 압축 창에서 1M으로 돌아간 뒤 컨텍스트 사용량 표시가 가득 찬 것으로 보이던 문제 수정
- [VSCode] 다른 탭·창에서 또는 Claude가 실행 중이 아닐 때 모드를 고른 뒤 새 세션이 이전 권한 모드로 시작하던 문제 수정
- [VSCode] 음성 받아쓰기가 중지하거나 Send를 누르기 직전에 말한 마지막 단어를 빠뜨리던 문제 수정
- [VSCode] Windows에서 채팅을 닫거나 턴 사이에 창을 다시 불러온 뒤에도 개발 서버 같은 대부분의 백그라운드 작업이 계속 실행되던 문제 수정
- [VSCode] 메시지 입력창에 `@t`나 `@te`를 입력하면 브라우저 탭이 파일보다 위에 나열되던 문제 수정
- [VSCode] 깨진 설정 파일 경고가 사용량·오류 배너에 가려지던 문제 수정, 경고에 Open file 링크 추가
- [VSCode] `/memory`가 CLAUDE.md 파일로 이어지지 않던 문제 수정: Memory 대화상자에 Instructions 행이 생겼고, Context usage가 더 이상 제거된 `/agents`를 가리키지 않는다
- [VSCode] 새 화면에서 각 새 탭이나 다시 불러온 뒤 모델·모드를 고르면 첫 한국어·일본어·중국어 단어가 깨지던 문제 수정. 메시지 입력창을 클릭해 입력하면 된다
- [VSCode] 새 화면의 좁은 패널에서 Effort 라벨이 단어 중간에서 줄바꿈되던 문제 수정
- [VSCode] 플러그인 자체 이름이 마켓플레이스 등록 이름과 다르면 Manage plugins가 실행 중인 MCP 서버를 로드되지 않음으로 표시하던 문제 수정
- [VSCode] 권한 요청이 오면 Account & usage 대화상자가 사라지던 문제 수정
- [VSCode] 세션 목록 개선: 그룹 헤더뿐 아니라 그룹 어디에나 세션을 놓을 수 있고, View details가 채팅이 아닌 그 자리에서 Account & usage를 연다
- [VSCode] 새 화면 개선: 세션 보기가 세션을 먼저, 사용 한도를 아래에 보여 주고, `/` 메뉴·우클릭 메뉴·세션 기록·Account and usage가 더 읽기 쉬워졌다
- [VSCode] "Remote Control is active" 메시지가 시작 시 세션이 연결될 때마다 뜨지 않도록, Claude in Chrome이 기본으로 켜진 모든 세션에서 "Browser connected" 배너가 뜨지 않도록 변경
- [VSCode] plan 모드로 둔 세션이 다시 불러오기, 재시작, 세션 기록에서 열 때 plan 모드로 다시 열리도록 변경
- [VSCode] 새 화면에서 `.env` 같은 파일 수정이 예전 화면처럼 Claude가 쓴 텍스트만 보이도록 변경
- [VSCode] 미완성 일본어·중국어 단어를 기다리는 권한 프롬프트가 최대 20초 대기 후 다시 키 입력을 받도록 변경
- [VSCode] `claudeCode.newLook` 설정을 체크박스로 변경
- [VSCode] 모드 메뉴 변경: Desktop·터미널과 같게 "Edit automatically"를 "Accept edits"로 바꿨다. 새 화면은 모드만 나열하고 Effort와 Ultracode는 모델 메뉴와 `/` 메뉴에 있다
- [VSCode] 새 화면의 프롬프트 캐시 시계가 카운트다운 없이 캐시가 만료됐을 가능성이 높을 때나 압축 후에만 보이도록 변경
- [VSCode] 로그아웃 변경: Claude 보기가 열려 있지 않으면 실패한 로그아웃이 오류를 보이고 로그인 상태가 유지될 수 있다. 프로세스 래퍼 뒤에서는 알림이 로그아웃이 실행된 곳을 알려 준다
- [VSCode] Windows가 Ctrl+Esc와 Ctrl+Shift+Esc를 쓰므로 Windows 단축키를 Alt+Y(Claude 포커스)와 Shift+Alt+Y(새 탭)로 변경
- [VSCode] 작업 중 표시와 진행 중 할 일 표시를 별에서 점 세 개로 변경
