# Claude Code v2.1.348

> 배포일: 2026-12-16
> 작성일: 2026-12-16

---

# 요약본

## 신기능 (10건)
- **`UserPromptSubmit` 훅 입력에 `attachments` 추가** — 프롬프트와 함께 보낸 이미지·문서가 훅 입력에 들어간다. 이미지마다 파일 경로가 붙는다.
- **전체 화면 모드 텍스트 선택·링크 열기 키** — 빈 프롬프트에서 `Shift+Left` 를 누르면 커서가 나타나 텍스트를 고를 수 있다. `Ctrl+]` 는 커서 아래 링크를 연다.
- **`CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP` 환경변수** — 이 값을 켜면 `claude -p` 가 손상된 `~/.claude.json` 을 만나도 종료하지 않는다. 가장 최근의 정상 백업으로 복구한다.
- **관리형 훅 실패 경고** — 관리형 훅이 실행되지 않았거나, 시간 초과됐거나, 잘못된 JSON을 반환했는데도 `claude -p` 가 계속 진행하면 stderr에 경고를 띄운다. Windows에서는 터미널 텍스트 출력일 때만 띄운다.
- **스크린 리더 모드 권한 프롬프트 메모 필드** — 옵션을 고르고 Tab을 누르면 메모를 적을 수 있다.
- **Windows 홈 폴더 `rm` 차단** — Git Bash 명령에 직접 입력한 홈 폴더 `rm` 을 거부한다. 스크립트, `bash -c`, PowerShell 안의 명령은 거르지 않는다.
- **Self-hosted runner 오케스트레이터 지표** — `spawn-runner` 훅 슬롯이 모두 사용 중인 시점과, Anthropic에 보고하지 못한 실패를 보여 준다.
- **[VSCode] Review Session Changes 확장** — auto 모드나 bypass permissions 모드에서 Claude가 Bash로 바꾼 파일도 목록에 나온다. Git 저장소에서만 동작한다.
- **[웹] Copy conversation 버튼** — 일부 클라우드·Remote Control 세션에 추가됐다. 긴 대화를 복사할 때 메시지가 빠지는 경우에 나타난다.
- **[웹] 일부 클라우드 세션에 `/memory` 추가** — 세션이 불러온 `CLAUDE.md` 파일을 보여 준다.

## 개선/수정 (22건)
- **2.1.347 회귀 일괄 수정** — 아래 문제를 고쳤다.
  - 짧은 네트워크 끊김 뒤 HTTP MCP 서버의 도구가 사라지던 문제.
  - 새 beta 헤더를 거부하는 게이트웨이에서 모든 메시지가 403으로 실패하던 문제.
  - 게이트웨이가 400·422를 반환하면 auto 모드가 메시지를 최대 13번 다시 보내던 문제.
  - 비 Claude 모델로 resume한 세션이 메시지마다 400을 받던 문제.
  - Remote Control에서 백그라운드 세션을 지울 때 로그아웃되던 문제.
- **auto 모드 오차단 수정** — 방금 승인한 계획의 단계를 막던 문제, 훅에 이름이 나온다는 이유만으로 `package.json` 첫 편집을 거부하던 문제(2.1.346 회귀), 아무것도 지우지 않는 Bash 명령을 위험한 삭제로 판정하던 문제를 고쳤다.
- **백그라운드 작업 제어 수정** — 사용자가 멈춘 명령·에이전트·모니터·MCP 호출이 앱을 재시작하거나 세션을 다시 열면 되살아나던 문제를 고쳤다. 백그라운드 서브에이전트 완료를 기다리라는 지시에 무한 대기하던 문제, 사용량 한도 메시지가 반복되던 문제, 느린 commit·push가 백그라운드로 넘어가 실패한 commit hook이 다음 편집을 지우던 문제도 고쳤다.
- **되감기·백업 정합성 수정** — compaction 직후 resume한 세션이 이전 파일 백업을 덮어써 되감기가 엉뚱한 내용을 복원하던 문제를 고쳤다. 클라우드·`claude remote-control` 세션에서 되감기가 풀리거나, 서버에 저장되지 않았는데 완료로 표시되던 문제도 고쳤다.
- **auto memory 변경** — 2.1.341~2.1.346에서 시작한 대화에서 기억하라고 한 비밀번호·코드를 Claude가 지우던 문제를 고쳤다. 앞으로 `MEMORY.md` 는 반드시 따라야 할 지시로 취급되지 않는다. 엄격한 규칙은 `CLAUDE.md` 에 둔다.
- **프롬프트 입력 수정** — undo(`Ctrl+_`) 동작, `↑` 를 누른 뒤 작성 중인 프롬프트가 사라지던 문제, 저장해 둔 `!`·`/` 명령이 저절로 실행되던 문제(이제 `Ctrl+S` 를 기다린다), 붙여 넣은 이미지 뒤에 공백이 끼던 문제, `/compact` 중에 입력한 메시지가 따로따로 전송되던 문제를 고쳤다.
- **플러그인 수정·개선** — marketplace 업데이트가 사용자의 미푸시 변경을 지우지 않고 `~/.claude/plugins/.trash` 로 옮긴다. npm 설치에 실패한 업데이트로 교체되던 문제, macOS keychain 환경의 private `git-subdir` 설치 실패, 리로드가 3초를 넘으면 사용자 정의 에이전트·명령이 사라지던 문제를 고쳤다. 플러그인 스킬이 많은 세션의 시작 속도도 빨라졌다.
- **GitHub CLI 로그아웃 수정** — 토큰 갱신 중인 `gh`(2.103+) 호출을 멈춰 사용자가 로그아웃되던 문제를 고쳤다. Linux에서 `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB` 를 쓰면 `gh` 를 2.104+로 올려야 한다.
- **셸·프로세스 수정** — `.bash_profile` 같은 셸 시작 파일이 디렉터리를 바꿔 명령이 엉뚱한 폴더에서 돌던 문제를 고쳤다. 같은 PID를 받은 무관한 프로세스가 종료되던 문제, sandbox 실행 뒤 심볼릭 링크로 된 `.git/hooks` 가 삭제되던 문제(이제 이름을 바꾸고 알린다), Linux에서 `pkill -f` 가 자신을 실행한 명령까지 끝내던 문제도 고쳤다.
- **MCP·커넥터 수정** — 설정 메시지가 거부되면 도구가 비던 문제, 로그인하지 않은 플러그인 MCP 서버가 claude.ai 커넥터를 가리던 문제, MCP 폼이 취소되거나 계속 열려 있던 문제, 폼이 열려 있으면 HTTP 도구 호출이 60초 만에 시간 초과되던 문제를 고쳤다.
- **클라우드 공급자·관측 수정** — Microsoft Foundry에서 날짜가 붙은 모델 ID가 실패하던 문제를 고쳤다. Amazon Bedrock에서는 `anthropic-user-profile-id` 를 요청 본문에 넣는다. IP 주소로 지정한 collector에 TLS gRPC로 OpenTelemetry를 내보내지 못하던 문제, `CLAUDE_CODE_MAX_TOOL_USE_CONCURRENCY` 가 동시 실행 수를 제한하지 않던 문제도 고쳤다.
- **접근성 개선** — 스크린 리더 모드에서 링크 주소 표시, `/tasks` 타이머의 매초 다시 그리기, 메뉴 입력란 단어 삭제를 고쳤다. 화면 돋보기가 선택 행을 따라가도록 했다. 회색 글씨와 라이트 테마 색 글씨의 대비를 높였다.
- **`/code-review` 동작 변경** — Opus 5.5와 Fable에서 max 미만 effort일 때 놓친 버그를 찾는 데 집중하고 사소한 지적은 숨긴다. `--include-nits` 나 `--include-pre-existing` 을 주면 표시한다. 클라우드 세션에서 `/code-review <number>` 가 해당 PR 대신 현재 브랜치를 검토하던 문제도 고쳤다.
- **권한 허용 개선** — auto 모드가 막은 명령 중 파이프나 `&&` 가 든 명령도 세션 단위로 허용할 수 있다. `claude -p` 와 `dontAsk` 모드에서 권한 규칙이 `xargs` 를 통한 실행만 허용하지 않으면, 포기하지 않고 프로그램을 직접 실행한다.
- **`claude -p` 실행 정책 변경** — Claude 플랜 대화가 Console API key로 이어지려 하면 멈춘다. `--fork-session` 이나 `--allow-account-switch` 로 계속할 수 있다. 파이프 인자를 쓰는 스킬의 `!` 셸 줄은 직접 실행하지 않고 Claude에게 넘긴다.
- **OpenTelemetry 데이터 변경** — 로그인 상태에서 비용·토큰·API 요청 데이터에 서드파티 플러그인과 스킬 이름을 넣는다. 빼려면 `OTEL_LOG_TOOL_DETAILS=0` 을 설정한다.
- **컨테이너 로그아웃 범위 변경** — `.credentials.json` 을 마운트한 컨테이너에서 로그아웃하면 호스트도 함께 로그아웃되고 저장된 플러그인 시크릿이 지워진다.
- **Artifact 업로드 한도 상향** — 23 MiB까지 올릴 수 있다. 이전 한도는 페이지·텍스트 16 MiB, 그 밖의 파일 15 MiB였다.
- **Self-hosted runner breaking change** — `--nested-model-access` 가 2.1.346 동작으로 돌아갔다. workspace trust 없이 하는 git 읽기는 필터 대부분을 건너뛰고, 심볼릭 링크로 된 `.git/index` 에서 실패한다. git wrapper에 `--exec-path`·`rev-parse`·`config` 허용을 요구한다. 다운로드 실패 잔해와 `git fetch` 2분 끊김도 고쳤다.
- **[VSCode] 수정·디자인 변경** — 권한 프롬프트가 실수로 응답되던 문제, Python 환경 무시, 편집·미전송 프롬프트 유실을 고쳤다. 새 디자인에서 사용자 메시지는 오른쪽 말풍선으로 나오고, 첨부 맥락은 그 안의 칩으로 나온다.
- **Windows 개선** — Claude가 셸 명령을 돌리는 동안 대용량 파일 저장·이동이 실패하던 문제를 대부분 고쳤다. 시작에 10초 넘게 걸리는 Git Bash 환경에서 명령 속도를 높였다. 대신 암호가 걸린 키로 `ssh` 를 쓰려면 SSH agent가 필요하다.
- **Remote Control·웹 세션 개선** — 브랜치가 base보다 얼마나 뒤처졌는지, PR에 받을 새 커밋이 있는지 보여 준다. self-hosted 관리 화면에 "Runner not responding" 상태와 대기 세션 안내가 추가됐다.

## 이번 버전의 핵심 키워드
**"2.1.347 회귀 정리와 auto 모드·백그라운드 제어 신뢰성 회복"** — 게이트웨이·MCP 회귀를 걷어 내고, 멈춘 작업·되감기·메모리가 사용자 의도대로 동작하도록 바로잡은 안정화 릴리스다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- `UserPromptSubmit` 훅 입력에 `attachments` 추가: 프롬프트와 함께 보낸 이미지·문서가 들어가며, 이미지마다 파일 경로가 붙는다
- 전체 화면 모드에서 텍스트 선택과 링크 열기 키 추가: 빈 프롬프트에서 `Shift+Left` 를 누르면 선택용 커서가 나타나고, `Ctrl+]` 는 커서 아래 링크를 연다
- `CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP` 추가: 설정하면 `claude -p` 가 손상된 `~/.claude.json` 을 만나도 종료하지 않고 가장 최근의 정상 백업으로 복구한다
- 관리형 훅이 실행되지 못했거나, 시간 초과됐거나, 잘못된 JSON을 반환했는데도 `claude -p` 가 계속 진행하면 stderr에 경고를 띄우도록 추가 (Windows에서는 터미널 텍스트 출력일 때만)
- 스크린 리더 모드의 권한 프롬프트에 메모 필드 추가. 옵션을 고른 뒤 Tab을 누른다
- Windows: Git Bash 명령에 직접 입력한 홈 폴더 `rm` 을 거부하는 검사 추가. 스크립트, `bash -c`, PowerShell 안의 명령은 해당하지 않는다
- 짧은 네트워크 끊김 뒤 일부 HTTP MCP 서버가 도구를 잃던 문제 수정 (2.1.347 회귀)
- 새 beta 헤더를 거부하고 그 이름을 담아 403을 반환하는 게이트웨이·클라우드 프록시 뒤의 최신 모델에서 모든 메시지가 실패하던 문제 수정 (2.1.347 회귀)
- 앱을 재시작하거나 세션을 다시 열면, 사용자가 멈춘 백그라운드 명령·에이전트·모니터·MCP 호출을 Claude가 다시 시작하던 문제 수정
- 한도에 도달한 상태에서 백그라운드 명령, 예약 작업, 팀원, 기타 알림이 Claude를 깨울 때마다 사용량 한도 메시지가 반복되던 문제 수정
- `/compact` 나 `!` 명령 실행 중에 입력한 메시지가 메시지 하나당 별도 턴으로 전송되던 문제 수정
- 2.1.341~2.1.346에서 시작한 대화에서, 기억하라고 요청한 비밀번호와 코드를 Claude가 auto memory에서 지우던 문제 수정
- 터미널, VS Code, Claude Desktop의 Code 탭에서 방금 승인한 계획의 단계를 auto 모드가 막던 문제 수정
- `PreToolUse` 나 `PermissionRequest` 훅에 이름이 나온다는 이유만으로 `package.json` 같은 흔한 프로젝트 파일에 대한 Claude의 첫 편집을 auto 모드가 거부하던 문제 수정 (2.1.346 회귀)
- 아무것도 지우지 않는 일부 Bash 명령을 auto 모드가 위험한 삭제로 보고 거부하던 문제 수정
- 백그라운드 서브에이전트가 끝난 뒤에만 계속하라는 지시를 받으면 Claude가 무한정 기다리던 문제 수정
- 세션 후반에 게이트웨이가 설명 없는 400·422로 거부하면, 게이트웨이 뒤의 auto 모드가 메시지를 최대 13번까지 보내던 문제 수정 (2.1.347 회귀)
- 서브에이전트가 보고할 때 느린 commit·push가 백그라운드로 옮겨지고, 그 상태에서 실패한 commit hook이 Claude의 다음 편집을 지울 수 있던 문제 수정
- 게이트웨이 뒤의 비 Claude 모델이 이전 thinking을 요구할 때, auto 모드가 아닌 resume 세션이 메시지마다 400으로 실패하던 문제 수정 (2.1.347 회귀)
- compaction 직후 resume한 세션이 이전 파일 백업을 덮어써, 코드 되감기가 잘못된 내용을 복원하던 문제 수정
- 클라우드와 `claude remote-control` 세션의 되감기 수정: `/compact` 이전으로 되감은 것이 세션 재시작 시 풀리던 문제, 서버가 저장하지 않았는데 완료로 보고되던 일부 되감기 문제
- Claude가 파일을 읽는 중에 사용자가 멈추면, Claude가 보지 않은 노트북(구형 모델에서는 모든 파일)을 덮어쓸 수 있던 문제 수정
- 토큰을 갱신 중인 `gh` 호출을 멈춰 GitHub CLI(`gh` 2.103+)에서 사용자가 로그아웃되던 문제 수정. Linux에서 `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB` 를 쓰면 `gh` 2.104+로도 업데이트해야 한다
- 세션 이름 변경이나 자동 제목이 가끔 예전 이름으로 돌아가던 문제, 백그라운드 세션이 첫 턴 뒤에 이름이 바뀌던 문제 수정
- 느린 연결이나 바쁜 컨테이너의 전체 화면 모드에서 마우스 이동이 Claude를 중단시키거나 `35;61;29M` 같은 텍스트를 프롬프트에 입력하던 문제 수정
- 전체 화면 밖에서, 스트리밍 중 열 너비가 바뀐 긴 표가 scrollback에서 텍스트를 잃거나 반복하던 문제 수정
- undo(`Ctrl+_`)가 붙여넣기·자동완성·히스토리 선택과 함께 입력한 텍스트까지 지우던 문제, 대화상자 뒤에 아무 동작도 하지 않던 문제 수정. 이제 불러온 프롬프트를 보내 대체된 초안도 복원할 수 있다
- `↑` 를 누른 뒤 대화상자나 `Ctrl+O` 를 열면 작성 중인 프롬프트가 사라지던 문제, `↑` 가 멈춘 프롬프트를 이미지 없이 불러오던 문제 수정
- 저장해 둔 `!`·`/` 명령이 저절로 프롬프트로 돌아와 다음에 입력한 줄과 함께 실행되던 문제 수정. 이제 `Ctrl+S` 를 기다린다
- 붙여 넣은 이미지 뒤에 새 줄이 오면 프롬프트에 불필요한 공백이 추가되던 문제 수정 (anthropics/claude-code#91929)
- 플러그인 marketplace 업데이트가 marketplace 폴더 안의 푸시하지 않은 사용자 변경을 지우던 문제 수정. 이제 한동안 `~/.claude/plugins/.trash` 에 보관된다
- 자동 플러그인 업데이트가 정상 동작하는 플러그인을 npm 패키지 설치에 실패한 버전으로 교체하던 문제 수정
- Apple git이 HTTPS 로그인을 keychain에 보관하는 macOS에서 private 저장소의 `git-subdir` 플러그인 설치가 실패하던 문제 수정
- 리로드가 3초를 넘으면 `~/.claude` 의 사용자 정의 에이전트·명령·출력 스타일이 실행 중인 세션에서 사라지던 문제 수정
- `/branch` 뒤나 세션을 다른 계정으로 복사한 뒤 Claude가 이전 서브에이전트에 메시지를 보내면 "No transcript found for agent ID" 가 나던 문제 수정
- 일부 workflow가 "parallel() expects an array of functions, not promises" 오류로 즉시 실패하던 문제 수정
- `/cd` 뒤 서브에이전트가 새 폴더의 `CLAUDE.md` 를 받지 못하던 문제, 그 폴더의 `CLAUDE.md`·`AGENTS.md`·rules에 대해 `InstructionsLoaded` 훅이 실행되지 않던 문제 수정
- `.bash_profile` 같은 셸 시작 파일이 디렉터리를 바꾸면 Bash 명령이 가끔 잘못된 폴더에서 실행되던 문제 수정
- macOS·Linux에서 sandbox 명령 뒤 심볼릭 링크로 된 `.git/hooks` 나 설정 파일이 가끔 삭제되던 문제 수정. 이제 이름을 바꾸고 Claude가 알려 준다
- macOS·Linux에서 status line·훅·셸 명령을 멈출 때, 같은 프로세스 ID를 받은 무관한 프로세스가 가끔 종료되던 문제 수정
- 서버가 설정 메시지를 거부하면 커넥터에 도구가 없던 문제 수정
- 로그인하지 않은 플러그인 MCP 서버가 같은 주소에 있으면 대화형 세션에서 claude.ai 커넥터가 숨겨지던 문제 수정
- MCP 서버 폼 수정: 로그인·재연결 뒤 일부 폼이 취소되던 문제, 서버가 취소한 첫 폼이 계속 열려 있던 문제, 폼이 열려 있는 동안 HTTP 도구 호출이 60초 뒤 시간 초과되던 문제
- 배포가 기본 이름일 때 Microsoft Foundry에서 `claude-haiku-4-5-20251001` 같은 날짜가 붙은 모델 ID가 실패하던 문제 수정
- `claude gateway` 를 거친 경우를 포함해 Amazon Bedrock에서 `anthropic-user-profile-id` 커스텀 헤더가 효과가 없던 문제 수정. 지원하는 모델에서는 ID가 요청 본문에 들어간다
- IP 주소로 지정한 collector에 TLS를 쓰는 gRPC로 OpenTelemetry를 내보내지 못하던 문제 수정
- `CLAUDE_CODE_MAX_TOOL_USE_CONCURRENCY` 가 한 응답의 도구 호출 동시 실행 수를 제한하지 않던 문제 수정
- byte-order mark가 없는 많은 UTF-16 파일을 Read 도구가 깨진 텍스트로 보여 주던 문제 수정
- 최신 GitHub CLI를 쓰는 클라우드 세션에서 `/code-review <number>` 가 해당 pull request 대신 체크아웃된 브랜치를 검토하던 문제 수정
- 설정 파일을 쓰지 못했는데도 `/permissions` 와 `/config` 가 변경했다고 표시하던 문제 수정
- `claude purge` 가 프로젝트 폴더 밖 git worktree의 transcript를 조용히 남기던 문제 수정. 이제 경고한다
- macOS 27에서 Claude in Chrome 설정이 무한 대기하고 `/chrome` 이 설치된 확장을 감지하지 못했다고 표시하던 문제 수정
- `gettext` 가 설치되지 않은 Fedora에서 알 수 없는 명령이 메모리가 바닥날 때까지 셸을 띄우던 문제 수정 (anthropics/claude-code#115140)
- 스크린 리더 모드에서 Claude 응답의 링크 주소가 표시되지 않던 문제 수정
- 스크린 리더 모드와 Terminal.app에서 폴더 신뢰 프롬프트가 보안 가이드 주소를 보여 주지 않던 문제 수정
- 스크린 리더 모드에서 `/tasks` 의 셸·에이전트 페이지 타이머가 매초 다시 그려지던 문제 수정
- 스크린 리더 모드의 메뉴 입력란에서 Ctrl+Backspace, Option+Delete, Ctrl+W가 단어를 지우지 않던 문제 수정
- `/diff` 와 다른 플러그인 창에서 화면 돋보기가 선택한 행을 따라가지 않던 문제 수정. `CLAUDE_CODE_ACCESSIBILITY=1` 을 설정하면 커서가 그 행으로 이동한다
- Linux: `pkill -f` 가 자신을 실행한 Bash 명령까지 끝내던 문제, `pgrep -f` 가 그 명령 자신의 셸을 찾던 문제 수정
- Linux: sandbox처럼 파일은 쓸 수 있지만 폴더가 읽기 전용이면 `~/.claude.json` 이 저장되지 않고 첫 실행 설정이 반복되던 문제 수정
- Remote Control: `claude remote-control` 이 시작할 때마다 보관된 세션을 다시 열던 문제, 관리자가 허용한 뒤에도 실행을 거부하던 문제 수정
- Remote Control: 로그인이 만료된 상태에서 백그라운드 세션을 지우면 가끔 로그아웃되던 문제 수정 (2.1.347 회귀)
- Windows: Claude가 셸 명령을 실행하는 동안 에디터·스크립트가 대용량 파일을 저장하지 못하거나, 느린 Git 저장소에서 파일을 이동·재작성하지 못하던 경우 대부분 수정
- 회색 텍스트와 라이트 테마의 색 글씨 대비 개선
- auto 모드가 명령을 막은 뒤의 프롬프트 개선: 파이프나 `&&` 가 든 명령도 한 번이 아니라 세션 동안 허용할 수 있다
- `claude -p` 와 `dontAsk` 모드 개선: 권한 규칙이 프로그램은 허용하지만 `xargs` 를 통한 실행은 허용하지 않으면, 포기하지 않고 프로그램을 직접 실행한다
- 플러그인 스킬이 많은 세션의 시작 시간 개선, 특히 느린 디스크에서
- 데스크톱·웹의 Remote Control·클라우드 세션 개선: 브랜치가 base보다 얼마나 뒤처졌는지, pull request에 받아야 할 새 커밋이 있는지 보여 준다
- Windows: Git Bash 시작에 10초 넘게 걸리는 일부 느린 PC에서 Bash 명령 속도 개선. 대신 그 환경에서 암호가 걸린 키로 `ssh` 를 쓰려면 SSH agent가 필요하다
- 터미널과 클라우드의 `/code-review` 변경: Opus 5.5와 Fable에서 max 미만 effort일 때 놓친 버그를 찾고 사소한 지적은 숨긴다. `--include-nits` 나 `--include-pre-existing` 으로 표시한다
- auto memory 변경: `MEMORY.md` 를 Claude가 그대로 따라야 할 지시로 제시하지 않는다. 엄격한 규칙은 `CLAUDE.md` 에 둔다
- VS Code와 `claude -p` 변경: Claude 플랜의 대화가 Console API key로 이어지기 전에 멈춘다. 계속하려면 VS Code에서는 `/fork`, `claude -p` 에서는 `--fork-session` 이나 `--allow-account-switch` 를 쓴다
- OpenTelemetry 변경: Claude에 로그인한 상태에서는 비용·토큰·API 요청 데이터에 서드파티 플러그인과 그 스킬 이름이 들어간다. 이름을 빼려면 `OTEL_LOG_TOOL_DETAILS=0` 을 설정한다
- `.credentials.json` 을 마운트한 컨테이너에서 로그아웃하면 호스트도 로그아웃되고 저장된 플러그인 시크릿이 지워지도록 변경
- `claude -p` 와 파이프 실행 변경: 파이프 인자를 쓰는 스킬·명령의 `!` 셸 줄은, 인자가 단순한 단어 하나를 넘으면 Claude가 실행하도록 남긴다. 신뢰하는 인자는 프롬프트로 전달한다
- sandbox·클라우드·Remote Control 세션의 diff 보기 변경: `nbstripout` 을 쓰는 노트북처럼 저장소 자체 git filter가 바꾸는 파일은 내용을 표시하지 않는다
- Artifact 도구 변경: 최대 23 MiB의 페이지·파일을 게시한다. 이전에는 페이지·텍스트 파일 16 MiB, 그 밖의 파일 15 MiB였다
- Mods: `ui.offer` 가 프롬프트 제안 생성 전에도 실행되어 mod가 거절할 수 있도록 변경. 토스트만 받으려면 `place: "toast"` 로 매칭한다
- Self-hosted runner: 모든 `spawn-runner` 훅 슬롯이 사용 중인 시점과 Anthropic에 보고하지 못한 실패를 보여 주는 오케스트레이터 지표 추가
- Self-hosted runner: 실패한 저장소 다운로드가 디스크에 남아 디스크를 채우던 문제 수정
- Self-hosted runner: Gerrit이나 구형 git 서버가 큰 저장소를 준비하는 동안 `git fetch` 가 2분 뒤 끊기던 문제 수정. 이제 최대 10분까지 기다린다
- Self-hosted runner: 안전 검사에 403으로 응답하는 게이트웨이 뒤에서 auto 모드 턴이 인증 오류로 실패하던 문제 수정
- Self-hosted runner: (breaking) `--nested-model-access` 가 2.1.346처럼 동작하도록 변경. server-managed settings나 Anthropic-managed git에서는 nested model access가 없다
- Self-hosted runner: (breaking) workspace trust 없는 git 읽기가 clone의 필터 대부분을 건너뛰도록 변경(일반 Git LFS는 제외). diff가 실패하거나 거짓 편집을 보여 줄 수 있다. partial clone은 전체 fetch가 필요할 수 있다
- Self-hosted runner: (breaking) 그 읽기가 심볼릭 링크로 된 `.git/index` 나 `.git/objects` 항목에서 실패하도록, 그리고 `timeout` 같은 접두어 뒤나 Windows에서는 `git ls-remote` 전에 먼저 묻도록 변경
- Self-hosted runner: (breaking) 그 git 읽기가 사용자 `git` wrapper에 요구하는 조건 변경: `--exec-path`·`rev-parse`·`config` 를 허용하고 `PATH` 와 `GIT_*` 변수를 넘겨야 한다
- [VSCode] auto 모드나 bypass permissions 모드에서 Claude가 Bash 명령으로 바꾼 파일을 Review Session Changes에 추가 (Git 저장소만)
- [VSCode] 권한 프롬프트가 실수로 응답되던 문제 수정: 메시지 상자에 입력한 숫자, 채팅을 클릭하고 입력한 뒤 누른 Enter, Find에서 누른 Enter (anthropics/claude-code#116867)
- [VSCode] 세션이 상태 표시줄에서 선택한 Python 환경을 무시하던 문제 수정
- [VSCode] Windows의 매핑 드라이브나 `subst` 드라이브에서 같은 파일에 입력하면 Claude의 편집이 사라지던 문제, 이후 메시지를 되감으면 Claude가 편집하는 동안 입력한 미저장 텍스트가 지워지던 문제 수정
- [VSCode] 제안된 편집 수정: 채팅을 클릭한 뒤 Save로 diff를 닫으면 변경이 사라지던 문제, diff가 가린 채팅으로 키 입력이 가던 문제. 이제 diff는 그 채팅 뒤에 열린다
- [VSCode] VS Code를 닫았다 다시 열면 Claude 탭의 미전송 프롬프트가 가끔 사라지던 문제 수정
- [VSCode] Claude가 하위 폴더로 이동한 뒤 응답의 파일 링크가 다른 폴더의 같은 이름 파일을 열던 문제, 그 하위 폴더로 가는 링크가 Remote Control에서 열리지 않던 문제 수정
- [VSCode] Claude가 일부를 편집한 뒤에도 선택한 코드를 현재 상태로 취급하던 문제, 메시지 상자에서 제거한 선택이 편집 수락·거부 뒤 되살아나던 문제 수정
- [VSCode] Claude in Chrome이 연결되어 있으면 세션 제목이 브라우저 자동화 기준으로 붙던 문제 수정
- [VSCode] 로그아웃하면 열린 채팅의 Remote Control도 끄도록 변경. 로그인 뒤 `/remote-control` 로 다시 켠다
- [VSCode] 새 디자인으로 변경: 사용자 메시지는 오른쪽 말풍선으로 나오고, 선택한 코드·터미널 출력·브라우저 탭은 그 안의 칩으로 나온다
- [Claude Code on the web] 긴 대화 복사에서 일부 메시지가 빠질 때 제공되는 Copy conversation 버튼을 일부 클라우드·Remote Control 세션에 추가
- [Claude Code on the web] 세션이 불러온 `CLAUDE.md` 파일을 보여 주는 `/memory` 를 일부 클라우드 세션에 추가
- [Claude Code on the web] runner가 응답을 멈춘 뒤에도 self-hosted 환경 관리 상세에서 세션이 Active로 표시되던 문제 수정. 이제 "Runner not responding" 으로 표시된다
- [Claude Code on the web] self-hosted 환경 관리 상세 개선: runner 연결 없이 대기 중인 세션과 시작 실패 뒤 재시도를 기다리는 세션을 짚어 준다
- [Remote Control] 데스크톱 앱에서 Claude의 응답을 읽은 뒤에도 휴대폰에서 세션이 자주 읽지 않음으로 남던 문제 수정
- [Claude Tag] Claude가 사용자를 대신해 다른 Slack 스레드나 채널에 게시하면 그 사람에게 알림이 가던 문제 수정. 이제 멘션 대신 프로필 링크를 단다
- [Claude Tag] 봇이 시작한 Slack 스레드에서 Claude를 태그한 사람의 이름이 pull request 설명에 자주 빠지던 문제 수정
