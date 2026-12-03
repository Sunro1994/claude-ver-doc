# Antigravity CLI v1.5.14

> 배포일: 2026-11-21
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (5건)
- **`/thinking` 명령** — 모델이 생각하는 내용을 생각하는 동안 대화 기록에 실시간으로 전부 보여 준다. 생각이 끝난 뒤에도 `Ctrl+O` 없이 펼친 상태로 남는다.
  - 사용법은 `/thinking [on|off]`이다. `settings.json`에 `"showThinking"`으로 저장되며 기본값은 꺼짐이다.
- **`/swarm board`에 `Overview` 섹션 추가** — 터미널 높이가 28행 이상이면 swarm의 목표와 전체 진행률(`Overview · N of M tasks done`, 막힌 작업 수)을 실시간으로 띄운다.
  - 작업 흐름(workstream)을 최대 6개까지 보여 준다. 각 흐름에는 작업 중·리뷰 중·다른 worker 대기·실패·완료 상태 표시가 붙는다.
- **`--remote-agent` 세션의 `plan` 모드** — 원격 에이전트가 파일을 고치거나 명령을 실행하기 전에 먼저 조사하고 계획을 써서 검토를 받는다.
  - `Shift+Tab`으로 바꾸거나, `--mode plan`으로 시작하거나, `/config` → `Remote Agent` 탭 → `Agent Mode`에서 고른다.
- **`Remote Agent` 탭의 `Agent Mode` 설정** — `default`, `accept-edits`, `plan` 중에서 고른다. 고른 값은 새 원격 세션의 기본값으로 저장되고 지금 대화에도 바로 적용된다.
  - `Shift+Tab`은 저장된 기본값을 건드리지 않고 이번 세션의 모드만 바꾼다. `--mode`는 이어서 여는(resume) 대화에 저장된 모드보다 우선한다.
- **Remote Control 브라우저 화면의 RTL 버튼** — 사이드 패널에서 `.md`, `.markdown`, `.txt` 탭 머리에 `Switch to RTL text direction` 버튼이 생겼다. 아랍어처럼 오른쪽에서 왼쪽으로 쓰는 글이 깨지지 않게 보이고, 코드 블록과 줄 번호는 왼쪽에서 오른쪽 방향을 유지한다.

## 개선/수정 (21건)
- **Orchestrator 모델 선택** — `/model`의 `Orchestrator` 행에서 `Planner`(계획 담당) 모델과 `Executor`(실행 담당) 모델, 그리고 각각의 생각 `Effort`(생각 강도)를 따로 고른다. 값은 `settings.json`의 `"orchestrator"`에 저장되고, 현재 planner는 상태 줄에 표시된다. 소비자 요금제의 로컬 세션에만 해당한다.
- **펼친 도구 그룹 표시** — `medium` verbosity에서 그룹을 펼쳐도 요약 머리의 색(실패 시 빨간 표시 포함)이 회색으로 흐려지지 않고 그대로 남는다. 펼친 도구 호출은 `│` 거터(왼쪽 세로줄) 뒤로 들여 쓴다.
- **워크스페이스 밖 파일 수정 권한 제안** — Remote Control 브라우저 화면에서 "항상 허용"을 고를 때 파일 하나만이 아니라 그 파일이 든 저장소나 프로젝트 폴더 단위로 제안한다. `.env`, SSH 키, 홈 폴더, `/tmp`는 여전히 정확히 그 파일 하나로만 제한한다.
- **subagent 연속 실행 묶음 표시** — 여러 subagent를 연달아 띄우면 `Started N subagents` 한 줄로 묶여 보인다. 실행 중에는 `Starting N subagents`로 보이며, 펼쳐서 각 subagent를 열 수 있다.
- **Auto 모드의 워크스페이스 밖 읽기 허용** — 기본 모드인 Auto에서 워크스페이스 밖 파일을 승인 없이 읽는다. 쓰기와 수정은 여전히 승인을 받는다. `ask`·`deny` 규칙, `mcp_config.json` 같은 보호 설정 파일, 조직 정책은 그대로 적용된다.
- **Windows UNC 경로 보안 수정** — 네트워크(UNC)·장치·NT 객체 경로가 권한 규칙, `@` 언급, 플러그인, `sidecars.json`, 커스텀 에이전트에 들어가면 Windows 자격 증명(로그인 정보)이 원격 호스트로 새어 나갈 수 있었다. 이제 이런 경로는 열어 보지 않고 거부한다.
- **중단된 응답의 부분 도구 호출 처리** — 응답이 오류·취소·잘림으로 끝나면, 완성되지 않은 응답 속 도구 호출을 실행하거나 깨진 시도를 다시 보내던 문제를 고쳤다. 이 문제 때문에 이후 턴이 thinking 서명 검증 오류로 실패할 수 있었다.
- **넓은 Markdown 표** — 좁은 터미널에서 열 머리가 `…`로 잘리거나 단어가 중간에서 끊기지 않는다. 머리는 줄을 바꿔 표시하고, 긴 경로와 URL만 끊는다.
- **Agent Plugins `$schema` 플러그인 목록 오류** — `/plugin`, `agy plugin list`, `agy plugin enable`, `agy plugin install`이 이런 플러그인의 스킬·subagent·MCP 서버·훅을 잘못 표시하던 문제를 고쳤다. `install` 요약에서 subagent 이름이 `.` 위치에서 잘리던 문제도 고쳤다.
- **`GEMINI_API_KEY` 사용 시 플러그인 설치** — `agy plugin install <plugin>@<marketplace>`가 `unknown marketplace`로 실패하던 문제를 고쳤다.
- **플러그인 안내 문구** — 설치하지 않은 플러그인에 내부 카탈로그 ID를 그대로 보여 주며 로그인을 요구하던 문구를 `Open /plugin to install or sign in to this plugin.`으로 바꿨다.
- **`AI: Out of credits` 오표시** — 크레딧 잔액이 `0`이면 일반 할당량이 남아 있어도 빨간 경고가 계속 떠 있었다. 이제 잔액이 있을 때만 크레딧을 표시한다.
- **원격 세션 모델 목록** — 원격에서 쓸 수 없는 모델에는 `not available for remote agents`가 붙고, 로컬 커스텀 모델은 목록에서 빠진다. 지원하지 않는 모델로 요청하면 이유를 담은 오류 메시지가 나온다.
- **전송 직후 `Esc`** — 전송 전 검사 중에 누른 취소가 무시되고 턴이 그대로 실행되던 문제를 고쳤다. 이제 전송을 멈추고 `Message not sent: canceled before it was sent`를 띄운다.
- **취소 정리 중 후속 메시지** — 턴을 멈추는 중에 `Interrupted` 표시가 사라지거나 다음 메시지가 거부되던 문제를 고쳤다. 이제 표시는 남고 다음 메시지는 취소가 끝날 때까지 줄을 서서 기다린다.
- **훅 자식 프로세스 잔류** — Linux·macOS에서 `hooks.json` 훅이 시간 초과되거나 취소되면 자식 프로세스가 뒤에서 계속 돌던 문제를 고쳤다. 이제 프로세스 그룹 전체를 종료한다.
- **`run_workflow`의 최상위 `return`** — Python 워크플로 스크립트 끝의 `return`을 워크플로 결과로 처리한다. 전에는 `'return' outside function` 문법 오류로 실패했다.
- **`Stop` 직후 메시지 유실** — Remote Control 브라우저 화면에서 전송이 끝나기 전에 `Stop`을 누르면 메시지가 사라지던 문제를 고쳤다. 이제 메시지를 `@` 언급·첨부·리뷰 코멘트와 함께 입력창에 되돌려 놓는다.
- **`Send Now` 초안 덮어쓰기** — 대기 중인 메시지를 즉시 보낼 때 입력 중이던 초안·첨부·코멘트를 지우던 문제를 고쳤다. `Send Now`를 여러 번 눌러도 순서가 유지된다.
- **비Markdown 산출물 인라인 코멘트** — `Review` 버튼 숫자, 사이드바와 Overview Panel 배지, `Proceed` 시 코멘트 묶음이 바르게 동작한다.
- **iPhone 입력창 위치** — 입력창이 화면 키보드 뒤로 숨거나 키보드 위에 빈 틈을 두고 떠 있던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"보이는 생각, 계획하는 원격, 나뉜 Orchestrator"** — 모델의 생각과 swarm 진행 상황을 실시간으로 보여 주고, 원격 에이전트에 plan 모드를 더한 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.5.14 · 2026-11-21

### 실시간 thinking 스트림, swarm board 개요, 원격 plan 모드, Orchestrator 모델 설정

Antigravity CLI 1.5.14는 실시간 thinking 스트리밍용 `/thinking`, `/swarm board`의 실시간 `Overview` 섹션, `--remote-agent` 세션의 `plan` 모드, Orchestrator의 `Planner`·`Executor` 모델 설정을 추가한다. 보안·안정성 수정도 함께 담았다.

#### 개선 (10)
- `/thinking`을 추가했다(`/thinking [on|off]`, `settings.json`에 `"showThinking"`으로 저장, 기본값 꺼짐). 모델이 생각하는 동안 생각 전체를 대화 기록에 실시간으로 보여 주고, 끝난 생각은 `Ctrl+O`를 누르지 않아도 펼친 상태로 둔다.
- 높이 28행 이상인 터미널에서 `/swarm board`에 실시간 `Overview` 섹션을 추가했다. swarm의 목표, 전체 작업 진행률(`Overview · N of M tasks done`과 막힌 작업 수), 최대 6개의 작업 흐름 스레드를 보여 준다. 각 스레드에는 worker가 작업 중·리뷰 중·다른 worker 대기·실패·완료 중 어느 상태인지 나타내는 표시가 붙는다.
- `--remote-agent` 세션에 `plan` 모드를 추가했다. 원격 에이전트가 파일을 고치거나 명령을 실행하기 전에 조사하고 계획을 써서 검토를 받는다. `Shift+Tab`으로 전환하거나, `--mode plan`으로 시작하거나, `/config`의 `Remote Agent` 탭 `Agent Mode`에서 `plan`을 고른다.
- `--remote-agent` 세션에서 `/config`의 `Remote Agent` 탭에 `Agent Mode` 설정(`default`, `accept-edits`, `plan`)을 추가했다. 모드를 고르면 새 원격 세션의 기본값으로 저장되고 현재 대화에도 적용된다. `Shift+Tab`은 저장된 기본값을 바꾸지 않고 세션 모드만 바꾸며, `--mode`는 이어서 여는 대화에 저장된 모드보다 우선한다.
- Remote Control 브라우저 화면의 사이드 패널에서 Markdown(`.md`, `.markdown`)·`.txt` 파일 탭 머리에 `Switch to RTL text direction` 버튼을 추가했다. 오른쪽에서 왼쪽으로 쓰는 글이 깔끔하게 보이고, 영어 단어로 시작하는 문단이 왼쪽으로 튀지 않는다. 코드 블록과 줄 번호는 왼쪽에서 오른쪽 방향을 유지한다.
- 로컬 세션의 소비자 요금제에서 `/model`의 `Orchestrator` 행을 개선했다. `Planner`·`Executor` 모델과 각각의 thinking `Effort`를 고를 수 있다(`settings.json`의 `"orchestrator"`와 `--settings`에 저장). `Tab`·`Shift+Tab`으로 `Planner`, `Executor`, 두 `Effort` 슬라이더 사이를 옮기고, `←`·`→`로 포커스된 선택을 바꾼다. 상태 줄의 `Orchestrator` 옆에 현재 planner가 보인다.
- `medium` verbosity의 펼친 도구 그룹을 개선했다. `Ctrl+O`나 클릭으로 그룹을 펼쳐도 요약 머리의 색(실패한 실행의 빨간 상태 표시 포함)이 회색으로 흐려지지 않고 유지된다. 펼친 도구 호출은 `│` 거터 뒤로 들여 쓴다.
- Remote Control 브라우저 화면에서 워크스페이스 밖 파일을 만들거나 고칠 때 나오는 권한 프롬프트를 개선했다. "항상 허용" 옵션이 그 파일 하나가 아니라 파일이 든 저장소나 프로젝트 폴더(없으면 상위 폴더)를 제안한다. `.env`·SSH 키 같은 민감한 파일과 홈 폴더·`/tmp` 같은 넓은 폴더는 정확히 그 파일로만 제한한다. 프롬프트에서 대상 경로를 직접 고치면 제안보다 우선한다.
- Remote Control 브라우저 화면에서 한 턴에 subagent를 연달아 띄우는 경우를 개선했다. 연속 실행이 `Started N subagents` 한 줄(실행 중에는 `Starting N subagents`)로 묶이고, 펼쳐서 각 subagent를 보고 열 수 있다.
- Auto 모드(기본 `Agent Mode`)가 워크스페이스 밖 파일을 승인 없이 읽도록 바꿨다. 전에는 `/config`에서 `Non-Workspace Access`를 켜지 않으면 Auto 모드가 워크스페이스 밖을 읽기 전에 물었다. 워크스페이스 밖 파일 쓰기·수정은 여전히 승인을 받는다. `ask`·`deny` 권한 규칙, `mcp_config.json` 같은 보호 설정 파일, 다른 프로젝트의 대화, 워크스페이스 밖 파일 검토를 요구하는 조직 정책은 그대로 적용된다.

#### 수정 (16)
- Windows 보안 문제를 고쳤다. 워크스페이스 권한 규칙, `@` 파일 언급, 플러그인, `sidecars.json`, 커스텀 에이전트에 네트워크(UNC)·장치·NT 객체 경로가 있으면 조회가 일어나 Windows 자격 증명이 원격 호스트로 전송될 수 있었다. 이제 이런 경로는 접근하지 않고 거부한다.
- 모델 응답이 오류·취소·중간 잘림으로 끝났을 때, 불완전한 응답의 부분 도구 호출을 실행하거나 재시도 시 깨진 시도를 다시 보내던 문제를 고쳤다. 이 문제로 이후 턴이 thinking 서명 검증 오류로 실패할 수 있었다.
- 좁은 터미널에서 에이전트 응답 속 넓은 Markdown 표가 열 머리를 `…`로 자르고, 텍스트 열을 좁혀 단어가 중간에서 끊기던 문제를 고쳤다. 이제 머리는 줄을 바꾸고, 열 너비는 단어가 온전히 남도록 잡으며, 긴 경로와 URL만 끊는다.
- `plugin.json`에 Agent Plugins `$schema`를 선언한 플러그인에서 `/plugin`, `agy plugin list`, `agy plugin enable`, `agy plugin install`이 스킬·subagent·MCP 서버·훅을 잘못 표시하던 문제를 고쳤다(예: `mcp.json` 대신 `mcp_config.json`을 읽거나, `hooks.json`을 `$schema`·`hooks`라는 이름의 훅으로 보고). `agy plugin install` 요약에서 subagent 이름이 `.`에서 잘리던 문제도 고쳤다.
- 저장된 로그인 대신 `GEMINI_API_KEY`로 연결하면 `agy plugin install <plugin>@<marketplace>`가 `unknown marketplace`로 실패하던 문제를 고쳤다.
- 에이전트 응답의 플러그인 제안이, 설치하지 않은 플러그인에도 원본 마켓플레이스 카탈로그 ID를 넣어 `The <id> plugin needs you to sign in. Open /plugin to sign in.`이라고 안내하던 문제를 고쳤다. 이제 `Open /plugin to install or sign in to this plugin.`이라고 안내한다.
- AI 크레딧을 켜 둔 상태에서 잔액이 `0`이면 일반 모델 할당량이 남아 있어도 상태 줄에 빨간 `AI: Out of credits` 경고가 계속 떠 있던 문제를 고쳤다. 이제 잔액이 양수일 때만 AI 크레딧을 표시한다.
- `--remote-agent` 세션이 원격 에이전트가 실행할 수 없는 로컬 전용·커스텀 모델을 제안하고, 원격에서 쓸 수 없는 모델이면 설명 없는 오류를 띄우던 문제를 고쳤다. `/model`은 원격 미지원 모델에 `not available for remote agents`를 표시하고 로컬 커스텀 모델을 빼며, 지원하지 않는 모델로 요청하면 `<model> isn't available for remote conversations yet. Choose another model and try again.`이라고 알린다.
- 메시지를 보낸 직후, 전송 전 검사 중에 CLI가 이미 `esc to cancel`을 보여 주는 상태에서 `Esc`를 눌러도 전송이 멈추지 않고 에이전트 턴 전체가 실행되던 문제를 고쳤다. 이제 그 구간에서 취소하면 전송을 중단하고 `Message not sent: canceled before it was sent`를 띄운다.
- 턴이 정리되는 중에 `Esc`로 취소하면 `Interrupted` 상태 안내가 지워지고, 바로 보낸 후속 메시지가 `executor has not processed the previous input yet`로 거부되던 문제를 고쳤다. 이제 `Interrupted` 안내가 남고, 후속 메시지는 취소가 끝날 때까지 대기열에 들어간다.
- Linux·macOS에서 `hooks.json`의 command 훅이 시간 초과되거나 취소된 뒤 자식 프로세스가 백그라운드에 남던 문제를 고쳤다. 이제 훅을 멈추면 프로세스 그룹 전체를 종료한다.
- Python 워크플로 스크립트가 최상위 `return` 문으로 끝나면 `run_workflow`가 `workflow syntax error: 'return' outside function`으로 실패하던 문제를 고쳤다. 이제 끝의 `return`을 워크플로 결과로 평가한다.
- Remote Control 브라우저 화면에서 후속 메시지 전송이 끝나기 전에 `Stop`을 누르면 메시지가 사라지던 문제를 고쳤다. 이제 메시지를 `@` 언급·첨부·리뷰 코멘트와 함께 입력창에 되돌려 놓으며, 새로 입력하기 시작한 내용 뒤에 붙인다.
- Remote Control 브라우저 화면에서 대기 중인 메시지의 `Send Now`를 누르면 입력창의 초안·첨부·리뷰 코멘트를 지우거나 덮어쓰던 문제를 고쳤다. `Send Now`를 여러 번 눌러도 순서를 유지한다.
- Remote Control 브라우저 화면의 사이드 패널에서 코드 등 Markdown이 아닌 산출물에 단 인라인 코멘트가 `Review` 버튼을 0으로 남기고, 사이드바와 Overview Panel의 코멘트 수 배지를 빠뜨리고, `Proceed`를 누르면 따로따로 나뉜 pill로 쪼개지던 문제를 고쳤다.
- iPhone의 Remote Control 브라우저 화면에서 입력창이 화면 키보드 뒤로 밀려 들어가거나 키보드 위에 빈 틈을 두고 떠 있던 문제를 고쳤다. 대화, 홈 화면, subagent 탭 같은 사이드 패널 서랍 모두 해당한다.
