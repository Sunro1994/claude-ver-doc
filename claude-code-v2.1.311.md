# Claude Code v2.1.311

> 배포일: 2026-10-27
> 작성일: 2026-10-27

---

# 요약본

## 신기능 (5건)
- **`self-hosted-runner` 유휴 세션 유지 옵션** — `--hold-idle-file`, `--max-hold-min` 옵션을 추가했다. 호스트가 "세션이 남긴 프로세스가 아직 돌고 있다"고 알리면 그동안 유휴 세션을 붙잡아 둔다.
- **Explanatory 출력 스타일 팁** — Claude에게 설명을 요청하면 Explanatory 출력 스타일을 안내하는 팁을 보여준다.
- **[VSCode] 코드 블록 문법 색상** — 답변 안의 코드 블록에 문법 색상을 입힌다. 라이트, 다크, 고대비 다크 테마를 지원한다.
- **[VSCode] UserPromptSubmit hook 진행 표시** — 느린 `UserPromptSubmit` hook이 도는 동안 "Running UserPromptSubmit hooks" 스피너를 띄우고 스크린 리더로 알린다.
- **[Claude Tag] Skills 분석 화면** — Slack 채널에서 붙여 둔 스킬마다 실행 빈도와 미사용 여부를 보여준다. 관리자 설정에 Usage 링크가 생겼다.

## 개선/수정 (20건)
- **CLAUDE.md 긴 목록 항목 프리즈 수정** — CLAUDE.md에 아주 긴 목록 항목이 있으면 시작할 때와 파일을 읽거나 편집한 뒤 오래 멈추던 문제를 고쳤다.
- **표준 컨텍스트 200K 초과 중단 수정** — 1M 크레딧 오류로 멈추지 않는다. 대화를 압축(compaction)한 뒤 이어서 진행한다.
- **압축 후 MEMORY.md·CLAUDE.md 최신 반영** — 세션 중에 편집한 내용이 자동 압축 뒤에도 최신 상태로 보인다.
- **`SubagentStop` hook 중복 실행 수정** — 서브에이전트마다 1분에 두 번꼴로 돌던 것을 고쳐, 끝날 때 한 번만 실행한다.
- **서브에이전트 MCP 도구 사용 수정** — 서브에이전트가 시작된 뒤에 연결이 끝난 MCP 서버의 도구도 쓸 수 있다.
- **서브에이전트 worktree 조기 삭제 수정** — 서브에이전트가 띄운 백그라운드 서브에이전트가 아직 일하는 동안에는 격리 worktree를 지우지 않는다.
- **Write/Edit 대량 변경 지연 수정** — 수천 줄을 바꿀 때 최대 5초 멈추고 "0줄 변경"으로 보고하던 문제를 고쳤다.
- **인터럽트 지연 수정** — MCP 리소스 읽기나 스킬 다운로드를 기다리는 중에도 중단이 바로 먹힌다.
- **`claude -p`/SDK 트랜스크립트 순서 수정** — 메시지가 뒤섞여 저장되거나 되돌린 메시지가 남던 문제를 고쳤다.
- **`/code-review` 재실행 방지** — 클라우드·백그라운드 세션이 재시작될 때 이미 끝난 서브에이전트 스킬이 다시 돌지 않는다.
- **재시도 금지 요청 존중** — API가 재시도하지 말라고 표시한 요청은 다시 보내지 않는다. 턴이 몇 분씩 붙잡히던 문제가 사라졌다.
- **셸 명령 타임아웃 결과 개선** — 그때까지의 출력을 보여주고, 명령이 백그라운드에서 계속 돈다고 알린다.
- **압축 요약 재요청** — 모델 답에 요약이 없으면 대화를 교체하기 전에 대체로 한 번 더 요약을 요청한다.
- **시작 속도 개선** — Pro/Max는 마지막 확인 후 1시간 안의 실행에서 네트워크 요청 두 개를 건너뛴다. `claude --model opus`처럼 옵션만 준 실행도 빨라졌다.
- **`ultrathink` 동작 변경** — 대화형 터미널에서 Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.1은 그 턴을 xhigh 노력 수준(effort)으로 돌린다. 작업 도중 입력하면 그 턴의 남은 부분 수준을 올린다.
- **`[1m]` 접미사 정리** — 효과가 없는 모델에서는 모델 이름과 ID에서 `[1m]` 접미사와 라벨을 뗀다. 접미사를 입력해도 계속 받아들인다.
- **`/code-review` effort 표기 규칙** — 노력 수준을 맨 앞에 쓰고, `max`는 요청받았을 때만 쓴다.
- **`DISABLE_COMPACT` 단방향화** — 설정 파일과 mod의 `$.env.set`에서는 압축을 끄기만 할 수 있고 다시 켤 수는 없다.
- **Bedrock/Vertex/Foundry 모델 카탈로그** — 서명된 원격 파일에서 모델 설정을 읽는다. `CLAUDE_CODE_MODEL_CATALOG=off`로 끈다.
- **[VSCode] 커스텀 스킬에 열린 파일 포함** — 패널에서 보낸 커스텀 스킬과 슬래시 명령에도 열린 파일과 선택한 줄이 함께 간다.

## 이번 버전의 핵심 키워드
**"긴 세션과 서브에이전트를 덜 끊기게"** — 압축, 서브에이전트, hook, 재시도 쪽 결함을 대거 고쳐 오래 도는 작업이 멈추거나 꼬이는 일을 줄인 안정화 릴리스다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서대로 한 줄도 빠짐없이 번역한 문서다.

- `self-hosted-runner`에 `--hold-idle-file`, `--max-hold-min`을 추가했다. 세션이 남겨 둔 프로세스가 아직 돈다고 호스트가 알리는 동안 유휴 세션을 유지한다.
- Explanatory 출력 스타일 팁을 추가했다. Claude에게 설명을 요청하면 보여준다.
- CLAUDE.md 파일에 아주 긴 목록 항목이 있으면 시작할 때와 파일을 읽거나 편집한 뒤 오래 멈추던 문제를 고쳤다.
- MCP 서버가 리소스 읽기에 답하지 않았거나 스킬이 아직 다운로드 중일 때, Claude 중단이 타임아웃까지 먹히지 않던 문제를 고쳤다.
- 표준 컨텍스트 세션에서 요청이 200K 토큰을 넘으면 "Usage credits required for 1M context"로 멈추던 문제를 고쳤다. 이제 Claude Code가 대화를 압축하고 이어서 진행한다.
- 파일의 수천 줄을 바꿀 때 Write와 Edit이 실행 후 최대 5초 멈추고 0줄 변경으로 보고하던 문제를 고쳤다.
- 서브에이전트가 시작된 뒤에 연결이 끝난 서버의 MCP 도구를 서브에이전트가 쓰지 못하던 문제를 고쳤다.
- 세션 초반에 MEMORY.md와 CLAUDE.md를 편집했을 때, 자동 압축 직후 Claude가 옛 내용을 보던 문제를 고쳤다.
- `claude -p`와 SDK 세션이 트랜스크립트 메시지를 순서가 어긋나게 저장하거나 되돌린 메시지를 남기던 문제를 고쳤다.
- `SubagentStop` hook이 실행 중인 서브에이전트마다 끝날 때 한 번이 아니라 1분에 약 두 번씩 돌던 문제를 고쳤다.
- @ 파일 선택기가 git이 무시하는 파일을 다시 포함시키는 `.ignore`/`.rgignore` 부정 규칙을 무시하던 문제를 고쳤다.
- 서브에이전트가 띄운 백그라운드 서브에이전트가 아직 일하는 중인데 그 격리 worktree가 지워지던 문제를 고쳤다.
- auto 모드에서 자기 셸을 기다리는 백그라운드 에이전트가 깨어날 때마다 새 메인 대화 턴을 시작하던 문제를 고쳤다.
- 작업 디렉터리가 호출 사이에 항상 유지된다고 적혀 있던 Bash 도구 설명을 고쳤다.
- 환경 블록이 명령이 실제로 돌지 않는 셸을 적던 문제를 고쳤다. 예를 들어 Bash 도구는 zsh를 쓰는데 fish라고 적던 경우다.
- 저장소 루트 아래에서 실행했을 때 `claude mcp add`, `claude mcp remove`, `/mcp`가 local-scope 서버를 담은 `~/.claude.json`의 프로젝트 항목 대신 현재 폴더 이름을 대던 문제를 고쳤다.
- `claude mcp list`와 `claude mcp get`이 연결 실패 줄에 오류 코드를 두 번 보여주던 문제를 고쳤다(예: `ENOENT: ENOENT: …`).
- 네트워크 프록시가 시작 요청을 막으면 Remote Control 세션이 약 2분간 "Connecting"에 머물던 문제를 고쳤다.
- Claude가 클라우드 세션이나 Remote Control 세션으로 보낸 메시지가 Claude 모바일 앱에서 사용자 본인의 메시지로 보이던 문제를 고쳤다.
- Remote Control이나 클라우드 세션으로 보낸 메시지의 첨부 파일이 디스크가 가득 차 저장되지 않았을 때, 또는 첨부 파일 20개를 넘는 것이 빠졌을 때 Claude가 원인을 듣지 못하던 문제를 고쳤다.
- Cowork 클라우드 세션에서 WebFetch와 WebSearch가 멈춘 응답에 걸려 있던 문제를 고쳤다. 끝나지 않은 요청은 이제 300초 뒤 실패한다.
- 붙어 있거나 고정되어 있거나 예약 작업·깨우기가 설정된 백그라운드 세션이 턴 사이에 죽었을 때 재시작되지 않던 문제를 고쳤다.
- "background service did not respond" 오류가 비활성화된 `claude daemon restart`를 권하던 문제를 고쳤다. 이제 `claude daemon stop --any`를 권하고, 그러면 백그라운드 세션이 끝난다고 알린다.
- `claude respawn <id>`가 그 id에 맞는 백그라운드 세션이 없다고 알리기 전에 백그라운드 서비스부터 띄우던 문제를 고쳤다.
- plan 모드에서 plan 모델이 세션 모델과 다를 때 `/effort`가 prompt cache miss를 경고하지 않던 문제를 고쳤다.
- `/ide`가 VS Code 확장 설치가 끝나기 전이나 실패했을 때도 설치됐다고 말하던 문제를 고쳤다.
- 한 줄이 터미널보다 넓을 때 Write 도구의 파일 미리보기가 행을 건너뛰고 숨긴 줄 수를 잘못 세던 문제를 고쳤다.
- 에이전트 채팅 탭에서 ↑가 아직 전달 대기 중인 메시지를 불러와, 다시 보내면 두 번 보내지던 문제를 고쳤다.
- 플러그인이나 설정이 `agent`를 지정하면 Cowork 클라우드 세션이 재시작 후 커넥터와 도구 대부분을 잃던 문제를 고쳤다. 이제 Cowork 클라우드 세션은 그 설정을 무시한다.
- agent teams 세션을 `--resume`, `--continue`, `/resume`, `--session-id`로 다시 열면 작업 목록이 비어 보이던 문제를 고쳤다. `/clear`나 크래시 뒤도 포함한다. `/branch`가 원래 세션의 목록에 쓰던 문제도 고쳤다.
- `! open /tmp/shot.png`나 `/review look at /tmp/shot.png`처럼 이미지 파일을 언급한 텍스트를 붙여넣으면 이미지가 첨부되고 프롬프트에서 경로가 빠지던 문제를 고쳤다.
- 프롬프트에 텍스트가 있으면 1/2/0과 Esc 키가 카드 대신 프롬프트에 작동하는데도 피드백 초안 카드가 그 단축키를 보여주던 문제를 고쳤다.
- `"\"`나 `(\)`처럼 따옴표나 괄호 안의 백슬래시 하나가 Claude 응답에서 사라지던 문제를 고쳤다.
- `DISABLE_COMPACT`가 설정되어 있어도 에이전트 팀원이 기록을 압축하던 문제를 고쳤다.
- `DISABLE_COMPACT`가 설정되어 있어도 rewind 메뉴가 "Summarize from here"와 "Summarize up to here"를 제시하던 문제를 고쳤다.
- 클라우드나 백그라운드 세션이 재시작될 때 이미 끝난 `/code-review` 등 서브에이전트에서 도는 스킬이 한 번 더 돌던 문제를 고쳤다.
- Google Vertex AI, Microsoft Foundry, Claude Platform on AWS는 endpoint가 thinking 진행 신호를 보내는데도, 긴 숨김 thinking이 유휴로 판단되어 잘리던 문제를 고쳤다.
- `/ide`가 아무것도 설치하지 않았는데 JetBrains 플러그인을 설치했다고 말하던 문제를 고쳤다.
- Claude Pro와 Max 구독자가 구독을 쓸 수 없을 때 관리자에게 문의하라는 안내를 받던 문제를 고쳤다. 이제 결제 설정을 안내한다.
- 넓은 전체화면 터미널에서 보여줄 내용이 없는데도 편집 뒤 diff 창이 저절로 열리던 문제를 고쳤다.
- 로그인 없이 작동하는 원격 서버인데 "Clear authentication" 뒤 `/mcp`가 실패로 표시하던 문제를 고쳤다.
- Claude Code가 자격 증명을 보내지 않는 원격 서버를 `/mcp`가 "authenticated"로 표시하던 문제를 고쳤다.
- 맨 위에 빈 `.mcp.json`이 있으면 플러그인 여러 개가 든 `--plugin-dir` 폴더가 하나의 플러그인으로 로드되던 문제를 고쳤다.
- `/usage`의 "What's contributing to your limits usage?"에 큰 prompt cache miss가 나오지 않던 문제를 고쳤다.
- 링크를 지원하는 터미널에서 백그라운드 세션을 열어도 status line 링크가 일반 텍스트로 남던 문제를 고쳤다.
- 이후 메시지가 대화에서 지워지는 경우에도 /rewind 확인 창이 대화가 "will be forked"라고 말하던 문제를 고쳤다.
- 코드 복원이 수동 편집과 Bash 편집에는 절대 영향을 주지 않는다고 잘못 말하던 /rewind 경고를 고쳤다.
- 스크린 리더 모드에서 Escape로 닫은 피드백을 plan 승인이 보내던 문제를 고쳤다.
- API가 재시도 금지로 표시한 요청을 Claude Code가 재시도하던 문제를 고쳤다. 이 때문에 턴이 몇 분씩 붙잡히거나, 무인 재시도 모드(`CLAUDE_CODE_RETRY_WATCHDOG`)에서는 끝없이 붙잡힐 수 있었다.
- Linux: `--plugin-dir` 폴더가 추가 디렉터리이기도 하고 `permissions.blockReadsOutsideWorkingDirectories`가 켜져 있으면 sandbox Bash 명령이 `bwrap: Can't create file`로 실패하던 문제를 고쳤다.
- Self-hosted runner: rate limit(HTTP 429 또는 75로 끝나는 git wrapper)이 추가된 읽기 전용 저장소를 막으면 세션이 시작되지 않던 문제를 고쳤다. 이제 그 저장소 없이 시작한다.
- Pro와 Max 계정은 마지막 확인 후 1시간 안의 실행에서 네트워크 요청 두 개를 건너뛰어 시작 시간을 줄였다.
- `/teleport`와 `claude --teleport`가 압축된 클라우드 세션을 마지막 압축 지점부터 불러올 때 경고하도록 했다. 요약된 메시지는 로컬 사본에 없기 때문이다.
- 백그라운드 세션 프로세스가 끝났을 때의 메시지를 개선했다. 오지 않을 재시작을 약속하지 않고, 세션을 다시 여는 방법을 알려준다.
- 뷰가 여러 개인 artifact를 개선했다. Claude가 링크의 `#name`으로 뷰를 구분하고, 뷰를 바꿔도 주소창이 그대로라고 말하지 않는다.
- 타임아웃에 걸린 셸 명령을 개선했다. 결과에 그때까지의 출력을 보여주고 명령이 백그라운드에서 계속 돈다고 알린다.
- 압축을 개선했다. 모델 답에 요약이 없으면 대화를 교체하기 전에 대체로 한 번 더 요약을 요청한다.
- Artifact 도구가 page와 document 중 고르는 기준을 개선했다. 설명용, 시각적, 인터랙티브 작업은 artifact page로 만든다. document는 사람이 계속 편집하거나 돌려보는 글에 쓴다.
- `claude --model opus`처럼 옵션과 그 값만 인자로 준 실행의 시작 시간을 줄였다.
- "Connection dropped" API 오류를 개선했다. 먼저 볼 곳을 알려준다. 사용 중인 프록시나 게이트웨이, 없으면 VPN이나 방화벽 순이다. Anthropic API에만 적용하고 Bedrock, Vertex, Foundry는 그대로다.
- 스크린 리더 모드를 개선했다. /permissions에서 규칙을 지우면 바로 "Deleted allow rule …"이라고 읽어준다.
- 붙여넣은 로그인 코드가 거부될 때의 메시지를 개선했다. 코드가 만료됐거나 이미 쓰였을 수 있으니 다시 로그인하라고 알려준다.
- Slack 커넥터 전송을 개선했다. 사용자가 지정하지 않은 채널에 메시지를 보내기 전에 채널 주제에서 게시 규칙을 확인한다.
- 스크린 리더 모드를 개선했다. Claude의 질문을 화살표나 기호 없이 "Questions: Color (answered), Pages" 형식으로 나열한다.
- 대화형 터미널의 `ultrathink`를 바꿨다. Anthropic API로 쓰는 Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.1에서 그 턴을 xhigh 노력 수준으로 돌린다. Claude가 작업하는 도중 입력하면 그 턴의 남은 부분 수준을 올린다.
- `ultrathink` 무지개 표시를 바꿨다. 키워드가 실제로 노력 수준을 올릴 수 있는 곳에만 나오고, 따옴표 안이나 파일 경로 안의 단어에는 나오지 않는다.
- 에이전트 뷰의 Ctrl+D를 프롬프트와 같게 바꿨다. 입력이 비어 있을 때 두 번 누르면 종료한다.
- `--output-format json`과 `stream-json` 출력이 문자열 안의 DEL, C1 제어 문자, Unicode 서식 문자를 `\uXXXX` 이스케이프로 쓰도록 바꿨다. 파싱한 값은 같다.
- 접미사가 효과 없는 모델에서는 모델 이름과 ID에서 `[1m]` 접미사와 라벨을 떼도록 바꿨다. 접미사는 계속 받아들인다.
- 설정 파일의 권한 규칙에 대한 시작 경고를 규칙이 바뀔 때까지 사용자당 한 번만 보여주도록 바꿨다.
- `/code-review`가 Claude에게 노력 수준을 맨 앞에 쓰고 요청받았을 때만 max를 쓰라고 안내하도록 바꿨다.
- 설정 파일과 mod의 `$.env.set`에 있는 `DISABLE_COMPACT`는 압축을 끄기만 할 수 있고 다시 켤 수는 없도록 바꿨다.
- Bedrock, Mantle, Vertex, Foundry에서 Claude Code가 downloads.claude.ai의 서명된 파일에서 모델 설정을 읽도록 바꿨다. 끄려면 CLAUDE_CODE_MODEL_CATALOG=off를 설정한다.
- feature flag 가져오기를 끈 채 `CLAUDE_CODE_SYNC_SKILLS`를 설정한 세션은 같은 컴퓨터의 다른 세션이 가져온 10분 이내의 claude.ai 스킬 목록을 다시 쓰도록 바꿨다.
- 전체화면 목록의 스크롤바 화살표와 막대 클릭은 마우스 버튼을 뗄 때 작동하도록 바꿨다. 떼기 전에 스크롤바 밖으로 옮기면 클릭이 취소된다.
- `claude purge`가 이 컴퓨터의 데이터만 지우고 Anthropic이 저장한 것은 지우지 않는다고 알리도록 바꿨다.
- [VSCode] Claude 답변의 코드 블록에 문법 색상을 추가했다. 라이트, 다크, 고대비 다크 테마를 지원한다.
- [VSCode] 느린 UserPromptSubmit hook에 "Running UserPromptSubmit hooks" 스피너 상태와 스크린 리더 안내를 추가했다.
- [VSCode] VS Code나 JetBrains 패널에서 보낸 커스텀 스킬과 커스텀 슬래시 명령에 일반 메시지와 달리 열린 파일이나 선택한 줄이 빠지던 문제를 고쳤다(anthropics/claude-code#102799).
- [VSCode] macOS와 Linux에서 PATH를 읽으려고 로그인 셸이 시작 파일을 실행하는 동안 확장 호스트가 멈추던 문제를 고쳤다.
- [VSCode] 도구 결과의 이미지를 클릭하거나 미리보기를 닫으면 결과 텍스트도 편집기 탭에 열리던 문제를 고쳤다.
- [VSCode] Send 버튼으로 메시지를 보낸 뒤에도 음성 받아쓰기가 계속 녹음되던 문제를 고쳤다. Enter를 눌렀을 때처럼 이제 보내기 전에 받아쓰기를 멈춘다.
- [VSCode] VS Code 텔레메트리 설정이 꺼져 있으면 확장이 `DISABLE_TELEMETRY`를 설정한 채 Claude Code 세션을 시작하도록 바꿨다. 사용 지표나 오류 보고를 보내지 않고 feature flag도 가져오지 않는다.
- [VSCode] 세션 목록 사이드바가 Web 세션을 시작할 때가 아니라 Web 탭을 처음 열 때 불러오도록 바꿨다.
- [Cloud sessions] 소유자가 조직을 떠났다가 다시 들어오면 Anthropic 호스팅 환경의 routine이 잠긴 채 남던 문제를 고쳤다. 이제 소유자가 다시 켤 수 있다.
- [Cloud sessions] 편집 대화 상자가 이미 닫힌 상태에서 routine API 토큰 삭제나 재발급이 실패하면 아무것도 표시하지 않던 문제를 고쳤다. 이제 오류 토스트를 띄운다.
- [Cloud sessions] 관리자 대화 상자를 포함한 클라우드 환경 대화 상자가 중복 이름을 받던 문제를 고쳤다. 이제 목록에 있는 다른 환경이 이미 쓰는 이름을 거부한다.
- [Claude Tag] Claude Tag 분석에 Skills 화면을 추가했다. Slack 채널에서 Claude가 붙여 둔 스킬을 얼마나 자주 실행하는지, 무엇을 안 쓰는지 보여준다. 관리자 설정에 Usage 링크가 있다.
- [Claude Tag] 새 세션에서 도는 Claude Tag routine을 개선했다. 보고할 게 없는 실행은 채널에 의미 없는 메시지를 올리지 않고 끝낼 수 있다.
- [Claude Tag] 본인 Slack 계정으로 볼 수 있는 비공개 Slack 채널은 Claude Tag 관리자 설정에서 # 대신 자물쇠로 표시하도록 바꿨다.
- [Code Review] Code Review check run을 개선했다. 자동 재시도에서도 모델이 변경을 분석하지 못하면 더 이상 자동 리뷰가 시작되지 않는다고 알린다.
- [Code Review] Code Review 신뢰성을 개선했다. 일시적인 서버 오류로 세션이 시작되지 않은 리뷰는 한 번 자동으로 재시도하고, check run에 그 사실을 적는다.
