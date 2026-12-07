# Claude Code v2.1.337

> 배포일: 2026-12-05
> 작성일: 2026-12-07

---

# 요약본

## 신기능 (6건)
- **`/plugin install <git 주소>`** — 터미널에서 `git@`, `https://`, `owner/repo` 주소를 입력하거나 붙여 넣어 플러그인을 설치하고 바로 쓴다.
- **mod UI 요소 확장** — mod 패널에 `overflowY="scroll"`, `ui.key` 의 미지정 코드 키, 실행 중인 `Progress` 의 스피너, mod Markdown 안의 클릭 가능한 파일 경로가 추가됐다.
- **mod 그림 카드** — 터미널에서 `Button` 하나에 `Box` 와 `Image` 요소를 담아 하나의 컨트롤로 쓴다.
- **hook 의 MCP 서버 정보에 `built_in` 추가** — Claude Desktop 이 자체 서버에 이 값을 붙인다. 이 중 일부는 명령을 실행하거나 컴퓨터를 조작한다.
- **스킬 "Run in background"** — Desktop, 클라우드, Remote Control 세션에서 실행 중인 스킬을 백그라운드로 보낸다. 서드파티 제공자는 제외한다.
  - 프런트매터에 `background: false` 를 두면 대화 안에 남는다.
- **[VSCode] 대기 세션 알림의 View 버튼** — 같은 패널에서 다른 세션 뒤에 대기 중인 세션의 알림에서 바로 이동한다.

## 개선/수정 (16건)
- **auto mode 동작 변경** — 안전 검사가 돌지 못하면 VS Code, 데스크톱 앱 Code 탭, 백그라운드 에이전트에서 거부하지 않고 대부분 승인을 묻는다. `claude -p` 와 SDK 실행은 이 경우 `is_error: true` 와 exit 1 로 끝난다. `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` 로 끈다.
- **auto mode 안내 개선** — 게이트웨이, 클라우드 제공자, self-hosted runner 에서 안전 검사가 거부되면 원인과 해결 주체를 알린다. "yes" 같은 짧은 답을 Claude 의 질문과 함께 읽는 세션을 넓혔다.
- **대화 안 알림 표시 변경** — 대부분의 경고·오류·안내가 ∷ 표시로 시작해 Claude 의 답과 구분된다.
- **플러그인 개선** — 다른 터미널이나 SessionStart hook 으로 설치한 플러그인을 `/reload-plugins` 없이 불러온다. `/plugin` 사용량 화면이 플러그인 스킬과 그 컨텍스트 비용을 보여 준다. 조직이 막은 플러그인의 옵션 설정을 거부한다.
- **메모리 사용 개선** — 터미널, 데스크톱 앱, VS Code 세션, `claude -p`, Code Mode 스크립트가 MCP 를 많이 부르는 긴 전체 화면 세션의 메모리 사용을 줄였다.
- **압축(compaction) 후 손실 수정** — `git status` 가 느린 폴더의 브랜치·상태 손실, 전체 화면 모드의 이전 메시지 사라짐, 클라우드 세션의 메시지 손실을 고쳤다. 서드파티 제공자에서도 불러왔던 MCP 도구를 다시 불러온다.
- **백그라운드 세션 안정성** — 느리게 시작했을 뿐인 세션이 "Session not responding" 으로 재시작되던 문제, 취소된 턴이 재시작 후 다시 실행되던 문제, Monitor 대기 중 깨어나지 않던 문제를 고쳤다.
- **worktree·subagent 명령 거부 수정** — `tests/eval`, `x/source` 처럼 경로나 브랜치 이름이 들어간 명령을 거부하던 문제를 고쳤다.
- **`/loop` 중복 실행 수정** — 열린 세션을 fork 한 뒤 세션 전용 예약 작업이 두 번 돌던 문제를 고쳤다.
- **`--allowedTools`·`--tools` 회귀 수정** — 옛 도구 이름이나 `*` 만 있으면 실행이 멈추던 2.1.333 회귀를 고쳤다.
- **`/code-review` 의 REVIEW.md 규칙 누락 수정** — 150,000 바이트 초과, 괄호가 들어간 폴더, 큰 저장소에서 규칙을 건너뛰던 문제를 고쳤다.
- **로그인·인증 수정** — 느린 토큰 갱신 후 새 로그인 손실, 다른 세션의 유효한 MCP 로그인 삭제, Enterprise Admin Console 조직의 Bedrock 프록시 `/login` 후 메시지 거부를 고쳤다.
- **macOS computer use 수정** — 줄바꿈으로 끝나는 여러 줄 입력 실패, 한국어·러시아어 키보드에서 붙여넣기·복사·저장 대신 전체 선택이 되던 문제를 고쳤다.
- **Windows 수정** — Git Bash 에서 긴 Bash 명령이 잘리던 문제, 종료 후에도 명령이 남던 문제를 고쳤다.
- **UI·대화 상자 정리** — 권한 프롬프트 문구를 짧게 줄이고, 키 안내 순서와 문구를 통일하고, 대화 상자 줄 수를 줄였다. 열자마자 누른 키·클릭이 무시되던 문제를 고쳤다.
- **[VSCode] 다수 수정·변경** — 키·클릭 무시, 커서 튐, 패널 일부 누락, Windows 로그아웃, 화면 낭독기 문제를 고쳤다. 제안된 diff 를 저장하면 바로 수정을 수락한다.

## 이번 버전의 핵심 키워드
**"auto mode 를 안전하게, 압축 이후를 견고하게"** — auto mode 가 막힐 때 거부 대신 승인 요청과 명확한 안내로 바뀌었고, 압축·백그라운드·플러그인 경로의 손실 버그를 대거 정리했다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- mod 패널의 `overflowY="scroll"`, `ui.key` 의 미지정 코드 키, 실행 중인 `Progress` 의 스피너, mod Markdown 안의 클릭 가능한 파일 경로를 추가했다
- 터미널에 `/plugin install <git 주소>` 를 추가했다: `git@`, `https://`, `owner/repo` 주소를 입력하거나 붙여 넣어 플러그인을 설치하고 바로 쓴다
- mod 용 그림 카드를 추가했다: 터미널에서 `Button` 이 `Box` 와 `Image` 요소를 하나의 컨트롤로 담는다
- hook 이 받는 MCP 서버 정보에 `built_in` 을 추가했다: Claude Desktop 이 자체 서버에 이를 설정하며, 그중 일부는 명령을 실행하거나 컴퓨터를 조작한다
- Desktop, 클라우드, Remote Control 세션에서 실행 중인 스킬에 "Run in background" 를 추가했다(서드파티 제공자 제외). 프런트매터의 `background: false` 는 스킬을 대화 안에 둔다
- 다른 사람이 열 수 있는 artifact 를 Claude 와 artifact 게시 프롬프트가 비공개라고 부르던 경우를 더 고쳤다
- `git status` 가 느린 폴더에서 압축 후 Claude 가 git 브랜치와 상태를 잃던 문제를 고쳤다
- Claude 의 답에서 왼쪽 여백과 함께 복사한 여러 줄 명령을 shell 모드에 붙여 넣으면 제대로 실행되지 않던 문제를 고쳤다
- 길게 붙여 넣은 `!` 명령을 펼치려고 다시 붙여 넣으면 두 번 실행되던 문제를 고쳤다
- 구문 강조가 꺼진 상태에서 탭이 있거나 작은 hunk 가 수천 개인 긴 diff 를 표시할 때 멈추던 문제를 고쳤다
- 시작이 느렸을 뿐인 백그라운드 세션이 "Session not responding" 으로 재시작되던 문제를 고쳤다
- worktree 세션과 subagent 가 `tests/eval`, `x/source` 같은 경로나 브랜치 이름이 들어간 명령을 거부하던 문제를 고쳤다
- 아직 열려 있는 세션을 fork 한 뒤 `/loop` 및 기타 세션 전용 예약 작업이 두 번 실행되던 문제를 고쳤다
- Self-hosted runner: `--push-outcome-on-release` 에서 git 이 푸시된 브랜치를 거부하면, 로컬 브랜치에 푸시 안 된 커밋이 없는 한 재개된 세션에 브랜치가 없던 문제를 고쳤다
- 첫 프롬프트 전에 Claude Code 가 종료되면 빈 Remote Control 세션이 세션 목록에 남던 문제를 고쳤다
- 세션 이름이 페르시아어, 우르두어, 힌디어 단어와 결합 이모지를 zero-width joiner 또는 non-joiner 에서 쪼개던 문제를 고쳤다
- 클라우드와 self-hosted 세션이 재시작 후, 완료된 에이전트를 다시 돌리지 않고 재개할 수 있는 workflow 를 잃었다고 Claude 에게 알리던 문제를 고쳤다
- 자체 effort 수준이 있는 in-process 팀원의 스피너가 리더의 effort 를 표시하고, 턴 사이 압축이 리더의 effort 로 실행되던 문제를 고쳤다
- git 의 `color.ui` 또는 `color.diff` 가 `always` 일 때 `/diff` 가 파일 변경 대신 "No diff content" 를 보여 주던 문제를 고쳤다
- 외부 편집기(Ctrl+G)가 열려 있거나 Claude Code 가 일시 정지(Ctrl+Z)된 동안 음성 받아쓰기가 켜져 있던 문제를 고쳤다
- `--allowedTools` 또는 `--tools` 에 옛 도구 이름이나 단독 `*` 가 있으면 실행이 멈추고, 종료 시 출력되는 resume 명령이 일부 목록에서 거부되던 문제를 고쳤다(2.1.333 회귀)
- 사용량 한도에 걸린 클라우드 세션이 새 알림마다 거부될 요청을 보내던 문제를 고쳤다
- Terminal.app 에서 연결한 백그라운드 세션이 알림을 보낼 때 Terminal 제어 권한을 묻는 macOS 프롬프트가 뜨던 문제를 고쳤다
- Anthropic Enterprise Admin Console 에서 관리되는 조직의 Amazon Bedrock 프록시에 `/login` 한 뒤 메시지가 거부되던 문제를 고쳤다: Claude Code 가 이제 대화로 재시작할 수 있다
- 느린 토큰 갱신 후 `claude auth login` 이 새 로그인을 잃던 경우를 고쳤다
- macOS computer use 가 줄바꿈으로 끝나는 여러 줄 텍스트를 입력하지 못하던 문제를 고쳤다
- 보고서를 만들 수 없을 때 `/feedback`, `/bug`, `/share` 가 "Submitting report…" 에 머물고 입력한 내용을 잃던 문제를 고쳤다
- Windows: Bedrock, Vertex, Foundry, 게이트웨이 로그인, 텔레메트리 꺼짐 환경에서 Git Bash 의 긴 Bash 명령이 잘리던 문제를 고치고, 오류 안내와 임시 폴더로의 `cd` 를 개선했다
- Monitor 감시를 기다리려고 멈춘 백그라운드 subagent 가 감시가 끝나도 터미널에서 깨어나지 않던 문제를 고쳤다
- VS Code, Claude Desktop, Remote Control 에서 MCP 서버에 로그인하면 다른 세션이 저장한 유효한 로그인이 삭제되던 문제를 고쳤다
- 사용자 이메일 주소와 SEC 웹사이트 링크가 포함되면 Claude Code 가 MCP 도구로 이메일, 메시지, 캘린더 초대를 보내지 않던 문제를 고쳤다
- 클라우드 세션에서 이름에 영어가 아닌 글자가 있는 첨부 파일(예: 報告.txt)을 Claude 가 이름으로 알아보지 못하던 문제를 고쳤다
- `/feedback` 이 답변 클릭을 무시하고, 너무 큰 transcript 전송을 제안하고, 선택한 transcript 가 빠졌을 때 알리지 않던 문제를 고쳤다
- IDE 확장과 데스크톱 앱의 읽기 전용 보조 프로세스가 `/list-agents` 와 `claude agents` 에 세션으로 나타나고 아무도 읽지 않는 메시지를 받던 문제를 고쳤다
- 부하가 큰 Windows 머신에서 Claude Code 가 종료될 때 명령이 가끔 살아남던 문제를 고쳤다
- 일부 메뉴, 대화 상자, 설문이 열린 직후 누른 키를 무시하던 문제를 고쳤다
- 에이전트 화면에서 돌아오거나 `/tui` 를 쓰거나 세션을 재개한 뒤 전체 화면 모드에서 압축 이전 메시지가 사라지던 문제를 고쳤다
- `/code-review` 가 REVIEW.md 규칙 일부를 건너뛰던 문제를 고쳤다: 150,000 바이트 초과분, 이름에 대괄호나 괄호가 있는 폴더, 때로는 큰 저장소의 모든 폴더
- `/plugin help` 가 명령 목록을 화면에 남기지 않고 닫히던 문제를 고쳤다
- 전체 화면 모드에서 탭, 링크, 제안, 에이전트 행이 나타난 직후나 목록의 "N more" 를 누른 직후 클릭이 무시되던 문제를 고쳤다
- `/plugin tag` 가 예상치 못한 오류 후 "Preparing the tag…" 에 멈추고, 보고서 일부를 Markdown 으로 그리던 문제를 고쳤다
- 화면을 그린 뒤 MCP 서버가 바뀌었을 때 `/mcp` 와 `/plugin` 의 Enable, Disable, Clear authentication 이 잘못 동작하던 문제를 고쳤다
- transcript 저장이 꺼져 있을 때 `/desktop` 이 종료되며 대화를 잃던 문제를 고쳤다. Claude Desktop 이 쓰지 않을 실행 플래그도 알려 준다
- Remote Control 세션을 teleport 하면 복사할 것이 없다고 알리는 대신 빈 세션이 열리던 문제를 고쳤다
- 다른 Claude Code 세션이 연 터미널에서 `claude` 를 실행하면 종료 시 대화를 잃던 문제를 고쳤다
- 데스크톱 앱 Code 탭의 읽기 전용 사이드 채팅이 CLAUDE.md 와 규칙 파일이 더 이상 없다고 Claude 에게 알리던 문제를 고쳤다
- `/plugin` 사용량 페이지가 플러그인의 스킬을 빠뜨리던 문제를 고쳤다: 이제 스킬을 나열하고, 스킬 목록과 같은 방식으로 컨텍스트 비용을 센다
- 시작 시 서버가 두 번째 요청에 rate limit 을 걸면 MCP 서버의 스킬(beta)이 사라지던 문제를 고쳤다
- Claude 의 답이 시작되기 전에 취소된 턴을 백그라운드 세션이 재시작 후 다시 실행하던 문제를 고쳤다
- LLM 게이트웨이 뒤에서 Artifact 도구의 로그인 오류가 세션에 필요한 자격 증명을 해제하라고 안내하던 문제를 고쳤다
- 한국어, 러시아어 등의 키보드가 켜져 있으면 Mac 의 computer use 가 붙여넣기, 복사, 저장 대신 전체 텍스트를 선택하던 문제를 고쳤다
- 전체 화면 모드가 아닐 때 Claude 작업 중 열린 슬래시 명령 화면 뒤에서 Ctrl+R 이 프롬프트 기록 검색을 시작하던 문제를 고쳤다
- 백그라운드 subagent 가 자기 명령이나 monitor 를 기다리는 동안 "Claude is waiting for your input" 알림이 뜨던 문제를 고쳤다 (anthropics/claude-code#98373)
- 재시작 후 이전 메시지가 다시 실행되면 클라우드 세션이 마지막 압축 이후 메시지를 잃던 문제를 고쳤다
- API 가 advisor 의 모델을 거부하면 모든 메시지에서 대화가 실패하던 문제를 고쳤다. 이제 advisor 없이 재시도한다
- 투약·수유처럼 시각이 붙은 기록을 남기는 새로 만든 artifact 페이지가 기록 시각 대신 페이지 로드 시각을 저장하던 문제를 고쳤다. 이전에 만든 페이지는 여전히 그렇다
- 최신 Opus 모델이 활성화되지 않은 Amazon Bedrock (Mantle) headless 실행에서 `--model default` 가 실패하던 문제를 고쳤다
- 파일 이름에 대괄호나 별표가 있으면 클라우드와 `claude remote-control` 세션의 수정 diff 가 다른 파일의 변경을 보여 주던 문제를 고쳤다
- `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` 설정 시 터미널 제목이 빠지던 문제를 고쳤다: 제목마다 모델 요청이 하나씩 들며, `CLAUDE_CODE_DISABLE_TERMINAL_TITLE` 로 끈다 (anthropics/claude-code#106307)
- VS Code 터미널의 Claude Code 가 창 새로고침 후 편집기와 연결이 끊긴 채로 남고, 새로고침이나 `/clear` 후 새 편집기 오류를 받지 못하던 문제를 고쳤다
- thinking 모드 선택기에서 Ctrl+C 를 두 번 누르면 선택기를 닫는 대신 Claude Code 가 종료되던 문제를 고쳤다
- 안전 검사가 돌지 못할 때 auto mode 가 VS Code, 데스크톱 앱 Code 탭, 백그라운드 에이전트에서 동작을 거부하던 문제를 고쳤다: 이제 Claude 가 대부분 승인을 요청한다
- Enterprise Admin Console 조직의 Claude 앱 게이트웨이로 로그인한 사용자에게 지출 한도 경고와 `/usage` 의 한도가 빠지던 문제를 고쳤다
- 언어 설정에 지역이 포함되면("Português (Brasil)", "Brazilian Portuguese" 등) 음성 받아쓰기가 영어로 돌아가던 문제를 고쳤다
- computer use 끄기를 저장하지 못했을 때 `/plugin` 이 알리지 않던 문제를 고쳤다
- `/plugin` 에서 마켓플레이스 제거가 거부됐는데 플러그인이 꺼지거나, 확인 화면에 없던 플러그인이 제거되던 문제를 고쳤다
- hook 이 아직 실행 중일 때 mod 가 다시 그려지면 mod 의 버튼, 링크, 입력란, 목록에 대한 누름·입력·선택이 사라지던 문제를 고쳤다
- Claude 가 폴더를 바꾼 뒤 답의 파일 경로를 클릭하면 "File could not be read" 가 뜨던 문제를 고쳤다
- 대화의 이전 메시지가 flag 처리돼 이후 메시지가 막히던 많은 경우를 고쳤다
- transcript 화면(`ctrl+o`)에서 긴 메시지 깊은 곳에서 시작한 검색을 포기하면 충돌하던 문제를 고쳤다
- 전체 화면 모드의 transcript 검색이 일치 항목을 알리면서 그 위치로 스크롤하지 않던 문제를 고쳤다
- 터미널, 데스크톱 앱, VS Code 세션과 `claude -p` 의 메모리 사용을 개선했다
- 게이트웨이, 클라우드 제공자, self-hosted runner 의 auto mode 를 개선했다: 안전 검사가 거부되거나 막힐 수 있으면 Claude 나 세션 오류가 이를 알리고 누가 고칠 수 있는지 말한다
- 전송 중 손상된 스트리밍 답의 감지를 개선해, 불완전한 입력으로 실행되는 도구 호출이 줄었다
- 서드파티 제공자나 텔레메트리·기능 플래그가 꺼진 환경에서 압축 후 MCP 도구 호출을 개선했다: Claude 가 어떤 도구를 불러왔는지 알고 다시 불러온다
- 경로 클릭 시 보이는 파일을 개선했다: 끝까지 스크롤되고, ctrl+x tab 으로 키보드로 스크롤하고 닫으며, 답의 경로는 열 수 있는 곳에만 밑줄이 그어진다
- mod 패널을 개선했다: 탭이 스크롤 위치를 유지하고, 들어가지 않는 탭 수를 세며(`+5 more`), 입력란에 포커스가 있어도 PgUp·PgDn 으로 스크롤한다
- 다른 터미널의 `claude plugin install` 이나 SessionStart hook 으로 설치한 플러그인을 개선했다: 열린 세션이 `/reload-plugins` 없이 불러온다
- 여러 대화 상자의 키 안내를 개선했다: 순서와 문구를 통일하고, 첫 Ctrl+C 가 두 번째 Ctrl+C 의 동작을 알려 준다
- Remote Control, Team·Enterprise 클라우드 세션 등 더 많은 세션에서 auto mode 가 "yes" 같은 짧은 답을 Claude 의 질문과 함께 읽도록 개선했다
- 권한 프롬프트의 간격과 문구를 개선했다: shell 명령과 plan 모드는 더 짧고, 명령은 따로 구분해 보여 준다
- Code Mode 스크립트가 MCP 를 많이 호출하는 긴 전체 화면 세션의 메모리 사용을 개선했다
- Self-hosted runner: 실행할 것 없이 다시 열린 세션은 `--release-idle-session-min` 이 더 빠르면 그 시점에 해제하도록 바꿨다. `ready_idle_sessions` 지표가 이런 세션을 센다
- 대화 안의 경고, 오류, 안내 대부분이 ∷ 표시로 시작하도록 바꿔 Claude 의 답과 구분하기 쉽게 했다
- `claude plugin configure`, `claude plugin install --config`, `/plugin install` 이 조직이 막은 플러그인의 옵션을 거부하도록 바꿨다
- 저장된 로그인이 다른 조직 소속일 때 ← 와 `/background` 가 shell 의 `CLAUDE_CODE_OAUTH_TOKEN` 을 쓰는 세션을 거부하도록 바꿨다
- 설문 등 프롬프트 위의 숫자 단축키가 붙여 넣거나 기록에서 불러온 숫자를 무시하도록 바꿨다. 그 숫자는 프롬프트에 텍스트로 남는다
- Enterprise Admin Console 조직 로그인 시 컴퓨터의 관리형 허용 규칙과 기본 모드를 유지하고, 콘솔에 자체 설정이 없으면 상태 줄과 MCP 서버 목록도 유지하도록 바꿨다
- auto mode 가 동작을 검사하지 못하면 `claude -p` 와 SDK 실행이 `is_error: true` 와 exit 1 로 끝나도록 바꿨다. `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` 로 끈다
- `allowedMcpServers` 가 더 이상 Claude Code 자체 Artifacts 서버를 막지 않도록 바꿨다. `deniedMcpServers` 와 조직의 Artifacts 설정은 여전히 막는다
- 전체 화면 모드에서 터미널 창을 앞으로 가져오는 클릭이 포인터 아래의 탭, 에이전트 행, 제안에도 동작하도록 바꿨다
- 프롬프트를 비우거나 프롬프트 기록을 이동한 직후 `←` 를 한 번만 눌러도 에이전트 화면이 열리도록 바꿨다(두 번 누르기 요구 제거)
- 호스트가 다른 모델 제공자를 요청하거나, plan 또는 accept edits 모드를 기본값으로 하거나, 관리형 설정에서 auto mode 를 금지하면 self-hosted runner 가 이를 Anthropic 서비스에 알리도록 바꿨다
- 대화 상자가 줄을 덜 차지하도록 바꿨다: 입력란에 테두리가 없고, output style 과 테마 메뉴가 더 압축됐다
- [VSCode] 같은 패널에서 다른 세션 뒤에 대기 중인 세션의 알림에 View 버튼을 추가했다
- [VSCode] 전송 실패 시 세션 설문이 입력한 메모를 잃고 감사 인사를 하던 문제를 고쳤다
- [VSCode] 권한 카드, 메시지 상자, diff 아이콘, MCP servers·Manage plugins 같은 대화 상자가 키나 클릭을 무시하던 많은 경우를 고쳤다
- [VSCode] 명령 출력, diff, 권한 카드에서 일반 텍스트가 코드로 보이거나 이상하게 표시되던 문제를 고쳤다: 색상, `wsl.exe` 텍스트, 줄바꿈, 그리고 새 디자인의 탭과 둥근 따옴표
- [VSCode] 원격 창에서 탭 전환 후, 그리고 새 디자인에서 Claude 작업 중 메뉴를 닫거나 Open diff 에서 빠르게 돌아온 후 입력이 메시지 상자에 닿지 않던 문제를 고쳤다
- [VSCode] 신뢰하지 않기로 한 폴더에서 저장된 세션이 숨겨지고, 충돌 오류가 로그 끝부분을 빠뜨리던 문제를 고쳤다
- [VSCode] 바쁜 채팅 패널을 옮기거나 새로고침한 뒤 일부 세션에서 "Loading…" 이 몇 초씩 남던 문제를 고치고, 바쁜 머신에서 VS Code 시작 시 세션 목록이 더 빨리 뜨게 했다
- [VSCode] 주로 새 디자인의 일부 세션에서 패널 일부가 빠지던 문제를 고쳤다: 도구 행, 링크 툴팁, 중단된 명령의 출력, 백그라운드 에이전트의 단계
- [VSCode] SoX 나 arecord 로 빠르게 멈췄다 다시 시작하면 음성 받아쓰기가 마이크를 켜 두고, 일부 Mac 의 첫 창에서 버튼이 빠지던 문제를 고쳤다
- [VSCode] 질문의 "Other" 입력란에서 Escape 가 동작하지 않고, diff 탭에서 수정을 바꿔도 edit 카드가 알리지 않던 문제를 고쳤다
- [VSCode] 조직 게이트웨이 로그인 누락 오류가 패널에서 시작되지 않는 `/login` 을 안내하던 문제를 고치고, 조직 설정을 불러오지 못할 때 "Try again" 을 추가했다
- [VSCode] 권한 프롬프트 응답, 대화 클릭, Find 사용, 대화 상자 닫기 후 보내지 않은 메시지의 커서가 처음으로 튀던 문제를 고쳤다
- [VSCode] 수정으로 선택한 줄이 이동한 뒤 편집기 탭의 채팅이 선택 영역의 옛 줄 번호를 보내던 문제를 고쳤다
- [VSCode] Windows 에서 로그인 갱신 중 창이나 탭을 새로고침하거나 닫으면 로그아웃되던 대부분의 경우를 고쳤다
- [VSCode] 세션으로 돌아왔을 때 대기 중인 프롬프트나 저장된 세션 로딩 중 보낸 답을 화면 낭독기가 놓치고, 일부 링크를 누르면 VoiceOver 가 패널을 벗어나던 문제를 고쳤다
- [VSCode] 사이드바에서 연 클라우드 세션이 로딩되는 동안 빈 채팅이 보이던 문제를 고쳤다
- [VSCode] ripgrep 이 없거나 시간 초과될 때 @ 메뉴 입력 후 파일 검색이 쌓여 CPU 를 계속 쓰던 문제를 고쳤다
- [VSCode] 새 디자인에서 라벨에 코드, 주소, 괄호가 있는 다이어그램이 원본을 보여 주던 문제를 고쳤다
- [VSCode] Windows 에서 US International 키보드의 따옴표 같은 dead key 다음에 Enter 를 누르면 메시지 마지막 글자가 사라지던 문제를 고쳤다
- [VSCode] 세션을 클릭하면 세션 목록 맨 위로 튀던 문제를 고쳤다
- [VSCode] 새 디자인을 개선했다: 세션 화면이 VS Code 고유 목록을 따르며 제목 표시줄에 New session 과 New group 이 있고, 대부분의 도구 텍스트는 "Open in editor" 로만 편집기에서 열린다
- [VSCode] 제안된 diff 를 바꿨다: 먼저 클릭하지 않아도 저장하면 수정을 수락하고, Accept·Reject 아이콘이 Claude 탭 옆에 바로 보인다
- [VSCode] 화면 낭독기를 쓰지 않으면, 열린 메뉴 사용을 멈춘 직후 권한 요청이 뜨도록 바꿨다(최대 20초 지연 제거)
- [VSCode] `vscode://anthropic.claude-code/open` 링크가 5,000자를 넘는 프롬프트를 다시 받도록 바꿨다
- [VSCode] 플러그인 설치 시 기본값 없는 필수 옵션만 묻고, 저장 후 재시작 배너를 띄우지 않도록 바꿨다
- [VSCode] 새 디자인에서 읽기·검색 권한 카드의 프로젝트 밖 읽기 경고를 제거했다
