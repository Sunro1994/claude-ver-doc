# Claude Code v2.1.332

> 작성일: 2026-11-29

---

# 📋 요약본

## 🎉 신기능 (8건)
- **MCP 서버 스킬 (beta)** — 이제 MCP 서버도 스킬을 제공할 수 있다. `/` 메뉴에는 `server:skill` 형태로 표시된다.
  - 다른 스킬의 이름은 그대로다.
- **`PreSkillShellCommand` 훅 이벤트** — 스킬이나 명령어를 불러올 때 그 안에 든 셸 명령을 실행 전에 거부할 수 있다.
  - 2.1.331 이하 버전에서는 이 이벤트가 적힌 설정 파일을 만나면 시작할 때 대화상자가 뜬다.
- **보류 메시지 "Always deliver"** — 다른 세션이 보낸 메시지가 보류됐을 때 묻는 창에 "항상 전달" 선택지가 추가됐다.
- **모델 전환 footer 표시** — 플래그가 붙은 메시지 때문에 세션이 다른 모델로 바뀌면 footer에 안내 줄이 표시된다. `/model`로 모델을 고를 때까지 남는다.
- **OpenTelemetry `assistant_response` 이벤트** — 응답 로깅이 켜져 있으면 SendUserMessage나 Cowork 메시지 도구로 보낸 텍스트도 이벤트로 기록된다.
- **VS Code·Desktop 저장 실패 경고** — 세션 일부가 저장되지 않으면 경고를 띄우고 `/compact`로 저장하는 방법을 알려 준다.
- **재개 세션 미로드 안내** — 재개한 세션의 이전 메시지를 불러오지 못하면 VS Code·Desktop에서도 안내가 표시된다. 터미널에서는 원래 표시되던 안내다.
- **Cyber Verification Program 등급 표시** — claude.ai 계정으로 로그인했고 등급이 현재 모델에 적용되면, 시작 헤더의 모델명 옆에 등급이 표시된다.

## 🛠️ 개선/수정 (12건)
- **멈춤 현상 대량 수정** — 다음 상황에서 생기던 멈춤을 고쳤다.
  - 쓰는 쪽이 없는 named pipe 읽기. 이제 20초 뒤 실패 처리한다.
  - 와일드카드가 많은 권한 규칙
  - 끝없이 출력하는 훅
  - 출력이 폭주하는 MCP 서버
  - 아주 긴 `@` 문자열
  - 거대한 rewind 지점
- **훅 로그 축약** — 훅이 차단되거나 실패하면서 아주 큰 로그를 남기면 약 50,000자를 넘는 부분을 줄인다. 이제 멈추거나 컨텍스트가 넘치지 않는다.
- **compaction 복구 강화** — 자동 compaction이 실패를 반복해도 한 번 더 시도해 대화를 이어 간다. 요약이 세 번 출력 한도에서 잘리면 마지막 시도에서 더 짧은 요약을 요청한다.
- **worktree 이동 시 CLAUDE.md 중복 전송 수정** — EnterWorktree로 `.claude/worktrees` 아래로 옮기거나 그곳에서 재개해도, 대부분의 경우 CLAUDE.md와 규칙 파일을 다시 보내지 않는다.
- **PreToolUse 훅 사유 표시** — Read·Grep·Glob·Edit·Write 권한 창에서도 훅이 확인을 요청한 사유가 표시된다.
- **플러그인 캐시 `temp_*` 누적 수정** — 플러그인을 내려받은 뒤 제자리로 복사하지 못해도 `~/.claude/plugins/cache`에 임시 폴더가 쌓이지 않는다.
- **`claude auth login` 거짓 성공 수정** — 로그인 정보를 저장하지 못하면 exit 1로 끝내고 무엇을 확인할지 알려 준다.
- **클라우드 모델 별칭 정리** — Agent Platform과 Foundry에서 `sonnet`은 Sonnet 5.5를 가리킨다. Foundry의 `opus`는 Opus 5.5를 가리킨다. 모델을 쓸 수 없으면 한 단계 낮은 버전으로 내려간다.
- **Code Mode 안정화** — 다음 문제를 고쳤다.
  - 큰 입력을 조용히 건너뛰던 문제
  - 메시지 유실
  - 몇 분씩 기다리던 문제
  - 10분이 넘은 subagent가 "Agent stalled"로 끊기던 문제
- **`/permissions` 규칙 검증** — 다음 시작 때 무시될 규칙은 이제 등록 단계에서 거부하고 이유를 보여 준다. 예: 도구 이름 없이 적은 `rm -rf`
- **메모리·속도 개선** — 다음 상황에서 메모리를 덜 쓰고 더 빨라졌다.
  - 긴 대화 재개
  - 도구가 많은 MCP 서버로 시작할 때
  - `claude -p` 실행
  - `/usage`
  - Windows Glob 검색
- **VS Code 다수 수정** — diff·rewind·음성 입력·접근성·IME·링크 동작을 고쳤다. 패널 여는 속도도 빨라졌다.

## 🔑 이번 버전의 핵심 키워드
**"멈추지 않는 세션"** — 훅·MCP·compaction·파일 읽기에서 생기던 멈춤과 넘침을 대거 막았다. 스킬 셸 명령을 통제하는 훅도 새로 생겼다.

---

# 📜 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- MCP 서버의 스킬을 추가했다(beta). `/` 메뉴에 `server:skill`로 표시된다. 다른 스킬은 이름을 유지한다
- 스킬이나 명령어를 불러올 때 그 안의 인라인 셸 명령을 거부할 수 있는 `PreSkillShellCommand` 훅 이벤트를 추가했다. 2.1.331 이하에서는 이 이벤트가 적힌 설정 파일이 있으면 시작할 때 대화상자가 열린다
- 다른 세션에서 온 보류 메시지를 묻는 창에 "Always deliver"를 추가했다
- 플래그된 메시지 때문에 세션이 다른 모델로 바뀌어 있는 동안 footer 줄을 표시한다. `/model`로 모델을 고를 때까지 유지된다
- 응답 로깅이 켜져 있으면, Claude가 SendUserMessage나 Cowork 메시지 도구로 보낸 텍스트에 대해 OpenTelemetry `assistant_response` 이벤트를 추가했다
- VS Code와 Desktop의 Code 탭에서 세션 일부를 저장하지 못하면 경고를 띄우고 `/compact`로 저장하는 방법을 안내한다
- VS Code와 Desktop의 Code 탭에서 재개한 세션의 이전 메시지를 불러오지 못하면 안내를 띄운다. 터미널은 이미 표시하던 안내다
- 시작 헤더에 Cyber Verification Program 접근 등급을 추가했다. 해당 모델에 등급이 적용되고 claude.ai 계정으로 로그인했을 때 모델명 옆에 표시된다
- claude.ai 로그인을 저장하지 못했는데도 `claude auth login`이 `Login successful.`을 출력하던 문제를 수정했다. 이제 exit 1로 끝나고 남은 lock 파일이나 디스크 가득 참 등 확인할 사항을 알려 준다
- 아무것도 쓰지 않는 named pipe에서 Read, @-mention, compaction이 멈추던 문제를 수정했다. 잠긴 시크릿 매니저가 마운트한 `.env`가 그 예다. 이제 20초 뒤 읽기가 실패한다
- 자동 compaction이 반복 실패한 뒤, 컨텍스트 한도에서 한 번 더 compaction하면 이어 갈 수 있었는데도 턴이 "Prompt is too long"으로 끝나던 문제를 수정했다
- 요약이 출력 한도를 계속 넘을 때 compaction이 실패하던 문제를 수정했다. 세 번 잘린 응답이 나오면 마지막 시도에서 더 짧은 요약을 요청한다
- 와일드카드가 여러 개인 권한 규칙이나 훅 조건을 긴 명령어에 대조할 때 멈추던 문제를 수정했다
- 훅이 끝없이 출력할 때 생기던 멈춤과 메모리 폭주를 대부분의 경우 수정했다
- 턴 중이나 `/compact` 뒤에 훅이 아주 큰 로그와 함께 차단·실패할 때 생기던 멈춤과 컨텍스트 넘침을 수정했다. 약 50,000자를 넘는 텍스트는 이제 줄여서 보낸다
- 로컬 MCP 서버가 표준 출력을 쏟아내는 동안 터미널이 멈추고 Ctrl+C를 무시하던 문제를 수정했다
- 프롬프트나 파이프 입력에 `@` 뒤로 끊기지 않는 아주 긴 문자열이 올 때 멈추던 문제를 수정했다. 폰트가 내장된 minified CSS가 그 예다
- 추적 중인 큰 파일을 다시 쓴 뒤 rewind 지점을 열 때 오래 멈추던 문제를 수정했다
- SSE MCP 서버의 이벤트 스트림이 끊긴 뒤 새 endpoint로 돌아오거나 아예 돌아오지 않으면, 손으로 다시 연결할 때까지 멈추거나 모든 도구 호출을 거부하던 문제를 수정했다
- 데스크톱 앱, VS Code, Agent SDK의 세션이 대화상자나 MCP 서버 질문을 기다리는 동안 Remote Control에 실행 중으로 표시되던 문제를 수정했다
- 사용량 한도가 이미 초기화됐는데도 Remote Control, IDE, SDK 클라이언트에 한도 도달로 보고되던 문제를 수정했다
- EnterWorktree로 `.claude/worktrees` 아래 worktree로 옮기거나 그곳에서 재개하면, 대부분의 경우 CLAUDE.md와 규칙 파일이 모델에 다시 전송되던 문제를 수정했다
- 재시작한 세션에서 권한 창을 거절한 뒤, 실행되지 않은 도구 호출이 claude.ai 채팅 요약 줄에 완료로 집계되던 문제를 수정했다
- Linux: Claude가 symlink를 통해 파일을 읽은 뒤, 바뀌지 않은 symlink가 Bash 편집 diff에 수정된 것으로 표시되던 문제를 수정했다
- transcript에 손상된 줄이 많을 때 세션 재개와 `/stats`가 몇 초씩 멈추던 문제를 수정했다
- `availableModels`가 해당 계열의 구버전만 허용할 때 `--fallback-model`에 적은 계열 이름(예: `sonnet`)이 무시되던 문제를 수정했다
- `/stats`가 큰 세션 transcript를 읽는 동안 키 입력이 몇 초씩 밀리던 문제를 수정했다. 창을 닫은 뒤와, debug 로깅이 켜진 상태에서 language server가 stderr를 쏟아낼 때도 같다
- 클라우드가 기본 모델을 거부했고 강제되지 않은 `availableModels` 목록에 그 모델도, 같은 계열의 구모델도 없을 때 세션이 실패하던 문제를 수정했다
- Google Cloud의 Agent Platform과 Foundry에서 강제된 구모델 목록의 첫 모델이 거부되면 실패하던 문제를 수정했다. 목록이 최신순이면 같은 계열의 다음 모델로 내려간다
- 모델을 자체 문구로 거부하는 gateway 뒤의 Bedrock, Google Cloud의 Agent Platform, Foundry에서 `opus`가 실패하던 문제를 수정했다. 이제 응답하는 구모델로 내려간다
- Bedrock과 Google Cloud의 Agent Platform에서 시작 시 모델 업그레이드 제안이 `availableModels` 목록에 없는 모델을 가리키던 문제를 수정했다
- 부모의 리전에 subagent 모델의 profile이 계정에 없을 때 Bedrock subagent가 실패하던 문제를 수정했다. 이제 그 리전 밖일 수 있어도 모델 자체 profile을 쓴다
- 관리자 목록이 `sonnet`, `opus`, `haiku`가 가리키는 버전을 막을 때 Foundry 세션이 모델 계열을 벗어나던 문제를 수정했다. 이제 내장 이름이나 매핑된 이름으로 허용된 최신 버전을 쓴다
- Bedrock Mantle에서 `sonnet` 별칭이 Haiku 4.5로 해석되던 문제를 수정했다. 이제 Sonnet 5.5가 아니라 Sonnet 5를 뜻한다. Sonnet 5가 없는 계정은 오류가 나므로 먼저 활성화해야 한다
- Ctrl+C로 중지한 백그라운드 agent에 읽지 않은 subagent 보고가 있을 때, 프롬프트에서 Ctrl+C가 새 턴을 시작하고 Ctrl+C 두 번으로 종료되지 않던 문제를 수정했다
- `/install-github-app`에서 Esc로 뒤로 간 뒤 workflow가 다시 체크되던 문제를 수정했다
- 10,000자를 넘는 받아쓰기 텍스트가 사라지던 문제를 수정했다
- 비스트리밍 재시도가 깨진 응답을 받거나 중단될 때 날것의 "JSON Parse error"와 "The operation was aborted." API 오류가 나오던 문제를 수정했다
- macOS에서 Claude Code 창이나 허용한 앱이 앞에 있을 때 Esc로 동작 사이의 computer use를 멈추지 못하던 문제를 수정했다. 그 앱의 팝업을 닫으려던 Esc도 이제 computer use를 멈춘다
- API key helper 같은 helper 명령이 시간 제한을 넘길 때 드물게 멈추던 문제를 수정했다
- fullscreen에서 텍스트를 선택하면 footer 오른쪽 레이블이 둘째 줄로 밀려, 마우스 아래 텍스트가 움직이고 엉뚱한 줄이 복사될 수 있던 문제를 수정했다
- 터미널의 Read, Grep, Glob, Edit, Write 권한 창에 PreToolUse 훅이 확인을 요청한 사유가 표시되지 않던 문제를 수정했다(anthropics/claude-code#102892, anthropics/claude-code#105343)
- 내려받은 플러그인을 제자리로 복사하지 못할 때 `~/.claude/plugins/cache`에 `temp_*` 폴더가 쌓이던 문제를 수정했다
- `CLAUDE_CODE_EFFORT_LEVEL`이 같은 수준으로 설정된 상태에서 `--environment`로 대화형 세션을 시작하면 `--effort`가 무시되던 문제를 수정했다
- headless와 클라우드 세션에서 foreground fork의 Agent 호출이 fork 시작 즉시 완료로 보고되던 문제를 수정했다
- Remote Control 세션의 프로세스가 재시작된 뒤 로컬 MCP 서버가 새 세션 ID를 받던 문제를 수정했다
- 주간 한도에 한참 못 미친 구독자에게 idle compaction이 건너뛰어지던 문제를 수정했다
- 확장자가 있는 텍스트 파일을 @-mention했는데 첫 2,000줄만으로도 읽기 한도를 넘으면 조용히 빠지던 문제를 수정했다. 이제 Claude에게 파일 크기와 읽는 방법을 알려 준다
- 플러그인 "not cached" 오류가 플러그인을 다시 불러오는 명령인 `/reload-plugins` 대신 `/plugin`을 안내하던 문제를 수정했다
- 머신의 git 설정에 `includeIf "gitdir:"` 섹션이나 (git 2.44~2.46의) `"onbranch:"` 섹션이 있으면, Anthropic 관리 git을 쓰는 self-hosted runner 세션의 첫 clone이 실패하던 문제를 수정했다
- 비정상 종료나 강제 종료 뒤 Bedrock, Google Cloud의 Agent Platform, Foundry 등 서드파티 제공자에서 재개한 대화의 마지막 메시지가 가끔 빠지던 문제를 수정했다
- "You've used"나 "You've hit your" 같은 문구로 시작하는 응답이 빨간 사용량 한도 오류로 표시되던 문제를 수정했다
- 편집으로 셀 타입이 바뀔 때 NotebookEdit가 잘못된 노트북을 저장하던 문제를 수정했다. 첨부가 있는 셀을 code로 바꾸는 것은 이제 거부한다
- standalone Claude Design에서 옮긴 디자인 시스템의 README가 길면, Claude가 deck이나 design을 시작할 때 불러올 파일 목록을 잃던 문제를 수정했다
- 서버의 task ID가 128자를 넘을 때 MCP 도구 호출이 "malformed task handle"로 실패하던 문제를 수정했다. 이제 1,024자까지 동작한다
- Self-hosted runner: `--configure-git`이 멈춘 `git --version`을 PATH에 git이 없다고 보고하던 문제를 수정했다
- 여러 task를 한꺼번에 삭제하거나 수정할 때 task id가 재사용되고 삭제한 task가 되살아나던 문제, TaskGet이 완료된 task를 blocker로 표시하던 문제를 수정했다
- 프롬프트들의 timestamp가 같을 때 fullscreen Ctrl+R 기록 선택기에 낡은 줄과 중복 줄이 나오던 문제를 수정했다
- Code Mode가 입력에 4,096개를 넘는 항목의 목록이 든 도구 호출을 조용히 건너뛰던 문제, 도구 입력의 아주 큰 typed array에서 멈추던 문제를 수정했다. 후자는 이제 거부한다
- 명령 실행 중 입력한 메시지에 Claude가 답하기 전에 Esc를 누르면 Code Mode가 그 메시지에 답하지 않던 문제를 수정했다. 이제 그 메시지로 새 턴을 시작하고, Esc를 한 번 더 누르면 멈춘다
- 느린 명령이 백그라운드로 넘어가 스크립트 출력이 비었을 때 Code Mode가 Claude에게 알리지 않던 문제를 수정했다. `claude -p`와 Agent SDK에서 백그라운드 명령의 시간 제한을 알리지 않던 문제도 수정했다
- Code Mode가 이미 멈춘 명령을 몇 분씩 기다리던 문제를 수정했다
- 백그라운드 스크립트 출력이 도착한 뒤 Code Mode에서 직접 입력한 slash command의 인라인 셸 명령이 실행되지 않던 문제를 수정했다
- 스크립트 실행 중 멈춘 Agent SDK와 `claude -p`의 Code Mode 세션을 재개할 때 Claude의 마지막 응답이 가끔 사라지던 문제를 수정했다
- Remote Control: 데스크톱 앱이나 VS Code가 호스팅하는 세션이 /compact 실행 중에 idle로 표시되던 문제를 수정했다
- Claude Desktop에서 백그라운드 task 보고 뒤 세션의 "needs input" 상태가 가끔 사라지던 문제를 수정했다
- Grep 문제를 수정했다. 마지막 줄바꿈이 없는 파일 끝의 빈 매치를 -o가 놓치던 문제, non-UTF-8 파일에서 -o와 multiline을 함께 쓰면 빈 줄이 생기거나 줄 번호가 틀리던 문제, -C 0과 함께 쓴 -A·-B가 무시되던 문제다
- `keybindings.json`에서 chord 바인딩을 해제할 때 `meta`로 적고 `alt`로 바인딩했거나 그 반대인 경우, 첫 키가 두 번째 키를 계속 기다리던 문제를 수정했다
- 빈 세션을 백그라운드로 보낼 때 가끔 "Couldn't load transcript from file"로 실패하던 문제를 수정했다
- 계정에 켜지지 않은 내장 서버 때문에 시작할 때마다 OpenTelemetry에 실패한 `mcp_server_connection` 이벤트가 보고되던 문제를 수정했다
- 크거나 느린 git 저장소에서 Bash 명령이 파일 diff를 기다리는 동안 Esc로 멈추지 못해 다음 메시지가 밀리던 문제를 수정했다
- 붙여넣은 링크나 상대 경로가 이미지 파일명으로 끝나면 늦게 표시되고 바로 뒤에 누른 Enter를 삼키던 문제를 수정했다
- `/mcp reconnect all`과 `/mcp disable all`이 계정에 켜지지 않은 내장 서버까지 세던 문제를 수정했다
- mod의 `turn.step` 훅이 기다리는 동안 턴을 중단하면 "Interrupted" 대신 "user-cancel" 오류로 표시되던 문제를 수정했다
- 다른 세션이 저장하는 도중 `~/.claude.json`이 손상됐다고 보고되던 문제를 수정했다
- Claude의 허용 또는 차단 도메인 목록이 비었거나 중복이 있을 때 웹 검색이 API 오류로 실패하던 문제를 수정했다
- 다른 백그라운드 작업이 도는 동안 Code Mode에서 일시정지한 workflow를 재개하면 몇 분씩 기다리던 문제를 수정했다
- 스크립트가 10분 넘게 실행되면 Code Mode의 subagent가 "Agent stalled"로 실패하고 명령을 잃던 문제를 수정했다
- Windows에서 바이러스 검사기 같은 다른 프로그램이 내려받은 파일을 잠깐 잡고 있을 때, `claude plugin marketplace add`가 일부 경우 기다렸다가 다시 시도한다
- Windows: 일부 회사 PC에서 시작 직후 Claude Code가 아무 출력 없이 종료될 수 있던 안정성을 개선했다
- computer use 설정을 개선했다. Screen Recording 권한 창에서 Claude Code를 재시작하고 채팅을 이어 갈 수 있다
- computer use가 실제로 쓰일 때까지 컨텍스트를 덜 차지하도록 개선했다
- proxy나 gateway가 압축 응답을 끊거나 손상시킬 때의 오류를 개선했다. 날것의 "ZlibError fetching" 텍스트 대신 쉬운 문장으로 턴이 끝난다
- `/context`를 개선했다. fullscreen에서 출력이 짧아져 작은 창에서도 합계가 덜 밀려 올라가고, 범례는 단위를 한 번만 표시한다
- 최근 세션이 많은 머신에서 `/usage`의 최대 메모리 사용량과 속도를 개선했다
- `/permissions`가 다음 시작 때 무시될 규칙을 거부하고 이유를 보여 주도록 개선했다. 도구 이름 없이 적은 `rm -rf`가 그 예다
- Code Mode 세션 재개를 개선했다. 이전 스크립트 변수가 사라졌다는 사실을 Claude에게 미리 알린다
- Code Mode에서 Claude가 worktree 변경을 버리기 전에 확인하고, artifact 파일을 게시하기 전에 읽고, 두 번째 artifact를 만드는 대신 기존 artifact를 갱신하도록 개선했다
- Code Mode의 도구 검색이 긴 MCP 도구 설명을 공간이 되는 한 전부 보여 주도록 개선했다. 잘린 설명은 잘못된 호출로 이어질 수 있다
- Linux: 클립보드에서 이미지를 읽지 못할 때 Ctrl+V 메시지가 설치할 패키지(`wl-clipboard` 또는 `xclip`)를 알려 주도록 개선했다
- 요청 크기 제한이 있는 proxy나 gateway 뒤에서 모든 메시지와 `/compact`가 413으로 실패하던 긴 대화의 복구를 개선했다
- CPU 6개 이상인 Windows 머신의 큰 로컬 폴더에서 Glob 속도를 개선했다. 폴더를 병렬로 탐색하고, 시간 제한에 걸려 멈춘 검색은 찾은 결과까지 보여 준다
- 긴 대화를 재개할 때의 메모리 사용을 개선했다
- 도구가 많은 MCP 서버로 시작할 때의 메모리 사용을 개선했다
- `claude -p`와 SDK 호스팅 세션의 대화 시작 시 메모리 사용을 개선했다
- macOS의 computer use를 새 안전 규칙으로 갱신했다. 일부 동작이 거부되고 타이핑이 느려질 수 있다
- Bedrock Mantle, Agent Platform, Foundry에서 Sonnet 5나 5.5로 옮겨진 터미널·VS Code 세션은 설정된 모드가 없으면 auto mode로 시작하도록 바꿨다. 막으려면 `disableAutoMode`를 `"disable"`로 설정한다
- Google Cloud의 Agent Platform과 Microsoft Foundry에서 `sonnet` 모델 별칭을 Sonnet 5.5로 바꿨다. Foundry의 `opus` 별칭은 Opus 5.5로 바꿨다. Amazon Bedrock의 `sonnet`은 Sonnet 4.5로 유지한다
- Microsoft Foundry의 기본 모델을 Sonnet 5.5로 바꿨다. `claude-sonnet-5-5`를 배포하거나, 배포한 모델로 `ANTHROPIC_DEFAULT_SONNET_MODEL`을 설정한다
- Google Cloud의 Agent Platform에서 `sonnet`과 백그라운드 요청이 `VERTEX_REGION_CLAUDE_5_5_SONNET`을 읽도록 바꿨다. `4_5` 변수만 있으면 `CLOUD_ML_REGION`이나 `us-east5`로 간다
- `--model default`와 Default 선택은 그 모델을 쓸 수 없을 때 오류로 멈추지 않고 구모델로 내려가도록 바꿨다. auto mode에서는 auto mode가 허용하는 모델로만 내려간다
- Microsoft Foundry에서 Claude Sonnet 4, Opus 4, Opus 4.1을 퇴역으로 간주하도록 바꿨다. step-down은 그 위에서 멈추고, 이 모델로 고정하면 퇴역 경고가 나온다
- Claude apps gateway의 내장 모델 목록을 바꿨다. 두 번째 모델이 Sonnet 4.5에서 Sonnet 5.5로 바뀌었다. 정책이 Opus 4.6을 허용하지 않으면 Claude Desktop은 Sonnet 5.5로 시작한다
- 클라우드나 telemetry off처럼 feature flag를 받지 못하는 환경에서, Opus 4.8부터 SDK와 `claude -p`의 턴 중간 메시지를 사용자 메시지로 집계하도록 바꿨다. 중계한 텍스트에는 `isSynthetic: true`를 표시한다
- computer use가 켜진 Mac에서 `computer-use`를 예약된 스킬 이름으로 바꿨다. 같은 이름의 사용자 스킬이나 명령어는 더 이상 불러오지 않고, 시작할 때 이름을 바꾸라는 안내가 나온다
- 데스크톱 Code 탭 세션의 기본 OpenTelemetry `service.name`을 `claude-code-desktop`으로 바꿨다. `claude-code`로 거르는 필터를 고치거나, 예전 이름을 유지하려면 `OTEL_SERVICE_NAME`을 설정한다
- 응답 로깅(`OTEL_LOG_ASSISTANT_RESPONSES=1`)이 꺼져 있으면, OpenTelemetry `tool_input`은 SendUserMessage나 Cowork 메시지 도구로 보낸 텍스트의 길이만 보여 주도록 바꿨다
- Self-hosted runner: `CLAUDE_CODE_OAUTH_TOKEN`의 prefix가 `oat01-`뿐 아니라 `oat02-`로도 끝날 수 있다. `oat01-`에 맞춘 proxy 규칙과 로그 마스킹을 고치고, 값 전체를 가린다
- macOS와 Linux에서 인자 없는 `claude self-hosted-runner setup`이 Claude 시작 전에 터미널에서 environment key를 묻고, 붙여넣을 때 숨기도록 바꿨다
- Anthropic API를 쓰는 Claude Desktop의 Code 탭은, 사용자 설정에 gateway 주소가 함께 있을 때 `claude`로 시작하지 않는 기본·side-request·alias·subagent 모델 id를 무시하도록 바꿨다
- Anthropic API를 쓰는 Claude Desktop의 Code 탭은, 사용자 설정에 gateway 주소가 함께 있을 때 200K 미만의 `CLAUDE_CODE_AUTO_COMPACT_WINDOW`를 무시하도록 바꿨다. 대신 `/autocompact`를 쓴다
- 데스크톱 앱의 Code 탭과 VS Code의 plan mode는, Manual이나 Accept edits에서 들어간 계획에 대해 auto mode 안전 검사가 판단할 수 없는 명령을 거부하지 않고 승인을 묻도록 바꿨다
- agent 화면에서 실행한 `/clear`처럼 파괴적인 질문에서 PgUp과 Home이 No로 이동하도록 바꿨다
- 터미널의 `/feedback` 초안이 Not now에서 열리고, 그 위에 보고서만 보내는 줄과 transcript까지 함께 보내는 줄을 따로 두도록 바꿨다
- 탭 방식 음성 받아쓰기는 새 단어 없이 60초가 지나거나 10분이 될 때까지 마이크를 켜 두도록 바꿨다. 이전 값은 15초와 2분이다. 그 뒤 텍스트는 전송하지 않고 남겨 두며, 다음 탭에서 이어 붙인다
- 탭 방식 음성 받아쓰기는 프롬프트를 전송하면 멈추도록 바꿨다. 텍스트를 편집하거나, 패널이 가리거나, 연결이나 별도 녹음 프로그램이 끊기면 멈추고 이유를 알린다
- `/schedule`, 권한 창, `/loop`의 클라우드 제안 문구를 "routine"이나 "cloud schedule" 대신 "cloud scheduled task"로 바꿨다. `/routines`는 계속 동작한다
- Claude 모바일 앱이나 claude.ai에서 모델을 바꿀 때, 새 모델에 저장된 effort 수준이 없으면 이전 모델에 저장한 수준을 유지하도록 바꿨다
- fullscreen footer 오른쪽에 레이블이 있으면, mod의 `PromptHint` 훅이 받는 `hint`에서 선택 텍스트용 hint를 빼도록 바꿨다
- `awsCredentialExport`가 무한정 기다리지 않고 10분 뒤 시간 초과되도록 바꿨다
- [VSCode] 제안된 diff를 닫아 편집이 적용되지 않는 더 많은 경우에 알림을 띄운다. 이미 답한 diff를 분할한 사본에서는 diff 알림을 띄우지 않는다
- [VSCode] 사이드바에서 `/rewind`로 대화를 복원할 때 self-paced `/loop`가 멈추면 경고를 띄운다
- [VSCode] Manage plugins의 각 줄에 설치된 버전을 표시한다
- [VSCode] Claude 프로세스가 시작 단계에서 멈췄을 때 Rewind가 "Checking code changes…"에 머물던 문제를 수정했다
- [VSCode] 모델 선택기를 연 직후 화살표 키가 엉뚱한 줄에서 시작하던 문제를 수정했다. `/model`이나 명령 메뉴로 열었을 때 스크린 리더가 강조된 모델을 읽지 않던 문제도 수정했다
- [VSCode] diff 화면의 "Copy deleted line"과 "Copy changed line"이 표시된 줄과 다른 줄을 복사하던 문제, 아래쪽 근처를 더블클릭하면 요청하지 않은 복사가 되던 문제를 수정했다
- [VSCode] 다음 표시 문제를 수정했다. 막힌 마이크 tooltip이 잘리던 문제, 긴 주소가 Web Fetch 줄 밖으로 넘치던 문제, High Contrast에서 사용량 막대가 가득 찬 것처럼 보이던 문제, Thinking 줄을 클릭하면 튀어 나가던 문제다
- [VSCode] 같은 창에서 첫 Logout이 진행 중인데 두 번째 Logout이 성공으로 보고되던 문제를 수정했다. 로그아웃 실패 오류에 Show logs 버튼을 추가했다
- [VSCode] Claude가 idle일 때 백그라운드 명령, agent, workflow, monitor가 끝나도 채팅에 알림이 없던 문제를 수정했다
- [VSCode] Windows 11 24H2 이상의 VS Code 1.101과 1.102에서 NTFS 드라이브에 있을 때 대화 fork, 메모리 열기·저장, 프로젝트 output style 생성이 실패하던 문제를 수정했다
- [VSCode] 사이트가 오류를 돌려주거나 따라가지 않은 redirect를 돌려줬는데도 Web Fetch가 성공 표시와 함께 "Fetched from"을 보여 주던 문제를 수정했다
- [VSCode] compaction된 대화를 다시 불러오거나 재개하거나 fork한 뒤, compaction 요약이 사용자 프롬프트로, 또 Rewind와 프롬프트 기록에 표시되던 문제를 수정했다
- [VSCode] Claude Code 사용자 설정과 관리 설정의 `spinnerVerbs`가 무시되던 문제를 수정했다
- [VSCode] mod의 오른쪽→왼쪽 텍스트에서 문장부호가 반대편에 표시되던 문제를 수정했다. 패널 글꼴에 box-drawing 문자가 없을 때 mod의 band나 pane이 너비 일부만 채우던 문제도 수정했다
- [VSCode] 마지막 Claude 탭을 닫은 뒤 비어 있고 잠긴 편집기 창이 다음 파일이나 Claude 탭 옆에 남던 문제를 수정했다
- [VSCode] 저장할 수 없는 세션 이름 변경이 조용히 되돌려지던 문제를 수정했다. 스크린 리더가 세션 상태, 열린 세션, 접힌 그룹을 읽지 못하던 문제도 수정했다
- [VSCode] 숨겨진 패널의 알림이 기다리는 세션 이름을 밝히지 않던 문제를 수정했다. 히브리어·아랍어 질문을 엉뚱한 순서로 읽던 문제, Claude 프로세스가 끝나 잘린 질문이 빨간 점만 보이던 문제도 수정했다
- [VSCode] 오류 메시지 없이 실패한 로그인이 아무 표시 없이 로그인 화면으로 돌아가던 문제를 수정했다. 그 탭에서 다시 로그인한 뒤에도 인증 오류가 현재 오류처럼 보이던 문제도 수정했다
- [VSCode] 일부 배너 위에 메뉴가 열리면 채팅이 움직이던 문제, 긴 세션에서 agent의 도구 호출 수가 줄어들던 문제를 수정했다. 이제 그중 몇 개가 목록에 있는지 보여 준다
- [VSCode] 확장자 없는 파일, 폴더, 줄·열 번호가 붙은 링크가 대부분 아무 동작도 하지 않던 문제를 수정했다
- [VSCode] 대화를 다시 열면 대기 메시지와 첨부 파일이 역순으로 표시되던 문제를 수정했다
- [VSCode] 오류로 끝난 질문의 저장된 결과에 텍스트가 없으면 "Something went wrong"이 표시되던 문제를 수정했다
- [VSCode] redacted thinking이 "Unsupported content type"으로 표시되던 문제를 수정했다
- [VSCode] 메시지 입력창이 입력기(IME)가 조합 중인 단어에 밑줄을 긋지 않던 문제를 수정했다
- [VSCode] Up 키를 누르고 있으면 보내지 않은 메시지가 이전 프롬프트로 바뀌던 문제를 수정했다. 불러온 프롬프트에 새 줄이 생기거나 지워진 뒤 Down으로 메시지를 되돌리지 못하던 문제도 수정했다
- [VSCode] Tab으로 완성한 `/model`이 가끔 모델을 바꾸던 문제, 실행 중인 작업이 없을 때 모델 선택기가 바로 닫히던 문제를 수정했다
- [VSCode] Claude 패널과 긴 세션을 여는 시간, 긴 응답 스트리밍 중 성능, 아주 큰 workspace의 진단 정보 읽기 속도를 개선했다
- [VSCode] 일반 텍스트 탭으로 연 명령과 한 줄 출력이 이제 줄바꿈된다
- [VSCode] 음성 받아쓰기가 인식된 말 없이 60초가 지나거나 10분이 되면 스스로 멈추도록 바꿨다. 이전 값은 15초와 2분이라 이제 마이크를 더 오래 켜 둘 수 있다
- [VSCode] 마이크가 오디오를 보내지 않거나 패널이 계속 숨겨져 있으면 음성 받아쓰기가 멈추고 이유를 알리도록 바꿨다

---

## 🎯 챌린지

이번 버전에서 내 환경에 적용해볼 만한 항목입니다.

### 1. 스킬 속 셸 명령에도 deploy-guard 적용
- **파일**: `~/.claude/settings.json`
- **근거**: 지금 `deploy-guard.sh`는 `PreToolUse`의 `Bash` 도구 호출만 검사한다. 그래서 스킬이나 slash command 안에 적힌 셸 명령(예: `eos-cdn-deploy`, `update-repos`)으로 `git push origin feat/*`가 실행되면 막지 못한다. 새 `PreSkillShellCommand` 훅에 같은 스크립트를 연결하면 이 빈틈이 닫힌다. 먼저 스크립트가 이 훅이 넘기는 입력 형식을 읽을 수 있는지 확인한다.
- **난이도**: ★★☆ (약 20분)

### 2. 플러그인 캐시의 `temp_*` 잔해 정리
- **파일**: `~/.claude/plugins/cache/`
- **근거**: 이번 버전부터 플러그인 복사에 실패해도 `temp_*` 폴더가 더는 쌓이지 않는다. 하지만 이전 버전에서 쌓인 폴더는 그대로 남는다. 플러그인을 많이 설치·해제해 왔으므로 `ls -d ~/.claude/plugins/cache/temp_*`로 남은 폴더를 확인하고 지워 디스크를 확보한다. 디스크 공간 관리 규칙에도 맞는 작업이다.
- **난이도**: ★☆☆ (약 5분)

### 3. 무시되고 있는 권한 규칙 점검
- **파일**: `~/.claude/settings.json`
- **근거**: 이제 `/permissions`는 다음 시작 때 무시될 규칙을 거부하고 이유를 보여 준다. 예를 들어 도구 이름 없이 적은 `rm -rf` 규칙은 지금까지 저장은 됐지만 실제로는 적용되지 않았다. `/permissions`를 열어 경고가 뜨는 규칙을 `Bash(...)` 형식으로 고친다.
- **난이도**: ★☆☆ (약 10분)

### 4. 훅이 확인을 요청하는 사유 문구 다듬기
- **파일**: `~/.claude/hooks/deploy-guard.sh`
- **근거**: 이제 PreToolUse 훅이 확인을 요청한 사유가 Read·Edit·Write 권한 창에도 표시된다. 훅이 `ask`를 돌려줄 때 사유를 한국어 한 줄로 분명하게 적어 두면, 권한 창에서 왜 멈췄는지 바로 알 수 있다. 나중에 matcher를 Bash 밖으로 넓힐 때도 그대로 쓸 수 있다.
- **난이도**: ★☆☆ (약 10분)
