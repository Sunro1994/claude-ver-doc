# Claude Code v2.1.347

> 배포일: 2026-12-15
> 작성일: 2026-12-15

---

# 요약본

## 신기능 (20건)
- **`/eval-builder` 추가 (유료 플랜 베타)** — 지난 pull request 에 `/code-review` 를 돌려 본다. `REVIEW.md` 를 바꾸면 리뷰가 나아지는지 확인한다.
- **auto mode 차단 작업 허용 프롬프트** — auto mode 가 막은 작업 때문에 Claude 가 멈추면 허용 여부를 묻는다.
  - 터미널 명령: `ctrl+x y` 는 항상 허용, `ctrl+x o` 는 이번 한 번만 허용.
- **계정·조직 전환 확인 프롬프트** — VS Code 와 백그라운드 세션에서 대화를 시작할 때와 다른 계정·조직으로 이어 가기 전에 묻는다. 순차 배포 중이다.
- **위험한 `rm` 차단** — macOS·Linux·WSL 에서 홈 폴더, 디스크 전체, 최상위 시스템 폴더를 지우는 `rm` 을 거부한다. 스크립트 안에서 실행해도 막는다.
  - self-hosted runner 와 임시 설정 폴더에서는 적용하지 않는다.
- **`/desktop`·`claude --desktop` 지원 확대** — API 키나 Console 계정으로 로그인한 사용자도 쓸 수 있다. `/desktop` 은 세션을 Claude Desktop 으로 복사하기 전에 묻는다.
- **기기 관리 기반 회사 로그인** — managed settings 에 `inferenceIdpOidc` 와 `ANTHROPIC_BASE_URL` 을 설정하면 회사 ID 제공자로 로그인한다. `apiKeyHelper` 스크립트가 필요 없다.
- **클라우드 환경의 MCP 서버 스킬 (베타)** — Bedrock·Vertex·Foundry 등에서 관리자가 `disableDirectMcpSkills` 를 `false` 로 두면 MCP 서버의 스킬을 쓸 수 있다. `claude -p` 는 제외된다.
- **MCP tasks 지원 확대** — 오래 걸리는 도구 호출을 fork, VS Code·Claude Desktop 의 서브에이전트, Bedrock·Vertex·Foundry 위의 두 앱에서 쓸 수 있다. `CLAUDE_CODE_DISABLE_MCP_TASKS=1` 로 끈다.
- **Enterprise Admin Console 로그인 만료 경고** — 만료 7일 전부터 경고한다. 시작 화면에 띄우고, `claude -p` 에서는 stderr 로 내보내며, `claude auth status` 에는 만료일을 표시한다.
- **OpenTelemetry HTTP 전송 재시도** — collector 에 닿지 않으면 다시 보낸다. 엔드포인트에 IPv6 주소와 `user:password@` 를 쓸 수 있다.
- **Artifact 검색** — Claude 의 Artifact 도구가 제목으로 artifact 를 찾는다.
- **플러그인 정리 실패 경고** — 마켓플레이스를 제거하거나 `claude plugin prune` 을 실행할 때 플러그인의 저장 옵션이나 시크릿을 지우지 못하면 경고한다.
- **로그아웃 시 MCP 철회 실패 경고** — `/logout`·`claude auth logout` 이 로그인 철회에 실패한 MCP 서버 이름을 알려 준다.
- **Self-hosted runner 무중단 시크릿 교체** — 재시작하지 않아도 orchestrator 가 `--environment-secret-file` 의 새 시크릿을 읽는다.
- **Self-hosted runner 상태 진단** — Linux 메모리 부족 시 로그 경고와 `/metrics` gauge 2개를 추가했다. `GET /healthz` 에 `connected`·`last_error` 가 들어가 runner 가 polling 하지 않는 이유를 보여 준다.
- **[VSCode] "Show older messages" 버튼** — 다시 연 compaction 세션이나 아주 긴 세션에서 이전 메시지를 다시 불러온다.
- **[VSCode] `claudeCode.transcriptWidth` 설정** — 새 화면의 대화 폭을 narrow·medium·wide 중에서 고른다. 넓은 탭에서는 기본으로 더 넓게 쓴다.
- **[VSCode] 새 화면 기능 추가** — 세션 기록에 Delete 버튼을 넣었고, prompt cache 남은 시간(분)을 보여 준다.
- **[Web] Owner 설정** — Team·Enterprise 플랜에서 개인 클라우드 환경을 끈다. 멤버는 조직이 공유한 환경에서만 새 세션을 연다.
- **[Web] "Download all" 버튼** — 클라우드 세션에서 Claude 가 보낸 여러 파일을 한 번에 받는다.

## 개선/수정 (24건)
- **[호환성 깨짐] `CLAUDE_CONFIG_DIR` 사용 시 `~/.claude` 지시문 미로드** — 이 환경변수를 설정하면 `~/.claude` 의 지시문을 읽지 않는다. 계속 쓰려면 해당 폴더의 `CLAUDE.md` 에 `@~/.claude/CLAUDE.md` 를 넣고 `rules` 를 `~/.claude/rules` 로 연결한다.
- **[호환성 깨짐] TLS 인증서 검증 강화** — CA 표시가 없거나 다른 용도로 제한된 root·intermediate 인증서를 거부한다. 인증서를 재발급하고 옛 사본을 지워야 한다.
- **[호환성 깨짐] `xargs` 경유 명령에 Bash 허용 규칙 미적용** — `Bash(rm *)`·`Bash(sed *)` 같은 규칙이 `xargs` 로 실행되는 명령은 허용하지 않는다. 대화형에서는 묻고, `claude -p` 에서는 거부한다.
- **[호환성 깨짐] Agent SDK·GitHub Actions 권한 강화** — `$` 나 괄호 같은 셸 문법이 들어간 읽기 전용 Bash 명령도 앱의 허가나 `Bash` 허용 규칙이 있어야 실행된다.
- **[호환성 깨짐] Self-hosted runner `--nested-model-access`** — server-managed settings 를 쓰는 세션 안에서 옛 버전 Claude Code 를 실행하면 거부한다. 업데이트하거나 옵션을 끈다.
- **auto mode 판단 수정** — 사용자의 말을 무시하던 문제를 고쳤다. 실행 중인 서브에이전트에 한 말, 프롬프트·계획을 거절한 것, gateway 환경에서 Claude 의 질문에 한 답을 이제 반영한다. 서브에이전트가 읽는 페이지에도 `WebFetch` 허용 규칙이 적용된다.
- **compaction 후 동작 수정** — `/compact` 직후나 새 프롬프트 직전에 compaction 이 돌면 Claude 가 직전 작업을 묻지 않고 이어 가라는 지시를 받던 문제를 고쳤다.
- **메모리·노트북 덮어쓰기 수정** — 읽지 않은 메모리나 다른 세션이 `MEMORY.md` 에 추가한 줄을 덮어쓰지 않는다. ID 없는 Jupyter 셀을 엉뚱하게 지우거나 덮어쓰지 않는다.
- **서브에이전트 안정성** — 중지 뒤 재시작되던 문제, "Send now" 가 서브에이전트를 멈추던 문제를 고쳤다. report·summary·findings·analysis 로 시작하는 `.md` 파일을 쓸 수 있고, 작업 중에 보낸 이미지를 열 수 있다.
- **스킬·명령 인자 `$N` 변경** — `$N` 은 한 자리 숫자만 뜻한다. 열 번째 이후는 `$ARGUMENTS[10]` 을 쓴다. `$20` 같은 가격 표기와 `ID$1` 처럼 대문자 뒤에 오는 `$N` 은 그대로 둔다.
- **플러그인·훅 수정** — 아직 설치되지 않은 `enabledPlugins` 플러그인이 로드되지 않던 문제를 고쳤다. `disableSideloadFlags` 를 해제한 뒤에도 세션이 거부되던 문제, `SessionStart` 훅이 `CLAUDE_ENV_FILE` 에 같은 줄을 반복해 추가하던 문제, `watchPaths` 나 큰 단축키 파일 때문에 입력이 멈추던 문제도 고쳤다.
- **MCP 수정** — `/mcp` 의 Re-authenticate 가 일부 서버에서 로그아웃시키던 문제를 고쳤다. 도구 목록이 빠지거나 낡던 문제와 `--channels` 메시지가 사라지던 문제도 고쳤다. 로그아웃하면 최근 MCP 로그인을 철회하도록 요청한다.
- **403 안내 수정** — 방화벽·프록시·조직 정책이 요청을 거부했을 때 `/login` 을 안내하지 않는다.
- **gateway·Bedrock·Vertex·Foundry 호환성** — `/effort`·compaction 뒤 모든 턴이 실패하던 문제와 LiteLLM fallback 실패를 고쳤다. 원인 모를 400 은 한 번 재시도한 뒤 선택 기능을 끈다. 첫 응답 대기는 5분에 끝난다. beta header 를 하나 더 보낸다.
  - effort 를 바꿔도 prompt cache 가 유지되고 `ultrathink` 는 xhigh 로 돈다. PDF 읽기, 파일 검색(최대 500개), compaction 에서 잘린 스킬 안내도 개선했다.
- **세션 재개·되감기 수정** — worktree 에서 `claude --continue` 가 옛 사본을 열던 문제, `/resume` 이 세션을 중복 표시하거나 옛 `CLAUDE.md` 를 주던 문제를 고쳤다. `/rewind` 는 남은 에이전트를 정리한다. `--rewind-files` 는 복원한 것이 없으면 status 1 로 끝난다.
- **`/code-review` 변경** — 대상을 지정하지 않으면 Graphite·git-town stack 의 현재 브랜치만 리뷰한다. 보안·`REVIEW.md` 관련 결과에 라벨을 붙인다. "Important" 라벨은 없앴다.
- **plan mode 변경** — 요구가 불분명하면 계획을 세우기 전에 더 자주 묻는다. `claude -p` 에서 없는 도구를 찾느라 턴을 쓰던 문제를 고쳤다.
- **Remote Control 변경·수정** — `/remote-control <message>` 는 Remote Control 을 켜고 메시지를 보낸다. `/remote-control off` 로 끈다. Stop 이 무시되던 문제와 연결 끊김·대기 상태가 잘못 표시되던 문제를 고쳤다.
- **화면·접근성 개선** — fullscreen 복사·마우스 조작, 좁은 창 잘림, 스크린 리더 안내, VoiceOver 읽기를 개선했다. 시작할 때 누른 Enter 가 fullscreen 제안을 수락하던 문제도 고쳤다.
- **플랫폼별 수정** — macOS: wildcard `Read` deny 규칙이 있을 때 네트워크 드라이브에서 샌드박스 명령이 느리던 회귀를 고쳤다. Linux: seccomp 크래시를 고쳤다. Windows: Astrill VPN 크래시, 보이지 않는 Explorer 창을 고쳤고 네트워크 드라이브에서 시작 속도를 개선했다.
- **VS Code 확장 수정** — 저장하지 않은 변경 누락, rewind 시 입력 삭제, diff 편집 유실, 대화 턴 누락, `/model` 표시 오류, `@browser` 탭 사용, 마이크 첫 단어 유실, telemetry 설정 무시를 고쳤다. 새 화면 속도도 개선했다.
- **Claude Code on the web 수정** — self-hosted runner 에서 MCP 폼이 안 보이던 문제, 저장되지 않는 환경 설정이 편집 가능하게 보이던 문제, 질문으로 끝난 예약 작업을 완료로 표시하던 문제를 고쳤다.
- **OpenTelemetry·gateway 헤더 변경** — `gen_ai.request.model` 에서 `[1m]` 을 뺐고, `gen_ai.response.id` 는 이제 메시지 ID 다. tmux·iTerm2 팀원은 `x-claude-code-request-class: subagent` 를 보낸다.
- **기타 수정·변경** — `/ultrareview` 취소 표시와 `/cost` 캐시 표시, 자동 업데이트 실패 줄, `claude purge` 안내, `~` 로 시작하는 `core.hooksPath`, tmux 팀원 이탈, `@` 경로 목록, `/design-sync`, inode 오판, 회사 인증서 연결, mods 를 고쳤다. 커넥터·웹에서 저장한 파일 권한을 바꿨고, Bazel 사용자를 위한 `PATH` 안내를 추가했다.

## 이번 버전의 핵심 키워드
**"안전장치와 권한 경계 강화"** — 위험한 `rm` 차단, 엄격해진 TLS·Bash 권한 규칙, auto mode 판단 수정으로 실수와 무단 실행을 막는 데 집중한 버전이다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- `/eval-builder` 추가 (유료 Claude 플랜 베타). 지난 pull request 에 `/code-review` 를 시험하고 `REVIEW.md` 변경이 도움이 되는지 확인한다.
- auto mode 가 차단한 작업을 허용할지 묻는 프롬프트 추가. 그 작업 없이 Claude 가 멈출 때 표시한다. 터미널 명령은 `ctrl+x y` 로 항상 허용하고 `ctrl+x o` 로 한 번만 허용한다.
- VS Code 와 백그라운드 세션에서 대화가 시작할 때와 다른 계정·조직으로 이어지기 전에 묻는 프롬프트 추가 (순차 배포 중)
- macOS·Linux·WSL 에서 홈 폴더, 디스크 전체, 최상위 시스템 폴더를 `rm` 하지 못하게 거부하는 검사 추가. 스크립트 안에서도 적용한다. self-hosted runner 와 임시 설정 폴더 사용 시에는 적용하지 않는다.
- API 키나 Console 계정으로 로그인한 사용자를 위해 `/desktop` 과 `claude --desktop` 추가. `/desktop` 은 세션을 Claude Desktop 으로 복사하기 전에 묻는다.
- 기기 관리를 통한 회사 로그인 추가. managed settings 에 `inferenceIdpOidc` 와 `ANTHROPIC_BASE_URL` 을 설정하면 `apiKeyHelper` 스크립트 없이 회사 ID 제공자로 로그인한다.
- Bedrock·Vertex·Foundry 등 다른 클라우드에서 MCP 서버의 스킬 사용 추가 (베타). 관리자가 managed settings 에서 `disableDirectMcpSkills` 를 `false` 로 설정한 경우에 쓸 수 있다. `claude -p` 에서는 쓸 수 없다.
- MCP tasks (오래 걸리는 도구 호출) 지원 범위 추가: fork, VS Code·Claude Desktop 의 서브에이전트, Bedrock·Vertex·Foundry 위의 두 앱. `CLAUDE_CODE_DISABLE_MCP_TASKS=1` 로 끈다.
- Enterprise Admin Console 로그인 만료 7일 전부터 경고 추가. 시작 시 표시하고, `claude -p` 에서는 stderr 로 출력하며, `claude auth status` 에는 날짜로 표시한다.
- collector 에 연결되지 않을 때 HTTP OpenTelemetry 전송 재시도 추가. 엔드포인트에 IPv6 주소와 `user:password@` 지원 추가.
- Claude 의 Artifact 도구에 검색 추가. 제목으로 artifact 를 찾는다.
- 플러그인 마켓플레이스 제거나 `claude plugin prune` 실행 시 플러그인의 저장 옵션·시크릿을 지우지 못하면 경고 추가
- `/logout` 과 `claude auth logout` 에 로그인 철회에 실패한 MCP 서버 이름을 알려 주는 경고 추가
- `/compact` 후, 또는 새 프롬프트 직전에 compaction 이 돌 때 Claude 가 직전 작업을 아무것도 묻지 않고 계속하라는 지시를 받던 문제 수정
- auto mode 가 허용 여부를 판단할 때 사용자의 말을 무시하던 문제 수정: 실행 중인 서브에이전트에 한 말, 터미널에서 프롬프트나 계획을 거절한 것, gateway 뒤에서 Claude 의 질문에 한 답
- Claude 가 서브에이전트를 통해 읽는 페이지에 `WebFetch` 허용 규칙이 적용되지 않던 문제 수정. auto mode 가 페이지마다 검토했고, `Agent` 에 대한 `ask` 규칙이 있으면 묻거나 `claude -p` 에서 실패했다.
- 방화벽·프록시·조직 정책이 요청을 거부할 때 (403) Claude Code 가 `/login` 실행이나 로그인을 안내하던 문제 수정
- `/mcp` 의 Re-authenticate 가 일부 서버에서 로그아웃시키던 문제 수정. 옛 토큰을 철회하려면 먼저 Clear authentication 을 선택한다 (anthropics/claude-code#113862)
- HTTP 서버의 첫 도구 목록이 잘리거나 Claude Code 가 로드하는 중에 바뀌면 세션 내내 MCP 도구가 빠지거나 낡은 상태로 남던 문제 수정
- Claude Code 가 도구 목록을 만들기 전에 channel (`--channels`) 이 보낸 메시지가 터미널에서 사라지던 문제 수정
- worktree 에서 `claude --continue` 가 Claude Desktop 대화의 옛 사본을 열던 문제, `/resume` 이 중지된 백그라운드 대화를 두 번 표시하거나 Claude 에게 옛 `CLAUDE.md` 를 주던 문제 수정
- `/rewind` 가 제거된 메시지가 시작한 에이전트를 실행 중으로 남겨 두던 문제, 쓸 수 있는 백업이 없는 파일을 알려 주지 않던 문제 수정. 이제 `--rewind-files` 는 복원된 것이 없으면 status 1 로 종료한다.
- Claude 가 읽지 않은 저장 메모리나 다른 세션이 `MEMORY.md` 에 추가한 줄을 덮어쓰던 문제 수정
- 셀에 ID 가 없는 Jupyter 노트북에서 Claude 가 엉뚱한 셀을 지우거나 덮어쓰던 문제 수정
- 중지한 서브에이전트가 Claude 앱에서 늦게 도착한 메시지로 다시 시작되던 문제, "Send now" 가 서브에이전트를 백그라운드로 옮기지 않고 가끔 중지시키던 문제 수정
- 서브에이전트가 이름이 report·summary·findings·analysis 로 시작하는 `.md` 파일을 쓰지 못하던 문제 수정 (anthropics/claude-code#44657, anthropics/claude-code#81475)
- Claude 가 작업 중일 때 보낸 이미지를 서브에이전트와 도구가 열지 못하던 문제 수정
- 스킬·명령의 `$20` 같은 가격 표기가 인자로 덮어써지던 문제 수정. 이제 `$N` 은 한 자리 숫자이므로 그 이후 인자는 `$ARGUMENTS[10]` 을 쓴다 (anthropics/claude-code#87109)
- 자신의 `enabledPlugins` 설정에 있는 플러그인이 아직 컴퓨터에 없으면 로드되지 않던 문제 (anthropics/claude-code#76759), 짧은 `claude -p` 실행에서 claude.ai 플러그인이 로드되지 않던 문제 수정
- 관리자가 server-managed settings 에서 `disableSideloadFlags` 를 제거한 뒤에도 `--plugin-dir`·`--mcp-config`·`--agents` 세션이 계속 거부되던 문제 수정
- `CLAUDE_ENV_FILE` 에 내용을 덧붙이는 `SessionStart` 훅이 재개·compaction 때마다 같은 줄을 추가해 모든 Bash 명령이 실패할 수 있던 문제 수정
- `/clear` 후 `SessionStart` 훅 메시지가 표시되지 않던 문제, 프롬프트에 대한 `mcp_tool` 훅의 일반 텍스트가 Claude 에 전달되지 않던 문제, `claude -p` 시작 시 플러그인 `InstructionsLoaded` 훅이 실행되지 않던 문제 수정
- 훅의 `watchPaths` 가 거대한 폴더를 가리킬 때, 또는 단축키 파일이 매우 클 때 시작 시 입력이 몇 초씩 멈추던 문제 수정
- 시작 시 메시지를 보내려고 누른 Enter 가 fullscreen 사용 제안을 수락해 Claude Code 가 재시작되고 메시지가 사라지던 문제 수정
- effort 설정을 버리거나 바꿔 쓰는 gateway 뒤에서 `/effort` 나 compaction 후 모든 턴이 실패하던 문제, LiteLLM 이 옛 모델로 fallback 할 때 턴이 실패하던 문제 수정
- `/ultrareview` 시작 중 Esc 를 누르면 리뷰가 그대로 실행돼 과금될 수 있는데도 "cancelled" 로 표시하던 문제 수정. 이제 실제로 중지하거나, 중지하지 못했다고 알린다.
- Claude 가 advisor 에게 물은 뒤 `/cost` 와 status line 이 일어나지 않은 prompt cache miss 를 표시하던 문제 수정 (anthropics/claude-code#114031)
- 이후 업데이트 확인이 성공해도 빨간 "Auto-update failed" 줄이 종료할 때까지 남던 문제 수정
- `claude -p` 의 plan mode 가 계획을 내기 전에 없는 도구를 찾느라 턴을 쓰던 문제 수정
- `claude purge` 가 worktree 메모리처럼 실제로는 남기는 메모리를 지운다고 표시하던 문제 수정. 이제 남기는 것을 경고한다.
- 저장소의 `core.hooksPath` 가 `~` 로 시작하면 Claude Code 가 worktree 를 만든 뒤 git 훅이 실행되지 않던 문제 수정
- tmux·iTerm2 pane 의 팀원이 그 pane 에서 `←` 를 누르거나 `/background`·`/tui`·`/setup-bedrock`·`/setup-vertex` 를 실행하면 팀을 떠나던 문제 수정
- `@./` 같은 경로 목록 수정: Windows 에서 Tab 이 목록을 닫았고, Enter 나 Tab 이 다른 단어를 덮어쓰거나 이름이 비슷한 파일을 고를 수 있었다.
- fullscreen 모드에서 복사한 텍스트에 `@`·`/` 메뉴 뒤의 줄이 섞이거나 "Jump to bottom" 라벨 아래 단어가 빠지던 문제 수정
- 좁은 창에서 `/memory` 의 파일 이름과 `/model` 의 기본 모델이 잘리고 Web Search 의 "don't ask again" 이 숨던 문제 수정
- 스크린 리더 모드 수정: 백그라운드 세션의 프롬프트가 Esc 만 받았고, macOS Terminal 에서 VoiceOver 가 새 텍스트를 건너뛰었다.
- `/design-sync` 가 일부 폰트·컴포넌트·문서를 빠뜨리고 일부 toast·dialog 를 잘라 내던 문제 수정
- 디스크가 남은 inode 수를 보고하지 않을 때 실패한 명령의 원인을 inode 부족으로 돌리던 문제 수정 (anthropics/claude-code#113387)
- 적용 IP 주소를 제한하는 회사 인증서 환경에서 연결이 실패하던 문제 수정
- mods 수정: compaction 훅이 제거한 메시지가 재개 시 되돌아왔고, 일부 서드파티 모델의 도구 호출이 사라졌으며, claude.ai 커넥터가 두 번째 로그인을 요구했다.
- macOS: wildcard `Read` deny 규칙이 설정된 경우 네트워크·클라우드 드라이브에서 샌드박스 명령이 시작하는 데 몇 분 걸리던 문제 수정 (2.1.346 회귀)
- Linux: seccomp 프로필이 `personality` 시스템 콜을 막는 환경에서 시작 시 Claude Code 가 크래시하던 문제 수정
- Remote Control: Claude 가 시작하기 전에 Stop 을 눌렀는데도 메시지가 실행되던 문제, auto mode 프롬프트가 대기 중인데 Claude Desktop·VS Code 세션이 idle 로 표시되던 문제 수정
- Windows: Astrill VPN 이 설치된 경우 시작 시 크래시하던 문제 수정
- Windows: 폴더와 파일 링크가 보이지 않는 Explorer 창에서 열리던 문제 수정
- Bedrock·Google Cloud·Claude apps gateway 에서 `/effort` 와 `ultrathink` 개선: 새 모델에서는 effort 를 바꿔도 prompt cache 가 유지되고, `ultrathink` 는 해당 턴을 xhigh 로 실행한다.
- Bedrock·Vertex·Foundry 와 telemetry 를 끈 환경에서 읽기 개선: @-mention 한 짧은 PDF 를 열고, 긴 PDF 는 처음 10쪽을 읽으며, 한 번에 최대 500개 파일을 찾는다.
- Bedrock·Vertex·Foundry 와 telemetry 를 끈 환경에서 compaction 개선: 어떤 스킬이 잘렸는지 Claude 에게 알려 다시 로드할 수 있게 한다.
- fullscreen 모드 마우스 사용 개선: 스크롤바, 패널 닫기 버튼, 슬라이더 화살표를 더 쉽게 누를 수 있다.
- 스크린 리더 모드 개선: 제목과 인용이 무엇인지 읽어 주고, `/`·`@` 가 제안 개수를 알려 주며, macOS Terminal 의 VoiceOver 가 응답이 끝나면 한 번 읽는다.
- Windows: 매핑된 네트워크 드라이브에 있는 프로젝트의 시작 시간 개선
- (호환성 깨짐) `CLAUDE_CONFIG_DIR` 변경: 설정하면 `~/.claude` 지시문을 로드하지 않는다. 유지하려면 해당 폴더의 `CLAUDE.md` 에 `@~/.claude/CLAUDE.md` 를 추가하고 `rules` 를 `~/.claude/rules` 로 링크한다.
- (호환성 깨짐) TLS 변경: CA 로 표시되지 않았거나 다른 용도로 제한된 신뢰 root·intermediate 인증서를 거부한다. 재발급하고 옛 사본을 지운다.
- (호환성 깨짐) `Bash(rm *)`·`Bash(sed *)` 같은 Bash 허용 규칙이 `xargs` 가 실행하는 해당 명령을 더 이상 포함하지 않도록 변경. 이제 묻거나, `claude -p` 에서는 거부한다.
- (호환성 깨짐) Agent SDK 앱과 Claude Code GitHub Actions 변경: `$` 나 괄호 같은 셸 문법이 있는 읽기 전용 Bash 명령은 이제 앱의 허가나 `Bash` 허용 규칙이 필요하다.
- plan mode 가 원하는 것이 불분명할 때 계획 전에 더 자주 묻도록 변경
- `/remote-control <message>` 가 Remote Control 을 켜고 메시지를 Claude 에 보내도록 변경. 세션 이름은 `/rename` 으로 정한다. 이제 `/remote-control off` 로 끈다.
- `claude remote-control --only-plugins claude-science` 변경: root 는 `--dangerously-skip-sandbox` 와 함께 쓸 수 있고, job scheduler 가 있으면 GPU 에 대해 묻으며, 대부분의 업데이트에서 다시 묻지 않는다.
- 스킬·명령에서 `ID$1` 처럼 대문자 한두 개 뒤에 쓴 `$N` 을 그대로 두도록 변경. 대신 `$ARGUMENTS[1]` 을 쓴다.
- `/logout` 과 `claude auth logout` 이 가능하면 MCP 서버에 최근 사용한 로그인 철회를 요청하도록 변경. 일부 서버는 다른 컴퓨터에서도 로그아웃시킨다.
- 대상 없는 `/code-review` 가 Graphite·git-town stack 의 현재 브랜치만 리뷰하도록 변경. 전체를 리뷰하려면 `/code-review origin/main...HEAD plus uncommitted changes` 를 쓴다.
- `/code-review` 결과 변경: 보안이나 `REVIEW.md` 관련 결과에 라벨을 붙이고, 라벨 없는 결과는 모두 중요하므로 "Important" 를 없앴다.
- gateway 와 Bedrock·Vertex·Foundry 에서 원인 모를 400 오류 복구 방식 변경: 한 번 재시도한 뒤 `/clear` 전까지 선택적 API 기능을 끈다.
- Bedrock·Google Cloud·Claude apps gateway 요청에 beta header 를 하나 더 싣도록 변경. 프록시가 거부하면 통과시키거나 `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1` 로 모두 뺀다.
- custom base URL·gateway·Bedrock·Vertex·Foundry 에서 첫 응답 대기가 5~6분이 아닌 5분에 끝나도록 변경. 더 기다리려면 `CLAUDE_STREAM_IDLE_TIMEOUT_MS` 를 올린다.
- Claude 에 로그인한 상태에서 커넥터와 웹으로부터 Claude 가 저장한 파일 변경: macOS·Linux 에서는 본인만 읽을 수 있고, macOS·Windows 에서는 다운로드한 파일로 표시된다.
- 새 `rm` 검사를 위해 Claude 의 `PATH` 변경: 사용자와 Claude 가 번갈아 작업할 때 Bazel 8 이하가 다시 빌드하면 설정에 `--action_env=PATH=<your PATH>` 와 `--host_action_env=PATH=<your PATH>` 를 넣는다.
- OpenTelemetry `claude_code.llm_request` span 변경: `gen_ai.request.model` 에서 `[1m]` 태그를 빼고, `gen_ai.response.id` 는 이제 메시지 ID 이며 실패한 요청에는 없다.
- gateway 힌트 헤더 변경: tmux·iTerm2 pane 의 팀원은 이제 `main` 대신 `x-claude-code-request-class: subagent` 를 보낸다.
- mods 가 로드·리로드 같은 일상적인 줄을 대화 기록에서 빼도록 변경. 실패는 계속 표시한다.
- Self-hosted runner: 재시작 없는 시크릿 교체 추가. orchestrator 가 `--environment-secret-file` 에서 새 시크릿을 읽는다.
- Self-hosted runner: Linux 메모리 부족에 대한 로그 경고와 `/metrics` gauge 2개 추가. `GET /healthz` 에 `connected` 와 `last_error` 를 추가해 runner 가 polling 하지 않는 이유를 보여 준다.
- Self-hosted runner: 한 세션의 출력을 읽지 못하면 runner 가 종료되고 모든 세션이 멈추던 문제 수정
- Self-hosted runner: (호환성 깨짐) `--nested-model-access` 와 server-managed settings 를 쓰는 세션 변경: 그 안에서 시작한 옛 버전 Claude Code 는 거부된다. 업데이트하거나 옵션을 끈다.
- [VSCode] 다시 연 compaction 세션과 아주 긴 세션에서 이전 메시지를 다시 보여 주는 "Show older messages" 버튼 추가
- [VSCode] 새 화면용 `claudeCode.transcriptWidth` 설정 추가 (narrow·medium·wide). 이제 넓은 탭에서는 기본으로 더 넓게 쓴다.
- [VSCode] 새 화면에 추가: 채팅 세션 기록의 Delete 버튼 (anthropics/claude-code#91945), prompt cache 남은 시간(분) (anthropics/claude-code#115157)
- [VSCode] @-mention 한 파일의 저장하지 않은 변경을 Claude 가 놓치던 문제 수정
- [VSCode] 코드 되감기 시 메시지를 보내기 전 입력했지만 저장하지 않은 텍스트를 지우던 문제 수정
- [VSCode] 제안된 diff 를 바로 저장하거나 수락 전에 파일이 바뀌면 diff 편집이 사라지던 문제, 느린 format on save 가 Claude 의 다음 편집을 잃게 하던 문제 수정
- [VSCode] 답하지 않고 둔 질문·권한 프롬프트 뒤에 다시 연 대화에서 이후 턴이 빠지던 문제 수정
- [VSCode] 패널에서 세션으로 돌아오거나 Kill Terminal 후 터미널에서 한 턴이 사라지던 문제 수정
- [VSCode] `/model` 이 세션의 첫 모델로 돌아갔다고 표시하면서 프롬프트는 다른 모델로 계속 보내던 문제 수정
- [VSCode] 세션을 fork 하거나 되감은 뒤 서브에이전트가 이전 작업을 잃던 문제 ("No transcript found") 수정
- [VSCode] `@browser` 가 연 Chrome 탭이나 목록에서 고른 탭을 Claude 가 쓰지 못하던 문제 수정. `/clear` 는 직접 고른 페이지가 아니면 그 탭을 닫는다.
- [VSCode] `search.followSymlinks` 가 꺼져 있는데 @-mention 제안이 링크를 따라가던 문제, 아주 큰 폴더에서 파일을 빠뜨리거나 정확한 이름을 낮게 매기던 문제 수정
- [VSCode] 줄 맨 앞에 붙여 넣은 코드를 보낼 때 첫 줄 들여쓰기가 사라지던 문제 수정
- [VSCode] 이름을 바꾼 세션이 큰 메시지 뒤에 옛 이름으로 돌아가던 문제 수정
- [VSCode] 마이크 버튼이 녹음 시작 전에 준비된 것처럼 보여 첫 단어가 사라지던 문제 수정
- [VSCode] VS Code telemetry 설정을 끈 뒤에도 작업 중이거나 백그라운드 작업을 실행하거나 Remote Control 을 쓰는 세션이 사용 이벤트를 보내던 문제 수정
- [VSCode] 새 화면 수정: 열린 프롬프트 아래 입력한 텍스트가 다섯째 줄부터 사라졌고, Cursor 사이드바에 Session history 와 New session 이 없었다.
- [VSCode] 새 화면에서 계획 탭이 열려 있을 때 plan 링크가 동작하지 않던 문제 수정 (anthropics/claude-code#116606)
- [VSCode] 새 화면 속도 개선: 긴 세션 열기·전환, Find, `@` 뒤 파일 목록. 파일 목록은 이제 입력하는 대로 갱신된다.
- [Claude Code on the web] Team·Enterprise 플랜에 개인 클라우드 환경을 끄는 Owner 설정 추가. 멤버는 조직과 공유된 환경에서만 새 세션을 시작할 수 있다.
- [Claude Code on the web] 클라우드 세션에서 Claude 가 여러 파일을 한 번에 보낼 때 쓰는 "Download all" 버튼 추가
- [Claude Code on the web] self-hosted runner 세션에서 MCP 서버의 폼·링크 요청이 표시되지 않아 Claude 가 timeout 까지 기다릴 수 있던 문제 수정
- [Claude Code on the web] 일부 클라우드 세션이 저장할 수 없는 환경 설정 편집을 제안하던 문제 수정
- [Claude Code on the web] Claude 의 질문으로 끝난 예약 작업 실행을 완료로 표시하던 문제 수정
- [Remote Control] 연결이 끊긴 터미널 세션에 메시지를 보내면 가끔 Claude 가 답하는 것처럼 보이던 문제 수정. 이제 재연결될 때까지 메시지가 대기한다고 페이지에 표시한다.
