# Claude Code v2.1.352

> 배포일: 2026-12-18
> 작성일: 2026-12-18

---

# 요약본

## 신기능 (16건)
- **`/code-review --stack`** — 현재 브랜치와 그 아래에 쌓인 브랜치를 한 번에 리뷰한다. 결과는 브랜치별로 묶어 보여 준다.
  - `--comment` 를 함께 쓰면 각 결과가 해당 브랜치의 PR 에 따로 달린다.
- **MCP 도구 파라미터 단위 권한 규칙** — 설정 파일에서 MCP 도구의 파라미터 하나를 기준으로 deny·ask 규칙을 건다. 예: `mcp__github__create_pull_request(repo:acme*)`.
- **`pluginRedirects` 관리 설정** — 조직이 사용자의 플러그인을 자기 마켓플레이스의 검증된 사본으로 옮긴다. 활성 상태와 비밀이 아닌 옵션은 그대로 유지한다.
- **`/diff` 저장소 탭** — `/add-dir` 로 추가한 저장소 등 세션의 저장소별로 탭이 생긴다. 여러 저장소가 든 폴더에서 시작한 세션도 지원한다.
- **`sandbox.network.allowLocalPorts`** — macOS 샌드박스 안 명령이 지정한 localhost 포트에 접속할 수 있다.
- **Google Cloud fast mode** — Claude Models on Google Cloud(Anthropic 관리)에서 Opus 5.5·최신 Fable 에 `/fast` 를 쓴다. Claude Desktop 은 제외한다. 거절되면 표준 속도로 돌아간다.
- **`OTEL_LOG_TOOL_NAMES`** — OpenTelemetry 의 tool·`skill_activated`·`plugin_loaded` 이벤트에 MCP·스킬·플러그인 이름을 남긴다. 도구 입력값은 남기지 않는다.
- **`/claude-api` 스킬 Rust 지원** — Rust 프로젝트에서 cURL 대신 Anthropic Rust SDK 를 쓴다.
- **`CLAUDE_CONFIG_DIR` 경고** — 값이 `~` 로 시작하면 시작 시 경고한다. `~` 가 펼쳐지지 않아 프로젝트마다 설정 폴더가 따로 생기기 때문이다.
- **`/doctor` 경고 추가** — macOS 파일 감시 서비스가 메모리를 과하게 쓰거나, 시작 파일 없이도 셸 시작이 느리면 경고한다.
- **Self-hosted runner 로그 경고** — 깨진 `managed-mcp.json`, 잘못된 관리 설정, `settings.json` 안의 `mcpServers`(무시됨), 실패하거나 로그인이 필요한 호스트 MCP 서버를 경고한다.
- **[VSCode] 로그인 만료 경고** — 만료 3일 전부터 경고와 재로그인 링크를 띄운다.
- **[웹] GitHub 저장소 접근 경고** — 클라우드 세션에 고른 저장소에 접근·push 권한이 없을 수 있으면 경고한다.
- **[웹] "Skip for now" 버튼** — 일부 Team·Enterprise 구성원이 GitHub 연결 없이 클라우드 세션 설정을 넘어간다.
- **[Claude Tag] Slack `!effort`** — `!effort xhigh` 처럼 스레드별 작업 강도를 정한다.
- **[Claude Tag] 허용 도메인 경로 패턴** — 관리자가 도메인의 일부 경로만 허용한다.

## 개선/수정 (23건)
- **회귀 버그 4건 수정** — `/compact` 뒤 Claude in Chrome 이 작성 중인 페이지를 덮어쓰던 문제(2.1.349), 홈 폴더가 git 저장소일 때 git 명령마다 묻던 문제(2.1.349), 래퍼 `CLAUDE_CODE_SHELL` 의 `builtin: not found`(2.1.348), `X=1; ls` 같은 명령이 세션 초반 권한을 묻던 문제(2.1.333)를 고쳤다.
- **대화 유실 수정** — resume 시 이전 대화 유실(headless·SDK·클라우드), `/clear` 직후 보낸 메시지 유실, 백그라운드 이동 시 저장 안 된 대화 유실, `--bg --resume` 사본 유실, Windows 에서 백신·동기화 프로그램 잠금으로 인한 기록 유실을 막았다.
- **`claude -p` 결과 잘림 수정** — 답변 마지막 부분만 나오거나, thinking 으로 끝나면 빈 결과가 나오던 문제를 고쳤다.
- **파일 삭제 사고 수정** — 워크트리 제거 시 내부에 마운트된 디스크·폴더 파일까지 지우던 문제(Linux·WSL), `claude purge` 가 비슷한 경로(`my_app`/`my-app`)의 다른 프로젝트 세션을 지우던 문제를 고쳤다.
- **로그인·계정 수정** — Claude Desktop 이 `~/.claude.json` 의 계정을 덮어써 다른 세션의 계정이 바뀌던 문제, 갱신 중 로그아웃, claude.ai 동기화 스킬의 "Unknown skill", 커넥터 재인증 표시, 잘못된 구독·조직 오류 문구를 고쳤다.
- **게이트웨이·모델 폴백** — 게이트웨이가 최신 모델을 거절하면 이전 모델로 넘어간다. `claude --agent` 도 쓸 수 없는 모델이면 낮춘다. Claude apps gateway 기본값이 게이트웨이가 제공하는 최신 Opus·Sonnet 으로 바뀌고 `/model` 에 제공 버전이 보인다.
  - 이전 버전 고정은 `ANTHROPIC_DEFAULT_OPUS_MODEL`·`ANTHROPIC_DEFAULT_SONNET_MODEL` 로 한다.
  - 입력을 한 번에 보내는 게이트웨이의 파라미터 누락, `CLAUDE_CODE_EXTRA_BODY` 의 thinking 설정 오류도 고쳤다.
- **긴 세션 수정** — 아주 긴 메시지 하나 때문에 이후 모든 메시지가 "Prompt is too long" 으로 실패하던 문제, compaction 마다 도구 호출 목록을 쌓아 기록이 수 GB 로 커지던 문제를 고쳤다.
- **중복 실행 방지** — 시작된 명령을 Esc 로 멈췄을 때 "거절됨" 으로 전달돼 작업을 두 번 하던 문제, 새 메시지로 끊긴 커넥터 작업(메일 발송 등)을 반복하던 문제를 고쳤다.
- **워크플로 이어서 재개** — 사용량 한도 리셋이나 재개 후 워크플로 에이전트가 처음부터 다시 시작하지 않고 멈춘 지점부터 이어간다.
- **서브에이전트·백그라운드 수정** — 백그라운드 서브에이전트 재개 지연, 멈춘 서브에이전트가 "거절됨" 으로 오인해 이어가지 않던 문제, 멈춘 서브에이전트의 프로세스 잔존, 멈춘 팀원이 대기 중 도구 호출을 계속 실행하던 문제를 고쳤다.
- **플랜 모드·`/goal` 수정** — 빈 계획 승인 요청, 승인 시 붙여넣은 그림 유실, "clear context" 승인 후 환경 정보 누락, `/goal` 의 턴 제한 미준수를 고쳤다.
- **화면 표시 수정** — `/compact` 뒤 화면 메시지가 지워지던 문제(이제 스크롤백에 남음), 전체화면 스피너 멈춤, 한국어 등으로 명령 입력 시 `/` 메뉴가 닫히던 문제, tmux 3.7 글자 누락, Windows 줄 밀림을 고쳤다.
- **`/code-review` 기본 동작 변경** — `claude -p`·VS Code 에서 Opus 5.5·Fable(max 미만)은 놓친 버그를 찾고 사소한 결과를 숨긴다. `--include-nits`·`--include-pre-existing` 로 다시 본다.
- **auto mode 재귀 삭제 차단** — 안전 검사가 걸러낸 재귀 삭제는 ask 규칙이 있어도 차단한다. 재시도를 허용하면 규칙의 확인창이 뜬다.
- **구독 요청 경로 변경** — 사용자 인증서·TLS 설정이 있는 Pro·Max·Ultra 세션은 일부 요청을 `/v1/messages/` 하위 경로로 보낸다. 2027-01-05 이후 프록시·사용자 CA 뒤의 모든 유료 구독으로 확대한다. 프록시 규칙은 `/v1/messages` 접두어로 맞춰야 한다.
- **1분 넘은 명령 백그라운드 이동** — Bedrock·Vertex·Foundry 또는 텔레메트리 꺼짐 환경에서 서브에이전트 메시지가 오면 백그라운드로 옮긴다. 이때 `PostToolUse` 훅은 출력 없는 성공을 받는다. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` 로 끄면 모든 백그라운드 작업이 꺼진다.
- **Windows 검색 개선** — Grep·Glob 이 검색 프로세스 하나를 재사용해 빨라진다(`USE_BUILTIN_RIPGREP=0` 으로 해제). 하위 폴더에서 `src/*.ts` 패턴이 아무것도 못 찾던 문제를 고쳤다.
- **`CLAUDE_CODE_ENABLE_XAA` 제거** — 실험적 XAA 로그인을 없앴다. 해당 MCP 서버는 `/mcp` 의 일반 OAuth 로그인을 쓴다.
- **Self-hosted runner 호환성 깨짐 변경** — 로그 문구가 바뀌어 알림 규칙 수정이 필요하다. `EnterWorktree` 가 서브모듈이나 시작 시 없던 저장소를 거부한다.
- **[VSCode] 수정 묶음** — 방향 문자 텍스트 편집 오류, Manual 모드 해제, 제안 편집 탭 입력 유실, 저장 시 편집 거절, 재로드 시 프롬프트 유실, 사용량 한도 뒤 자동 턴 시작, `toUpperCase is not a function` 오류를 고쳤다.
- **[웹] 클라우드 세션 수정** — 유휴 중지된 세션의 편집·Rewind 실패, clone 중단 시 저장소 누락, MCP 입력 폼 사라짐, 백그라운드 빌드 대기 중 유휴 표시를 고쳤다. 조직이 끈 모델의 예약 작업은 같은 계열의 최신 허용 모델로 돈다.
- **기타 변경** — Terminal.app·Ghostty·Rex 전체화면 스크롤 가속 기본 꺼짐(`wheelScrollAccelerationEnabled`), Artifact 최대 크기 23 MiB → 32 MiB, Claude Desktop 서드파티 Sonnet 5.5·Haiku 5.5 자동 압축 창 1M → 500K, MCP 이벤트 구독 30분 종료 해제, 폴더 신뢰 질문이 No 기본 메뉴로 바뀌었다.
- **macOS·`/mcp` 개선** — 최신 macOS 에서 붙여넣기로 세션이 종료되던 문제를 줄였다. `/mcp` 가 승인 대기·거절된 `.mcp.json` 서버와 조치 방법을 보여 준다.

## 이번 버전의 핵심 키워드
**"유실 차단과 폴백"** — 대화·파일·로그인 유실을 대거 막고, 게이트웨이와 모델 거절 시 이전 모델로 넘어가게 했다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- `/code-review --stack` 추가: 브랜치와 그 브랜치가 쌓여 있는 브랜치들을 한 번에 리뷰하고, 결과를 브랜치별로 묶는다. `--comment` 와 함께 쓰면 각 결과가 해당 브랜치의 PR 에 달린다
- 설정 파일에서 MCP 도구의 파라미터 하나에 대한 deny·ask 규칙 지원 추가. 예: `mcp__github__create_pull_request(repo:acme*)`
- `pluginRedirects` 관리 설정 추가: 조직이 사용자를 플러그인에서 자신이 관리하는 마켓플레이스의 검증된 사본으로 옮길 수 있다. 활성 상태와 비밀이 아닌 옵션은 유지된다
- `/diff` 에 세션 저장소별 탭 추가(`/add-dir` 로 추가한 저장소 등). 여러 저장소를 담은 폴더에서 시작한 세션의 `/diff` 지원 추가
- macOS 샌드박스 명령이 특정 localhost 포트에 접속하도록 `sandbox.network.allowLocalPorts` 추가
- Claude Models on Google Cloud(Anthropic 관리)에서 Opus 5.5 와 최신 Fable 에 fast mode(`/fast`) 추가. Claude Desktop 은 제외. 거절되면 표준 속도로 돌아간다
- OpenTelemetry 의 tool, `skill_activated`, `plugin_loaded` 이벤트에 도구 입력 없이 MCP·스킬·플러그인 이름을 기록하는 `OTEL_LOG_TOOL_NAMES` 추가
- `/claude-api` 스킬에 Rust 추가: Rust 프로젝트에서 Claude 가 cURL 을 제안하는 대신 Anthropic Rust SDK 를 쓴다
- `CLAUDE_CONFIG_DIR` 이 `~` 로 시작하면 시작 시 경고 추가: `~` 가 펼쳐지지 않아 프로젝트마다 별도 설정 폴더가 생긴다
- macOS 파일 감시 서비스가 메모리를 너무 많이 쓰거나 셸이 시작 파일 없이도 느리게 시작할 때 `/doctor` 와 `claude doctor` 에 경고 추가
- `/compact` 뒤 다른 웹사이트를 요청하면 Claude in Chrome 이 작성 중인 페이지를 이전보다 자주 덮어쓰던 문제 수정(2.1.349 회귀)
- git 저장소인 홈 폴더 아래에서 git 명령이 매번 묻던 문제 수정: 이제 확인창이 해당 저장소를 신뢰해 질문을 끝내는 명령을 알려 준다(2.1.349 회귀)
- `CLAUDE_CODE_SHELL` 이 일반 `sh` 를 띄우는 래퍼 스크립트일 때 Bash 출력에 `builtin: not found` 줄이 나오던 문제 수정(2.1.348 회귀)
- `X=1; ls` 처럼 셸 변수를 설정하는 Bash 명령이 세션 초반 잠깐 권한을 묻던(또는 `-p` 에서 거부되던) 문제 수정(2.1.333 회귀)
- 다운로드가 끊겼을 때 npm 업데이트가 정상 동작하던 Claude Code 를 실행되지 않는 버전으로 바꾸던 문제 수정
- 빈 메시지나 백그라운드 작업 보고 뒤 등, headless·SDK·클라우드 세션이 resume 시 이전 대화를 잃던 문제 수정
- Claude 작업 중 `/clear` 뒤 보낸 메시지가 사라지던 문제 수정
- 시작된 명령·편집을 Esc 로 멈추면 Claude 에게 "거절됨" 으로 전달돼 작업을 두 번 할 수 있던 문제 수정
- 사용량 한도 리셋 뒤나 워크플로 재개 시 워크플로 에이전트가 처음부터 다시 시작하던 문제 수정. 이제 멈춘 지점부터 이어간다
- `claude -p` 결과가 Claude 답변의 마지막 부분만 담거나, 답변이 thinking 으로 끝나면 비어 있던 문제 수정(anthropics/claude-code#117290, anthropics/claude-code#117229)
- 워크트리 제거 시 그 안에 마운트된 디스크·폴더의 파일까지 지우던 문제 수정(Linux·WSL)
- `claude purge` 가 `my-app` 을 지울 때 `my_app` 처럼 비슷한 경로의 다른 프로젝트 세션까지 지우던 문제 수정. 두 프로젝트가 공유하는 메모리는 여전히 지워진다
- `←`, `/background`, 종료 대화상자로 세션을 백그라운드로 옮길 때 디스크에 저장되지 않은 대화를 잃던 문제 수정. 이제 세션이 열린 채로 남고 이유를 알려 준다
- `claude --bg --resume <id>` 로 만든 백그라운드 사본이 첫 턴 전에 재시작되면 대화를 잃던 문제 수정
- Bedrock·Vertex·Foundry·게이트웨이, 텔레메트리 꺼짐 환경에서 아주 긴 메시지 하나 때문에 이후 모든 메시지가 "Prompt is too long" 으로 실패하던 문제 수정
- 매 compaction 마다 전체 도구 호출 목록을 또 저장해 아주 긴 세션의 기록이 수 GB 씩 커지고 resume 이 느려지던 문제 수정
- Claude Desktop 세션이 `~/.claude.json` 의 로그인 계정을 덮어써, 같은 기기의 터미널·VS Code 세션이 다른 계정·조직으로 바뀔 수 있던 문제 수정
- 로그인 갱신 중 다른 프로그램이 Claude Code 를 실행했다가 첫 답변 직후 멈추면 로그아웃되던 문제 수정
- 다른 세션이 로그인을 갱신한 뒤 claude.ai 에서 동기화된 스킬이 "Unknown skill" 로 실패하던 문제, 두 계정·조직으로 로그인한 컴퓨터에서 동기화 플러그인이 사라지던 문제 수정
- claude.ai 에서 커넥터에 다시 로그인했는데도 새 세션에서 인증 필요로 표시되던 문제 수정
- Console 키나 `ant auth login` 프로필도 저장된 상태에서 만료된 claude.ai 로그인이 "This session belongs to another account" 로 표시되던 문제 수정
- 종료된 구독이 "Your organization has disabled Claude subscription access" 로, 또는 `/model` 에서 원시 "OAuth authentication is currently not allowed" 오류로 보고되던 문제 수정
- 일부 구독 로그인이 "Claude API" 로 표시되던 문제, 본인의 지출 한도·사용 크레딧 설정을 조직 탓으로 돌리던 메시지 수정
- Claude apps gateway 세션이 게이트웨이가 제공하는 최신 Opus·Sonnet 대신 Opus 4.7·Sonnet 4.6 을 기본으로 쓰던 문제 수정
- `ANTHROPIC_BASE_URL` 게이트웨이가 최신 모델을 거부하면 Default·`opus`·`sonnet` 모델이 매 턴 실패하던 문제 수정. 이제 이전 모델로 넘어간다
- 에이전트의 `model: opus`(또는 다른 계열)를 쓸 수 없을 때 Claude API·Bedrock·Vertex·Foundry 에서 `claude --agent` 가 실패하던 문제 수정. 이제 더 오래된 모델로 내려간다
- 호출 입력을 조각이 아닌 한 번에 보내는 게이트웨이 뒤에서 도구 호출이 파라미터 누락으로 실패하던 문제 수정(anthropics/claude-code#117301)
- thinking 을 허용하는 모델에서 끄면 `CLAUDE_CODE_EXTRA_BODY` 가 모든 프롬프트를 실패시키던 문제, `thinking` 을 거부하는 모델에서 WebFetch·prompt 훅이 실패하던 문제 수정(anthropics/claude-code#99832)
- 데스크톱 앱·VS Code·`claude -p`·SDK 에서 백그라운드 서브에이전트가 명령이나 Monitor 종료 뒤 메인 대화 첫 턴이 끝날 때까지 재개되지 않던 문제 수정
- Claude 가 멈춘 서브에이전트가 명령이 거절됐다고 전달받아 이어가기를 거부하던 문제 수정
- Bedrock·Vertex·Foundry 또는 텔레메트리 꺼짐 환경에서 멈춘 서브에이전트가 띄운 프로그램이 살아 있던 문제, 다른 에이전트가 메시지를 보낸 뒤 서브에이전트 결과가 사라지던 문제 수정
- 멈춘 팀원이 대기 중인 도구 호출을 계속 실행하던 문제 수정
- 백그라운드 에이전트 실행 중 Claude 의 질문에 답한 뒤에도 세션이 입력 필요로 표시되던 문제 수정
- 대기 중인 알림 때문에 Stop 을 누른 직후 클라우드 세션이 스스로 턴을 시작하던 문제 수정. 이제 알림은 다음 턴 뒤에 읽는다
- `/remote-control` 대화상자가 열린 동안 Remote Control 메시지에 응답하지 않던 문제, Claude 가 하위 폴더로 이동한 뒤 답변 속 파일 링크가 Remote Control 에서 열리지 않던 문제 수정
- Claude 가 스스로 예약한 깨우기가 아무도 시작하지 않은 `/loop` 로 실행되던 문제 수정
- `/goal` 이 "or stop after 20 turns" 같은 턴 제한을 넘기거나 못 미쳐 멈추던 문제 수정
- Claude 가 계획을 파일에 저장하지 않았을 때 플랜 모드가 빈 계획 승인을 요청하던 문제, 승인 시 승인창에 붙여넣은 그림을 잃던 문제 수정
- "clear context" 로 승인한 계획이 작업 디렉터리·모델·도구·에이전트·스킬 정보 없이 시작하던 문제 수정
- `/goal`, `!` 명령, MCP 프롬프트 뒤 첫 턴이 플랜 모드 지시 없이 시작하던 문제 수정
- classic 렌더러에서 `/compact` 와 자동 압축이 화면의 메시지를 지우던 문제 수정. 이제 스크린 리더 모드를 제외하고 스크롤백에 남는다
- macOS·Linux 전체화면에서 파일 편집 뒤나 스크롤을 벗어났다 돌아온 뒤 스피너와 경과 시간이 멈추던 문제 수정
- 악센트 문자·일본어·중국어·한국어·키릴 문자로 명령·스킬 이름을 입력하면 `/` 메뉴가 닫히던 문제 수정
- tmux 3.7 에서 일부 이모지 뒤 글자가 빠지던 문제, 백그라운드 세션이 작은 변화마다 전체 창을 다시 그리던 문제 수정
- mise 설정 시 `source ~/.zshrc` 나 `source ~/.bashrc` 뒤 알 수 없는 명령 오류가 반복되던 문제 수정
- 폴더 안 파일이 온라인 전용일 때 macOS Grep 이 끝난 검색을 반복하고 가끔 결과를 잃던 문제 수정
- 관리 설정의 `PreToolUse` 훅이 도구에 없는 필드를 담은 `updatedInput` 을 반환하면 내장 도구 호출이 거부되던 문제 수정
- 서버 관리 설정이 캐시되지 않았을 때 VS Code·데스크톱 앱에서 해당 설정으로 켜진 플러그인이 MCP 서버·스킬·에이전트 없이 로드되던 문제 수정
- 캐시된 관리 설정 없이 시작한 세션에서 서버 관리 `autoCompactWindow` 가 무시되던 문제 수정. 실행 중인 세션도 관리 창 변경을 따른다
- `/reload-plugins` 가 시작에 실패한 플러그인 로컬 MCP 서버를 재시작하지 않던 문제, 플러그인 입력 필드에서 마우스 클릭으로 커서가 이동하지 않던 문제 수정(anthropics/claude-code#116701)
- `--settings` 로 샌드박스를 켰을 때 `/sandbox exclude` 가 거부되던 문제(anthropics/claude-code#98592), macOS 샌드박스가 Keychain 을 막으면 `claude doctor` 가 아무것도 출력하지 않던 문제 수정
- 새 메시지가 끊었을 때 Claude 가 메일 발송 같은 커넥터 작업을 반복하던 문제 수정
- `CLAUDE_CODE_DISABLE_AUTO_MEMORY` 나 `--safe-mode` 로 자동 메모리를 끈 채 재개한 대화에서도 Claude 가 메모리를 저장하던 문제 수정
- Opus 5.5 이후 모델에서 위험한 `rm` 이나 반복 차단 뒤 auto mode 확인에 No 라고 답하면 Claude 가 명령이 걸린 이유를 보지 못하던 문제 수정
- 답변 뒤 `content` 가 빈 사용자 메시지가 오면 `claude -p --input-format stream-json` 이 "This model does not support assistant message prefill" 로 실패하던 문제 수정
- 좁은 터미널에서 `claude setup-token` 이 토큰을 줄바꿈해 출력해, 복사한 토큰으로 로그인이 실패하던 문제 수정
- Windows: 백신·백업·동기화 소프트웨어가 기록 파일을 잠깐 잠그면 대화 기록에서 메시지가 사라지던 문제 수정
- Windows: Monitor 나 `npm run` 을 멈춘 뒤에도 `tail`·`grep`·개발 서버 같은 프로그램이 계속 실행되던 문제 수정
- Windows: 작업 디렉터리 아래 폴더를 검색할 때 `src/*.ts` 같은 패턴에서 Glob·Grep 이 아무것도 찾지 못하던 문제 수정
- Windows: 백그라운드 세션을 연 뒤 창 크기를 바꿀 때까지 줄마다 한 칸씩 왼쪽으로 밀리던 문제 수정
- 최신 macOS 에서 터미널에 텍스트를 붙여넣으면 시스템이 세션을 종료할 수 있던 문제의 안정성 개선
- Claude apps gateway 뒤 `/model` 개선: 게이트웨이가 제공하는 Opus·Sonnet·Haiku 버전을 보여 준다
- `/mcp` 개선: 프로젝트 `.mcp.json` 서버 중 승인 대기·거절된 것을 조치 방법과 함께 나열한다
- Bedrock·Vertex·Foundry·게이트웨이의 auto mode 개선: 서브에이전트 행동의 안전 검사가 최근 사용자 메시지를 읽는다
- macOS·Linux 샌드박스의 Node `fetch`·`https` 개선: 허용된 호스트에 닿지 못하면 Claude 에게 `NODE_USE_ENV_PROXY=1` 로 재시도하라고 알리며, 샌드박스 자동 허용이 이를 받아들인다
- Windows: 검색 프로세스 하나를 재사용해 Grep·Glob 속도 개선(Bedrock·Vertex·Foundry 포함). 해제하려면 `PATH` 에 `rg` 를 두고 `USE_BUILTIN_RIPGREP=0` 설정
- Claude apps gateway 기본값 갱신: 이전 Opus·Sonnet 에 머물려면 `ANTHROPIC_DEFAULT_OPUS_MODEL` 이나 `ANTHROPIC_DEFAULT_SONNET_MODEL` 설정
- `claude -p`·VS Code 에서 Opus 5.5·Fable(max 미만 effort)의 `/code-review` 가 놓친 버그를 찾고 사소한 결과를 숨기도록 변경. `--include-nits` 나 `--include-pre-existing` 로 보인다
- auto mode 가 안전 검사에 걸린 재귀 삭제를 ask 규칙이 있어도 차단하도록 변경(차단된 명령을 허용할 수 있는 곳에서). 재시도를 허용하면 규칙의 확인창이 열린다
- Terminal.app·Ghostty·Rex 에서 전체화면 스크롤 가속을 기본 꺼짐으로 변경. 다시 켜려면 `wheelScrollAccelerationEnabled` 를 `true` 로 설정
- Bedrock·Vertex·Foundry 또는 텔레메트리 꺼짐 환경에서 서브에이전트 메시지가 오면 1분 넘은 명령을 백그라운드로 옮기도록 변경(`claude -p`·self-hosted runner 제외)
- 이렇게 옮겨진 명령에 대해 `PostToolUse` 훅이 출력 없는 빈 성공을 받도록 변경. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` 로 피할 수 있으나 모든 백그라운드 작업이 꺼진다
- 사용자 인증서·TLS 설정이 있는 Pro·Max·Ultra 세션 변경: 일부 모델 요청이 `/v1/messages/` 하위 경로를 쓴다. 프록시 규칙은 `/v1/messages` 접두어와 맞아야 한다
- 곧 변경(2027-01-05 이후): 프록시나 사용자 CA 뒤의 모든 유료 구독이 일부 요청을 `/v1/messages/` 하위 경로로 보낸다. 프록시 규칙은 `/v1/messages` 접두어와 맞아야 한다
- Remote Control·VS Code·Claude Desktop 세션에서 MCP 서버 이벤트 구독이 30분 뒤 끝나지 않도록 변경
- `claude remote-control`·`claude ultrareview` 의 폴더 신뢰 질문을 No 에서 시작하는 메뉴로 변경
- `claude plugin list --json` 이 플러그인의 `.mcpb`·`.dxt` 서버에도 다른 플러그인 서버처럼 `${user_config.*}` 자리표시자를 보이도록 변경
- Artifact 도구가 게시하는 페이지·파일 최대 크기를 23 MiB 에서 32 MiB 로 변경
- 서드파티 제공자의 Claude Desktop Claude 탭에서 Sonnet 5.5·Haiku 5.5 자동 압축 창을 500K 로 변경(이전 1M). 관리자가 `autoCompactWindow` 로 바꿀 수 있다
- MCP 서버용 실험적 `CLAUDE_CODE_ENABLE_XAA` 로그인 제거(`claude mcp xaa`, `--xaa`, `oauth.xaa`, `xaaIdp`). 해당 서버는 `/mcp` 의 일반 OAuth 로그인을 쓴다
- Self-hosted runner: 깨진 `managed-mcp.json`, 잘못된 관리 설정, `settings.json` 의 `mcpServers`(여기선 무시됨), 실패하거나 로그인이 필요한 호스트 MCP 서버에 대한 로그 경고 추가
- Self-hosted runner: 로그 문구 변경(호환성 깨짐) — 알림을 갱신해야 한다. `may be severed` 와 `NOT reaching the child` 는 사라졌다. `NOT delivered` 나 `never acked` 가 든 `WARNING` 줄을 찾는다
- Self-hosted runner: 작업공간 신뢰 시 `EnterWorktree` 가 서브모듈이나 세션 시작 때 없던 저장소를 거부하도록 변경(호환성 깨짐). `cd` 를 쓰거나 래퍼에 `--add-dir <path>` 를 추가한다
- [VSCode] 로그인 만료 3일 전부터 재로그인 링크와 함께 경고 추가
- [VSCode] 히브리어·아랍어 같은 방향 표시 문자가 든 텍스트의 제안 편집을 바꾼 뒤 "string not found" 가 나던 문제 수정(2.1.349 회귀)
- [VSCode] 다른 세션에서 다른 모드를 고른 뒤 재로드·재오픈하면 세션이 Manual 모드를 벗어나던 문제 수정
- [VSCode] Search 등에서 열린 제안 편집의 남은 탭에 입력한 코드가 저장 시 사라지던 문제 수정. 이제 그 탭은 읽기 전용이다
- [VSCode] Claude Code 터미널 탭을 누른 뒤 diff 탭을 닫고 Save 를 고르면 제안 편집이 거절되고 직접 고친 내용이 사라지던 문제 수정
- [VSCode] Claude Code 시작 중 창을 재로드하면 일부 프롬프트가 사라지던 문제, "stopped responding" 알림이 보내지 않은 텍스트를 가리던 문제 수정
- [VSCode] 사용량 한도로 멈춘 채팅이 창 재로드 뒤 스스로 턴을 시작하던 문제 수정
- [VSCode] 특정 확장이 설치돼 있으면 채팅이 "toUpperCase is not a function" 으로 시작하지 못하던 문제 수정(anthropics/claude-code#116393)
- [VSCode] 원격 창을 최소화한 뒤 잘못된 "Diffs didn't load" 경고와 도구 호출의 잘못된 플러그인 경고가 뜨던 문제 수정
- [Claude Code on the web] 클라우드 세션에 고른 GitHub 저장소가 GitHub 계정으로 접근·push 하지 못할 수 있으면 경고 추가
- [Claude Code on the web] GitHub 연결 없이는 진행할 수 없던 일부 Team·Enterprise 구성원을 위해 클라우드 세션 설정 GitHub 단계에 "Skip for now" 버튼 추가
- [Claude Code on the web] 유휴 중 멈춘 클라우드 세션에서 메시지 편집·Rewind·사이드 채팅이 자주 실패하던 문제 수정. 이제 대개 세션을 다시 시작한다
- [Claude Code on the web] 첫 clone 이 중단되면 일부 클라우드 세션이 저장소 없이 시작하던 문제 수정. 이제 대개 다시 clone 한다
- [Claude Code on the web] 클라우드 세션 페이지를 새로고침하면 입력을 요청하는 MCP 서버 폼이 사라지거나, 대기 중인 세션을 열면 보이지 않던 문제 수정
- [Claude Code on the web] Claude 가 백그라운드로 시작한 빌드·테스트를 기다리는 동안 사이드바에 일부 클라우드 세션이 유휴로 보이던 문제 수정
- [Claude Code on the web] 조직이 끈 모델을 쓰는 예약 작업 변경: 예를 들어 Sonnet 작업은 Opus 로 바뀌지 않고 대개 허용된 최신 Sonnet 으로 실행된다
- [Claude Tag] Slack 에서 effort 조절 추가: `!effort xhigh` 처럼 `!effort` 와 수준으로 Claude 를 멘션하면 해당 스레드의 작업 강도를 정한다
- [Claude Tag] 접근 번들의 허용 도메인에 경로 패턴 추가: 관리자가 도메인의 일부 경로만 허용할 수 있다
- [Code Review] Claude 가 PR 생성 알림을 받지 못해 일부 새 PR 이 리뷰를 받지 못하던 문제 수정. 직후 라벨·리뷰어 지정·편집으로 리뷰를 시작할 수 있다
