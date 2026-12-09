# Claude Code v2.1.340

> 배포일: 2026-12-09
> 작성일: 2026-12-10

---

# 요약본

## 신기능 (6건)
- **`lockedEffortLevel` 관리 설정** — 관리자가 조직 전체의 effort 수준(생각을 얼마나 깊게 할지 정하는 값)을 고정한다. 사용자는 이 값을 바꿀 수 없다.
- **Vertex AI 조직용 Google 로그인** — Anthropic Enterprise Admin Console에서 관리하는 Vertex AI 조직은 `/login`에서 Google 계정으로 로그인한다. 개인 gcloud 자격 증명 대신 이 로그인을 쓴다.
- **설치·저장 실패 경고** — 조직이 지정한 플러그인을 설치하지 못하거나 `claude -p`가 대화 기록(transcript)을 저장하지 못하면 경고를 띄운다.
- **Gateway 관리 기능 강화**
  - `managed.require_loaded_settings`: 조직 설정을 불러오지 않은 Claude Code의 요청을 거부한다.
  - 감사 이벤트(audit event)에 로그인 기록과 요청별 IP 주소·user agent를 남긴다.
  - Claude Desktop이 2026-12-17부터 받지 않는 설정 4개(`chatTabEnabled` 등)를 시작할 때 경고한다.
- **[웹] 명령 실시간 출력** — 일부 클라우드 세션에서 더 많은 명령의 출력을 실행 중에 바로 볼 수 있다.
- **[Claude Tag] Compliance API 기록** — Enterprise 요금제에서 Slack 채널에 Claude를 처음 추가하거나 처음 사용하면 Compliance API에 기록을 남긴다. 기록에는 Slack ID가 포함된다.

## 개선/수정 (22건)
- **accept edits 모드의 `mv` 확인 (동작 변경)** — 이 모드에서는 `mv`를 실행할 때마다 먼저 묻는다. headless·백그라운드·예약 실행은 `Bash(mv *)` 같은 허용 규칙이 있어야 `mv`를 실행한다.
- **auto mode의 MCP 브라우저 동작 차단** — Playwright 클릭처럼 MCP 서버를 거친 브라우저·시뮬레이터 동작을 안전 검사가 위험하다고 표시하면 막는다. 허용 규칙이 있어도 막는다.
- **Windows 백슬래시 처리 변경** — Bash 명령의 백슬래시를 Git Bash와 같은 방식으로 처리한다. 스킬과 지침에 백슬래시 두 개를 연달아 쓴 명령이 있는지 점검해야 한다.
- **Self-hosted runner (호환 깨짐)** — 세션은 `managed-settings.json`에 적힌 클라우드 제공자와 로그인 명령을 쓰고, 비용은 해당 클라우드 요금으로 청구된다. 업데이트 전에 원하지 않는 항목을 지워야 한다. orchestrator는 종료할 때 `--debug-dir`에 쓴 파일을 지운다.
- **macOS computer use 백그라운드 동작** — macOS 15 이상에서 computer use가 백그라운드로 동작해 사용자가 Mac을 계속 쓸 수 있다. 이전 방식으로 돌아가려면 `/config`에서 "How Claude uses the apps you allow"를 바꾼다.
- **계정 처리 변경** — Team·Enterprise 로그인이 만료되면 저장된 Console 로그인으로 넘어가지 않고 대체로 멈춘다. 컴퓨터가 다른 계정으로 로그인하면 Remote Control이 멈추고, 데스크톱 앱은 다른 계정의 이전 메시지 없이 시작한다.
- **플러그인 정책 정비** — 서드파티 마켓플레이스 목록이 바뀌어도 대부분 새 버전이나 재설치 때만 반영된다. git 템플릿의 주소 바꾸기 설정(`insteadOf`)을 적용하지 못하면 다운로드가 실패한다. 파일 맨 위 frontmatter(설정 머리말)가 64 KB를 넘는 스킬·명령·에이전트는 불러오지 않고, `/status`에 해당 파일 이름을 표시한다. 2.1.339 업데이트가 일부 플러그인을 꺼 버리던 문제를 고쳤다.
- **충돌·멈춤 수정** — 다음 상황의 충돌·멈춤을 고쳤다.
  - Apple silicon Mac의 Intel(x64) Linux 컨테이너에서 충돌
  - git이 응답하지 않을 때 멈춤
  - `~/.claude.json`에 잘못된 값이 있을 때 충돌
  - `NODE_OPTIONS`에 `--inspect`가 있을 때 시작하지 않음
  - 아주 좁은 창에서 멈춤
  - 워크플로의 "bad file descriptor" 오류
- **메시지·입력 유실 수정** — 응답 도중 강제 종료한 뒤 이어 간 대화에서 메시지가 빠지는 문제, Remote Control 메시지가 유실되는 문제를 고쳤다. 빠르게 두 번 붙여넣으면 텍스트가 사라지는 문제와 일부 비영어 문자가 깨지는 문제도 고쳤다.
- **Code Mode 수정** — 사용자가 답하기 전에 질문·권한 창이 닫히는 문제, 백그라운드 에이전트 작업 중 메시지가 묶여 있는 문제를 고쳤다. 파일 읽기·편집이 20초를 넘으면 멈추던 대기 한도를 5분으로 늘렸다.
- **MCP 수정** — 원격 서버 응답이 느리면 도구가 계속 사용 불가로 남는 문제, 잘못된 응답 뒤 호출이 멈추는 문제, 이미지가 많은 결과가 잘리는 문제를 고쳤다. Windows에서는 로컬 Python MCP 서버가 Git 같은 다른 프로그램을 실행하면 멈추던 문제를 고쳤다.
- **Hook 수정** — 일부 컴퓨터에서 `localhost` HTTP hook이 거부되는 문제를 고쳤다. 데스크톱 앱에서 이전 메시지를 고친 뒤 SessionStart hook 출력이 Claude에 전달되지 않는 문제도 고쳤다. hook이 바꾼 동작을 auto mode가 대거 거부하던 문제를 고쳤다.
- **데스크톱 앱 수정** — Claude가 실행한 `pkill`·`kill`이 앱을 충돌시키거나 자기 세션을 끝내는 문제를 고쳤다. 사이드 채팅·fork에서 실행 중인 백그라운드 명령이 멈췄다고 잘못 전달되는 문제와 작업 중 `/goal clear`가 동작하지 않는 문제도 고쳤다. artifact를 게시·열기할 수 없거나 없다고 잘못 표시되던 문제를 고쳤다.
- **명령 결과 오보 수정** — 강제 종료된 `grep`·`diff` 결과를 "No matches found"·"Files differ"로 잘못 보고하던 문제를 고쳤다.
- **키 입력·프롬프트 수정** — Chrome·Remote Control 질문 등에서 Ctrl+C·Ctrl+D가 동작하지 않는 문제를 고쳤다. 시작할 때 입력한 메시지가 Remote Control 질문의 답으로 처리되는 문제도 고쳤다. 클라우드 세션에서 Esc가 백그라운드 에이전트까지 멈추는 문제를 고쳤다. Claude 작업 중 재개를 요청한 워크플로도 Esc로 취소할 수 있게 했다.
- **관리 설정 수정** — `maxEffortLevel`·`forceLoginMethod`에 오타가 있으면 경고한다. Enterprise Admin Console이 관리하는 Bedrock·Vertex·Foundry 조직에서도 `/logout`을 쓸 수 있다.
- **기타 수정**
  - 로그인 직후 재시작 없이 computer use를 쓸 수 있다.
  - telemetry를 끈 상태에서 API 오류가 나면 빈 화면으로 오래 기다리던 문제를 고쳤다.
  - security-guidance 플러그인을 켠 조직에서 실행 중인 subagent에 보낸 메시지가 거부되던 문제를 고쳤다.
  - `claude respawn --all`이 이미 실행한 셸 명령을 다시 실행하던 문제를 고쳤다.
  - 실행 중 명령 설명이 힌디어·태국어 등에서 보이지 않던 문제를 고쳤다.
  - Windows에서 연결할 수 없는 네트워크 드라이브나 SSH 위의 명령이 멈추던 문제를 고쳤다.
  - "You should know" 플러그인은 안내를 닫은 이유를 다섯 번에 한 번 정도만 묻는다.
- **성능 개선** — 아주 큰 파일을 조금 고칠 때 diff가 빨라졌다. Windows는 세션당 메모리 사용이 약 4분의 1 줄었고, Bedrock·Vertex·Foundry에서 hook이 더 빨리 시작한다. 클라우드 예약 작업에서 Claude가 웹 페이지를 열어도 되는지 물었는데 아무도 답하지 않으면 해당 페이지를 검색한다.
- **[VSCode] 개선·수정** — 채팅 패널에서 입력이 사라지거나 클릭이 무시되는 문제, 삭제된 세션이 목록에 보이는 문제를 고쳤다. 추천 작업이 해당 세션의 모드가 아닌 기본 모드로 시작하던 문제도 고쳤다. 긴 세션의 메모리 사용과 첫 실행 속도를 개선했고, 시작 화면에 입력이 필요한 세션을 표시한다.
- **[웹] 개선·수정** — Stop을 누른 뒤 Claude가 다시 시작하는 문제를 고쳤다. 초안 PR 예약 작업이 실행되지 않는 문제, 긴 출력과 파일이 열리지 않는 문제, `/output-style`이 거부되는 문제도 고쳤다. 열어 둔 파일이 편집 도중에도 갱신된다. 한 메시지에 이미지를 더 많이 넣을 수 있다. GitHub가 연결되지 않아 실행할 수 없는 예약 작업은 그 이유를 표시한다. 유휴 세션을 보관할 때 확인 창을 대체로 건너뛴다.
- **[Remote Control] 수정** — 사용자 컴퓨터에서만 답할 수 있는 질문을 기다리는 세션은 그 사실을 표시한다(v2.1.326 이상 필요). Open in Terminal·`/teleport`가 빈 세션을 여는 명령을 주던 문제를 고쳤다. 터미널 세션 비용이 $0.00으로 보이는 문제와 바뀌지 않은 줄을 펼칠 수 없던 문제도 고쳤다.
- **[Claude Tag] 수정** — 새 Slack 스레드마다 환경 설정 스크립트가 다시 실행되던 문제를 고쳐 Claude가 더 빨리 시작한다. 네트워크 접근이 제한된 환경에서 채널의 GitHub 저장소를 쓰지 못하던 문제도 고쳤다.

## 이번 버전의 핵심 키워드
**"조직 통제 강화와 안정성 대정비"** — 관리자 잠금 설정과 Gateway 감사 기능을 넣었고, 충돌·멈춤·메시지 유실 문제를 대거 고쳤다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- 관리 설정에 `lockedEffortLevel`을 추가했다. 관리자가 조직의 effort 수준을 고정할 수 있다.
- Vertex AI를 쓰고 Anthropic Enterprise Admin Console에서 관리하는 조직을 위해 `/login`에 Google 로그인을 추가했다. 사용자의 gcloud 자격 증명 대신 이 로그인을 쓴다.
- 조직이 지정한 플러그인을 설치할 수 없을 때, 그리고 `claude -p`가 transcript를 저장할 수 없을 때 경고를 추가했다.
- Gateway: 조직 설정을 불러오지 않은 Claude Code 사용자의 요청을 거부하는 `managed.require_loaded_settings`를 추가했다.
- Gateway: 감사 이벤트에 로그인 기록과 요청별 IP 주소·user agent를 추가했다.
- Gateway: Claude Desktop이 2026년 12월 17일부터 받지 않는 설정 4개(`chatTabEnabled` 등)에 대한 시작 시 경고를 추가했다.
- Apple silicon Mac의 Intel(x64) Linux 컨테이너에서 Claude Code가 충돌하던 문제를 수정했다.
- 응답 도중 Claude Code가 강제 종료된 뒤 이어 간 대화에서 메시지가 가끔 빠지던 문제를 수정했다.
- 종료·세션 재개·worktree 사용 때처럼 git이 응답하지 않으면 Claude Code가 멈추던 문제를 수정했다.
- 빠르게 연달아 두 번 붙여넣으면 텍스트가 사라지던 문제와 일부 비영어 문자가 깨지던 문제를 수정했다.
- 시작 시 입력한 메시지가 Remote Control 질문의 답으로 처리되던 문제를 수정했다.
- 로그인 후 Claude Code를 재시작하기 전까지 computer use를 쓸 수 없던 문제를 수정했다.
- Code Mode가 사용자가 답하기 전에 질문과 권한 프롬프트를 가끔 닫던 문제, 백그라운드 에이전트가 작업 중일 때 메시지를 보내지 않고 붙잡아 두던 문제를 수정했다.
- 파일 읽기·편집이 20초를 넘으면 Code Mode가 멈추던 문제를 수정했다. 이제 최대 5분까지 기다린다.
- telemetry를 끈 상태에서 API 오류가 나면 화면에 아무것도 없이 오래 기다리던 문제를 수정했다.
- hook이 바꾼 여러 동작을 auto mode가 거부하던 문제를 수정했다.
- 원격 서버 응답이 느린 뒤 MCP 도구가 계속 사용 불가로 남던 문제, 잘못된 응답 뒤 호출이 멈추던 문제, 이미지가 많은 결과가 잘리던 문제를 수정했다.
- 일부 컴퓨터에서 `localhost`의 HTTP hook이 거부되던 문제, 데스크톱 앱에서 이전 메시지를 편집한 뒤 SessionStart hook 출력이 Claude에 닿지 않던 문제를 수정했다.
- `/clear`·되감기·fork 뒤 artifact를 게시할 수 없던 문제, 계정 전환 뒤 열 수 없던 문제, 없는 것으로 잘못 보고되던 문제를 수정했다.
- Claude가 실행한 `pkill`·`kill` 명령이 가끔 데스크톱 앱을 충돌시키거나 자기 세션을 끝내던 문제를 수정했다.
- 데스크톱 앱의 사이드 채팅과 fork에서 실행 중인 백그라운드 명령이 멈췄다고 Claude에 전달되던 문제를 수정했다.
- 데스크톱 앱에서 Claude가 작업 중일 때 `/goal clear`가 아무 동작도 하지 않던 문제를 수정했다.
- 강제 종료된 `grep`·`diff`가 "No matches found"·"Files differ"로 보고되던 문제를 수정했다.
- 클라우드 세션에서 Esc를 누르면 가끔 백그라운드 에이전트까지 멈추던 문제를 수정했다.
- security-guidance 플러그인을 켠 조직에서 실행 중인 subagent에 보낸 메시지가 거부되던 문제를 수정했다.
- 업데이트로 일부 플러그인이 꺼지던 문제를 수정했다(2.1.339 회귀).
- `claude respawn --all`이 이미 실행한 셸 명령을 반복하던 문제, 업데이트 뒤 끝난 백그라운드 세션을 이전 버전에 남겨 두던 문제를 수정했다.
- Chrome·Remote Control 관련 프롬프트 등 일부 프롬프트에서 Ctrl+C·Ctrl+D가 동작하지 않던 문제를 수정했다.
- 관리 설정의 `maxEffortLevel`·`forceLoginMethod` 오타가 경고 없이 무시되던 문제를 수정했다.
- Anthropic Enterprise Admin Console에서 관리하는 조직의 Bedrock·Vertex·Foundry에서 `/logout`을 쓸 수 없던 문제를 수정했다.
- `~/.claude.json`에 잘못된 값이 있으면 Claude Code가 충돌하던 문제를 수정했다.
- `NODE_OPTIONS`에 `--inspect`가 있으면 Claude Code가 시작하지 않던 문제를 수정했다.
- 워크플로가 가끔 "bad file descriptor" 오류로 멈추던 문제를 수정했다.
- 아주 좁은 창에 긴 파일이나 notebook 셀을 표시할 때 멈추던 문제를 수정했다.
- 힌디어·태국어 등 일부 언어에서 실행 중인 명령의 설명이 표시되지 않던 문제를 수정했다.
- Remote Control: Claude가 메시지를 읽기 전에 Claude Code가 닫히거나 재시작하면 메시지가 유실되던 문제를 수정했다.
- Windows: 로컬 Python MCP 서버의 도구가 Git 같은 다른 프로그램을 실행하면 멈추던 문제를 수정했다.
- Windows: 연결할 수 없는 네트워크 드라이브나 SSH에서 명령이 멈추거나, 중지한 뒤에도 계속 실행되던 문제를 수정했다.
- 아주 큰 파일의 작은 편집에 대한 diff 속도를 개선했다.
- 클라우드 예약 작업을 개선했다. Claude가 웹 페이지를 열어도 되는지 물었는데 아무도 답하지 않으면 그 페이지를 검색한다.
- Windows: 세션당 메모리 사용을 약 4분의 1 줄였고, Bedrock·Vertex·Foundry에서 hook이 시작하는 속도를 개선했다.
- accept edits 모드가 모든 `mv` 전에 묻도록 변경했다. 이 모드의 headless·백그라운드·예약 실행에는 `Bash(mv *)` 같은 허용 규칙이 필요하다.
- auto mode가 Playwright 클릭 같은 MCP 서버의 브라우저·시뮬레이터 동작을 안전 검사가 표시하면, 허용 규칙이 있어도 막도록 변경했다.
- macOS 15 이상의 computer use가 백그라운드에서 동작하도록 변경했다. 사용자는 Mac을 계속 쓸 수 있다. 되돌리려면 `/config`에서 "How Claude uses the apps you allow"를 바꾼다.
- Team·Enterprise 로그인이 만료되면 저장된 Console 로그인으로 계속하지 않고 대체로 멈추도록 변경했다.
- 컴퓨터가 다른 계정으로 로그인하면 Remote Control이 멈추도록 변경했다. 데스크톱 앱에서는 다른 계정에 속한 이전 메시지 없이 시작한다.
- 서드파티 마켓플레이스 플러그인을 변경했다. 플러그인의 마켓플레이스 목록 수정 대부분은 새 버전이나 재설치 때만 반영된다.
- git 템플릿의 주소 다시 쓰기(`insteadOf`)를 git이 적용하지 못하면 플러그인 다운로드가 실패하도록 변경했다.
- 프로젝트나 플러그인의 스킬·명령·에이전트 파일 맨 위 frontmatter가 64 KB를 넘으면 불러오지 않도록 변경했다. `/status`에 해당 파일 이름을 표시한다.
- Claude 작업 중 재개를 요청한 워크플로도 Esc로 취소하도록 변경했다.
- "You should know" 플러그인이 안내를 닫은 이유를 다섯 번에 한 번 정도만 묻도록 변경했다.
- Windows: Bash 명령의 백슬래시 처리를 Git Bash와 같게 변경했다. 스킬과 지침에서 백슬래시 두 개가 연달아 있는 명령을 점검해야 한다.
- Self-hosted runner: 세션이 `managed-settings.json`의 클라우드 제공자와 로그인 명령을 쓰고 비용이 클라우드 요금으로 청구되도록 변경했다(호환 깨짐). 업데이트 전에 원하지 않는 항목을 지워야 한다.
- Self-hosted runner: orchestrator가 종료할 때 `--debug-dir`에 쓴 파일을 지우도록 변경했다.
- [VSCode] 채팅 패널에서 입력한 텍스트가 사라지고 클릭이 무시되던 문제, 프롬프트에 답한 뒤 키보드 단축키가 열린 파일에 작용하던 문제를 수정했다.
- [VSCode] 세션 목록에 삭제된 세션이 보이던 문제와 Web 세션을 가끔 불러오지 못하던 문제를 수정했다.
- [VSCode] 추천 작업이 해당 세션의 모드가 아닌 기본 모드로 시작하던 문제를 수정했다.
- [VSCode] 주로 긴 세션에서 메모리 사용을 개선했고, 아주 긴 세션을 열 때 잠깐 멈추던 문제를 수정했다.
- [VSCode] macOS 14 이상에서 확장 설치 후 Claude Code가 처음 시작하는 속도를 개선했다.
- [VSCode] 새 디자인의 시작 화면을 개선했다. 최근 세션 목록에 사용자 입력이 필요한 세션을 표시한다.
- [Claude Code on the web] 일부 클라우드 세션에서 더 많은 명령의 실시간 출력을 추가했다. 실행 중에 출력을 따라 볼 수 있다.
- [Claude Code on the web] 클라우드 세션에서 Stop을 누른 직후 Claude가 가끔 다시 시작하던 문제를 수정했다.
- [Claude Code on the web] 초안 PR용 예약 작업이 자주 실행되지 않던 문제, 일회성 작업이 실행 중에 Scheduled tasks 페이지에서 빠지던 문제를 수정했다.
- [Claude Code on the web] 긴 명령의 전체 출력과 저장소 없는 세션의 파일이 자주 열리지 않던 문제를 수정했다.
- [Claude Code on the web] 클라우드·Remote Control 세션에서 `/output-style`이 거부되던 문제를 수정했다.
- [Claude Code on the web] 열어 둔 파일을 개선했다. Claude가 편집을 끝낼 때만이 아니라 편집하는 동안에도 대체로 갱신된다.
- [Claude Code on the web] 클라우드 세션이 한 메시지에서 더 많은 이미지를 받도록 개선했다.
- [Claude Code on the web] GitHub가 연결되지 않아 실행할 수 없는 예약 작업을 개선했다. 해당 페이지에 그 사실을 대체로 표시한다.
- [Claude Code on the web] 백그라운드 작업이 실행 중일 때 유휴 클라우드 세션을 보관하면 대체로 확인 창을 건너뛰도록 변경했다. 보관하면 백그라운드 작업이 멈출 수 있다.
- [Remote Control] 사용자 컴퓨터에서만 줄 수 있는 답을 기다리는 세션이 멈춘 것처럼 보이던 문제를 수정했다. 이제 그 사실을 표시한다(Claude Code v2.1.326 이상 필요).
- [Remote Control] Open in Terminal과 `/teleport`가 가끔 빈 세션을 여는 명령을 주던 문제를 수정했다.
- [Remote Control] claude.ai/code에서 터미널 세션 비용이 $0.00으로 표시되던 문제, 바뀌지 않은 줄을 숨기고 펼칠 방법이 없던 문제를 수정했다.
- [Claude Tag] Enterprise 요금제에서 Claude가 Slack 채널에 처음 추가되거나 사용될 때 Slack ID와 함께 Compliance API에 기록을 추가했다.
- [Claude Tag] 대부분의 새 Slack 스레드마다 환경 설정 스크립트가 다시 실행되던 문제를 수정했다. Claude가 더 빨리 시작하는 경우가 많다.
- [Claude Tag] 네트워크 접근이 제한된 환경에서 Claude가 채널의 GitHub 저장소를 가끔 쓰지 못하던 문제를 수정했다.
