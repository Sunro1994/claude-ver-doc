# Claude Code v2.1.341

> 배포일: 2026-12-10
> 작성일: 2026-12-11

---

# 요약본

## 신기능 (6건)
- **`customHeadersHelper` 설정** — 모델 요청에 HTTP 헤더를 붙이는 명령을 지정한다. 짧게 유지되는 토큰이 필요한 게이트웨이용이다.
- **Self-hosted runner 상태 점검·지표** — `--health-host 127.0.0.1` 옵션과 오케스트레이터의 `/readyz` 페이지가 생겼다. 거부된 모델 요청과 세션 해제 방식에 대한 지표도 추가됐다.
  - 실행할 수 없는 hook과 읽을 수 없는 호스트 설정이 있으면 시작할 때 경고한다.
- **웹 하위 에이전트 자동 재개** — 클라우드 세션이 재시작되면 하위 에이전트(subagent)가 자동으로 이어서 실행된다. 하위 에이전트의 권한 요청에도 계속 응답할 수 있다.
- **Remote Control "Compare against"** — claude.ai/code의 Changes 창에서 세션이 push한 커밋을 다른 GitHub 브랜치와 비교한다.
- **Claude Tag 읽기 전용 단계** — 관리자 설정에서 github.com 저장소에 읽기 전용 권한을 줄 수 있다. 이 권한이면 Claude가 Slack에서 저장소를 읽을 수만 있고 push나 댓글 작성은 할 수 없다.

## 개선/수정 (18건)
- **샌드박스 로그인 정보 차단** — 샌드박스 안의 명령은 저장된 SSH·클라우드 로그인 정보를 기본적으로 읽지 못한다. 하나씩 허용하려면 `sandbox.filesystem.allowRead`, 모두 허용하려면 `sandbox.credentials.preset`을 `"none"`으로 설정한다.
  - Claude Desktop에서는 이 차단을 일부 조건에서만 적용한다. Desktop 관리자가 managed settings에 설정을 넣을 때 `parentSettingsBehavior: "merge"`가 없으면 샌드박스가 꺼진다.
- **폴더 신뢰 확인 확대** — 데모 모드(`IS_DEMO`)와 백그라운드 세션도 폴더 신뢰 여부를 묻는다. 신뢰하지 않은 다른 저장소(서브모듈 등)의 worktree를 쓰기 전에도 묻는다. VSCode는 신뢰한 폴더(홈 폴더 포함)에서만 채팅을 시작한다.
- **`claude -p` 계정 보호** — 다른 계정이나 API 키로 만든 세션은 이어서 실행하기 전에 멈춘다(순차 적용 중). `--allow-account-switch`로 허용한다. resume 시 이전 메시지가 빠지던 문제와, 명령이 실패했을 때 오류 대신 빈 줄을 출력하던 문제를 고쳤다.
- **auto mode 정리** — `"defaultMode": "default"`인데 auto mode로 시작하던 문제를 고쳤다. Sonnet 5.5·Haiku 5.5에서 일부 작업이 거부되던 문제도 고쳤다. Claude는 이제 자기가 시작한 프로그램만 종료한다. 조직에서 auto mode를 끄면 이미 실행 중인 세션에도 적용된다.
- **compaction 개선** — `/compact`, 자동 압축, `/rewind`가 초안 없이 요약을 바로 쓰므로 더 빠르다. 큰 이미지가 많을 때 실패하던 문제와 "Autocompact is thrashing" 오류를 고쳤다.
- **백그라운드 세션·예약 작업 안정화** — 예약 작업이 여러 세션에서 동시에 실행되거나 아예 실행되지 않던 문제를 고쳤다. 재시작 후 첫 프롬프트를 반복하던 문제와, macOS 로그아웃 후 로그인 정보가 사라지던 문제도 고쳤다.
- **MCP·커넥터** — 원격 MCP 서버가 로그인을 다시 요구하던 문제를 고쳤다. 조직이 제한한 커넥터의 도구는 매번 사용 전에 묻는다. MCP 로그인 로컬 포트는 `--callback-port`로 지정한다.
- **설정 처리 수정** — 다른 프로그램이 고친 `settings.json`을 되돌리던 문제를 고쳤다. MDM·`managed-settings.json` 규칙이 무시되던 문제와, macOS 관리 프로필의 `Settings` 키 아래 설정이 무시되던 문제도 고쳤다.
- **Vertex·Bedrock** — 2.1.340부터 Vertex 요청이 거부되던 문제를 고쳤다(필요하면 `CLAUDE_CODE_GOOGLE_CREDENTIAL_HOSTS`를 설정한다). 프록시가 필요한 네트워크의 Desktop에서 Bedrock 요청이 실패하던 문제도 고쳤다.
- **멈춤·메모리 문제** — 큰 파일을 여러 번 편집할 때 메모리가 1GB 이상 늘던 문제를 고쳤다. npm이나 git이 응답하지 않을 때 최대 10분 동안 멈추던 문제와, 큰 diff를 펼칠 때 멈추던 문제도 고쳤다.
- **Windows 보안 강화** — `PreToolUse` hook이 백슬래시를 두 번 붙인 명령은 대부분 거부한다. 이런 hook은 지워야 한다. `.lnk` 파일과 시스템 파일을 쓰거나 옮기거나 지우기 전에 묻는다. 앱을 종료한 뒤에도 명령이 계속 실행되던 문제를 고쳤다.
- **터미널·UI 수정** — `claude attach`가 강제 종료된 뒤 터미널을 쓸 수 없던 문제를 고쳤다. 빠르게 입력할 때 "down" 같은 단어가 키 입력으로 처리되던 문제, fullscreen 모드 복사 문제, 힌디어 등의 글자가 잘리던 문제도 고쳤다.
- **다이얼로그 키 힌트 소문자화** — 힌트가 `enter to confirm`처럼 소문자로 바뀌었다. 이전 문구를 찾는 스크립트는 고쳐야 한다.
- **Remote Control 수정** — 요청 하나가 거부되면 연결이 끊기던 문제를 고쳤다. Stop all tasks를 누른 뒤 Claude가 스스로 다시 시작하던 문제와, 재연결 후 세션 제목이 바뀌던 문제도 고쳤다. 새 세션은 컴퓨터를 먼저 고른 뒤 폴더를 고른다.
- **Self-hosted runner 수정·변경** — 세션 시작 실패, 열린 파일 수 한도 초과로 모든 세션이 종료되던 문제, worktree가 삭제되던 문제를 고쳤다. `git` wrapper는 새 git 명령을 허용해야 한다. wrapper script는 `--session-args-file`·`--sdk-url`·`CLAUDE_CONFIG_DIR`을 넘겨야 한다.
- **VSCode 수정·개선** — 입력창 텍스트가 사라지던 문제를 고쳤다. 50,000자를 넘는 붙여넣기는 약 150KB까지 첨부된다. `@terminal` 멘션 오류를 고쳤고, 긴 채팅의 속도를 높였다. 권한 요청이 떠도 키보드 입력이 입력창에 남는다.
- **웹·Code Review 수정** — `/goal`을 쓴 뒤 Stop 버튼이 사라지던 문제를 고쳤다. 클라우드 세션의 `/code-review`가 REVIEW.md를 따르지 않던 문제와, 리뷰 댓글에서 꺾쇠괄호 이름이 빠지던 문제도 고쳤다.
- **플러그인·agents view 개선** — 플러그인이 많을 때 로딩 속도가 빨라졌다. agents view가 열려 있으면 끝난 에이전트가 1시간이 아니라 최대 4시간 동안 대기 상태로 남는다. 업데이트 후 `/model`·`/effort`·`/fast` 선택을 잊던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"샌드박스와 신뢰 경계를 강화하고 백그라운드 실행을 안정화"** — 로그인 정보 차단과 폴더 신뢰 확인을 넓혔다. 백그라운드·원격·self-hosted 세션의 안정성 문제도 한꺼번에 고쳤다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- `customHeadersHelper` 추가 — 모델 요청에 HTTP 헤더를 붙이는 명령을 지정하는 설정이다. 짧게 유지되는 토큰이 필요한 게이트웨이용이다.
- managed 또는 user 설정 최상위에 `"defaultMode": "default"`가 있는데도 세션이 auto mode로 시작되던 문제 수정. 이제 manual mode로 시작한다.
- `DISABLE_TELEMETRY` 또는 `DO_NOT_TRACK`이 설정되었거나 VS Code에서 에디터 텔레메트리가 꺼져 있으면 claude.ai 계정의 플러그인과 스킬이 동기화되지 않던 문제 수정
- 여러 세션이 원격 MCP 서버를 동시에 사용한 뒤 서버가 로그인을 다시 요구하던 문제와, 서버 질문에 대한 답이 가끔 사라지던 문제 수정
- 대화에서 이미지가 가끔 빠지던 문제 수정
- 큰 이미지가 많은 대화에서 compaction이 실패하던 문제와, 큰 파일을 많이 읽는 일부 턴이 "Autocompact is thrashing"으로 끝나던 문제 수정
- 예약 작업이 가끔 여러 세션에서 동시에 실행되거나, 재시작된 백그라운드 세션에서 실행되지 않던 문제 수정
- 백그라운드 세션이 재시작 후 첫 프롬프트나 도구 호출을 가끔 반복하던 문제 수정
- macOS에서 Mac 로그아웃 후 백그라운드 세션이 로그인 정보와 네트워크 접근을 잃던 문제 수정. 이제 다음에 `claude agents`를 열면 재시작된다.
- Sonnet 5.5, Haiku 5.5 같은 모델에서 auto mode가 일부 작업을 거부하던 문제 수정. 과금되는 안전 검사에 대한 안내는 이제 사용자의 답을 기다린다.
- 데스크톱 앱이나 IDE에서 계획을 승인한 뒤 "Always allow" 규칙을 다시 묻던 문제 수정
- `claude -p`에서 resume한 세션에 이전 메시지가 가끔 빠지던 문제와, 바뀌지 않은 파일의 편집을 거부하던 문제 수정
- `/compact` 같은 내장 명령이 실패할 때 `claude -p`가 오류 대신 빈 줄을 출력하던 문제 수정
- 실제로는 꺼져 있는데 `/model`과 `/fast`가 fast mode가 켜져 있다고 표시하던 문제 수정
- 데스크톱 앱, VS Code, `claude -p`에서 Claude가 한 턴 안에 큰 파일을 여러 번 편집하면 메모리가 1GB 이상 늘던 문제 수정
- 데스크톱 앱에서 rewind하거나 메시지를 편집한 뒤 Claude가 worktree 밖에서 작업하던 문제 수정
- macOS에서 Claude의 `pkill` 명령이 데스크톱 앱의 다른 세션을 가끔 종료하던 문제 수정
- npm이나 git이 응답하지 않을 때 `claude doctor`, `claude update`, `/status`, 플러그인 설치가 최대 10분 동안 멈추던 문제 수정
- 아주 큰 diff를 펼칠 때, MCP 서버가 수천 개인 다른 에이전트 설정을 가져올 때, `FileChanged` hook이 감시하는 파일 수천 개를 바꿀 때 멈추던 문제 수정
- 세션을 백그라운드로 옮긴 뒤 끝난 하위 에이전트가 사용자 메시지를 받지 못하던 문제 수정
- 업데이트 후 agents view가 새 세션에 대한 `/model`, `/effort`, `/fast` 선택을 잊던 문제 수정
- 출력을 다른 명령으로 파이프한 경우 실패한 Xcode, Swift, Android Gradle 테스트 실행이 실패로 표시되지 않던 문제 수정
- Claude Code가 다른 프로그램이 고친 `settings.json`을 가끔 되돌리던 문제와, 잘못 입력된 권한 규칙을 경고하기 전에 지우던 문제 수정
- 서버 설정에 유효한 값이 없을 때 `cleanupPeriodDays`를 제외한 MDM·`managed-settings.json` 규칙이 무시되던 문제 수정. 이제 이 규칙들이 시작을 막을 수 있다(`sandbox.failIfUnavailable`).
- macOS 관리 프로필의 설정이 `Settings` 키 아래에 있으면 무시되던 문제 수정. 그곳의 `cleanupPeriodDays`는 이제 오래된 대화를 지운다.
- 자격 증명 파일이 자체 토큰 서비스를 가리키면 2.1.340부터 Vertex 요청이 거부되던 문제 수정. 계속 거부되면 환경변수 `CLAUDE_CODE_GOOGLE_CREDENTIAL_HOSTS`에 해당 호스트를 설정한다.
- 프록시가 필요한 네트워크에서 AWS 프로필이 role을 assume할 때 데스크톱 앱의 Bedrock 요청이 실패하던 문제 수정
- `claude --teleport`가 세션 링크를 받지 않던 문제와, `/teleport`가 필요 없는데 로그인을 다시 요구하던 문제 수정
- 클라우드 세션에서 `/code-review`가 저장소의 REVIEW.md를 따르지 않던 문제 수정
- 클라우드 세션이 메시지에 가끔 답하지 않거나, Stop을 무시하거나, rewind로 지운 메시지를 되살리던 문제 수정
- Claude in Chrome이 다른 세션의 브라우저로 바뀌던 문제와, 연결이 응답을 멈췄을 때 브라우저가 연결되지 않았다고 표시하던 문제 수정
- `claude attach`가 강제 종료되면 터미널을 쓸 수 없던 문제와, 다른 프로그램이 종료된 뒤 키보드가 먹통이던 문제 수정. 이제 Enter를 누르면 복구된다.
- 빠르게 입력하거나 음성으로 받아쓸 때 메뉴와 질문에서 "down"이나 "escape" 같은 단어가 키로 동작하던 문제 수정
- fullscreen mode에서 선택한 텍스트가 가끔 복사되지 않던 문제와, 맨 아래로 스크롤한 뒤 새 출력을 따라가지 않던 문제 수정
- 아주 긴 목록에서 항목이 빠지던 문제, 목록 안의 표가 일반 텍스트로 보이던 문제, 힌디어·벵골어 등의 텍스트가 창 오른쪽 끝에서 잘리던 문제 수정
- Remote Control: 요청 하나가 거부되면 연결이 끊기던 문제와, Stop all tasks를 누른 뒤 Claude가 스스로 다시 시작하던 문제 수정
- Remote Control: 재연결 후 세션 제목이 바뀌던 문제와, 새 이름이 VS Code나 Claude 앱에 반영되지 않던 문제 수정
- Remote Control: 안전장치가 대화를 다른 모델로 전환했을 때 휴대폰과 웹에서 알려주지 않던 문제 수정
- Windows: 앱을 종료한 뒤에도 Claude가 실행한 명령이 계속되던 문제와, rewind 후 백그라운드 명령이 계속되던 문제 수정
- Windows: VS Code에서 신뢰한 폴더를 터미널에서 다시 묻던 문제와, 그 반대 경우 수정
- compaction 속도 개선: `/compact`, 자동 압축, `/rewind`가 초안 없이 요약을 바로 쓴다.
- 플러그인이 많을 때 로딩 속도 개선(특히 Windows)
- agents view 개선: 열려 있는 동안 끝난 에이전트가 1시간이 아니라 보통 최대 4시간까지 준비 상태로 남는다.
- 계획 승인 개선: "Yes"가 선택된 상태에서 입력을 시작하면 입력한 내용이 Claude에게 피드백으로 전달된다.
- Linux·WSL 개선: 샌드박스를 시작할 수 없을 때 이유를 알려준다.
- 클라우드 세션 개선: 네트워크 설정이 사이트를 차단했을 때 Claude가 이를 알아차리므로 다른 사이트를 시도할 가능성이 줄었다.
- managed settings 개선: 조직에서 auto mode를 끄면 실행 중인 세션에도 적용된다. 그 세션이 다음에 auto mode로 들어가면 곧 반영된다.
- 샌드박스 안의 명령이 저장된 SSH·클라우드 등의 로그인 정보를 기본적으로 읽지 않도록 변경. 하나씩 허용하려면 `sandbox.filesystem.allowRead`를 쓰고, 모두 허용하려면 `sandbox.credentials.preset`을 `"none"`으로 설정한다.
- Claude Desktop 관리자 대상 변경: Desktop에서는 저장된 로그인 정보 숨기기를 일시 중단한다. 단, 텔레메트리가 꺼져 있거나, Claude Code 자체 설정이 샌드박스를 켜는 서드파티 공급자를 쓰는 경우는 예외다.
- Claude Desktop 관리자 대상 변경: 접근을 유지하려면 managed settings에서 `sandbox.credentials.preset`을 `"none"`으로 설정한다. `parentSettingsBehavior: "merge"`가 없으면 그곳에 어떤 설정이든 있으면 샌드박스가 꺼진다.
- 데모 모드(`IS_DEMO`)와 백그라운드 세션이 폴더 신뢰를 묻도록 변경. 건너뛰려면 `~/.claude.json`에서 `projects["<path>"].hasTrustDialogAccepted`를 `true`로 설정한다(Windows 경로에는 `/`를 쓴다).
- 신뢰하지 않은 다른 저장소(서브모듈 등)의 worktree를 쓰기 전에 Claude가 묻도록 변경
- `claude -p`가 다른 계정이나 API 키의 세션을 이어가기 전에 멈추도록 변경(순차 적용 중). `--allow-account-switch` 또는 `CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1`로 계속하게 할 수 있다.
- auto mode에서 Claude가 자신이 시작한 프로그램만 종료하도록 변경. 다른 프로그램은 사용자가 요청할 때만 종료한다.
- 조직이 제한한 claude.ai 커넥터 변경: 별도 설정이 없는 도구는 매번 사용 전에 묻는다.
- MCP 로그인이 로컬 포트를 고르는 방식 변경: 공급자가 포트 하나만 허용하면 `--callback-port`로 지정한다.
- "You should know" 플러그인이 안내를 덜 자주 보여주도록 변경
- 다이얼로그의 키 힌트를 `enter to confirm`처럼 소문자로 변경. 이전 문구를 찾는 스크립트는 수정한다.
- Gateway: `desktop` 설정이 Claude Desktop에서 제거된 항목이면, 게이트웨이가 시작을 거부하지 않고 경고와 함께 시작하도록 변경
- Windows: `PreToolUse` hook이 백슬래시를 두 번 붙인 명령은 Bash가 대부분 거부하도록 변경. 이런 hook은 지운다. 2.1.340부터 필요 없고, `rm`이 엉뚱한 파일을 지우게 만들 수 있다.
- Windows: 바로가기(`.lnk`)와 시스템 파일을 쓰거나 옮기거나 지우기 전에 Bash 명령이 묻도록 변경
- Self-hosted runner: `--health-host 127.0.0.1`, 오케스트레이터의 `/readyz` 페이지, 거부된 모델 요청과 세션 해제 방식에 대한 지표 추가
- Self-hosted runner: 실행할 수 없는 hook과 읽을 수 없는 호스트 설정에 대한 시작 경고 추가
- Self-hosted runner: Anthropic API가 runner에 대기를 요청했을 때, 도구 목록이 아주 길 때, 일부 git fetch가 실패하거나 남아 있을 때 세션이 시작되지 않던 문제 수정
- Self-hosted runner: runner의 열린 파일 수가 한도를 넘으면 모든 세션이 끝나던 문제와, runner 내부 오류 후 세션이 계속 실행되던 문제 수정
- Self-hosted runner: 서버나 프록시가 세션을 거부하면 세션의 worktree가 삭제되던 문제와, 세션이 다른 대화를 가져오던 문제 수정
- Self-hosted runner: post-session hook이 시작한 프로그램이 실행 중이면 runner가 종료되지 않던 문제와, hook이 출력을 끝없이 내보내면 시간 제한과 종료를 무시하던 문제 수정
- Self-hosted runner: 세션을 시작하는 git 명령 변경. `git` wrapper는 `symbolic-ref`, `for-each-ref`, `version`, `refs/worktree/`로의 fetch 같은 새 명령을 허용해야 한다.
- Self-hosted runner: 도구 목록이 아주 긴 세션의 시작 방식 변경. wrapper script는 `--session-args-file`, `--sdk-url`, `CLAUDE_CONFIG_DIR`을 넘겨야 하고, 이 버전 이상을 실행해야 한다.
- [VSCode] 창을 다시 불러온 뒤 세션이 다시 열리거나 Claude 탭이 다른 창으로 옮겨지면 입력창 텍스트가 사라지던 문제 수정
- [VSCode] 열린 폴더가 Windows 네트워크 공유의 최상위일 때 채팅과 세션 기록이 사라지던 문제 수정
- [VSCode] AWS 로그인이 1분 넘게 걸리면 Amazon Bedrock에서 채팅이 시작되지 않던 문제 수정. 기다리는 동안 링크와 코드가 표시된다.
- [VSCode] 50,000자를 넘는 붙여넣기 텍스트가 거부되던 문제 수정. 이제 약 150KB까지 첨부된다.
- [VSCode] 다른 확장이나 페이지 번역기가 채팅 텍스트를 바꿀 때 "Something went wrong" 오류가 나던 문제 수정
- [VSCode] effort 슬라이더를 Max로 올린 뒤 새 세션이 Extra high effort로 시작되던 문제 수정
- [VSCode] `@terminal` 멘션이 다른 터미널의 출력을 보내거나 아무것도 보내지 않던 문제 수정
- [VSCode] Claude Code를 여는 링크가 프롬프트를 자르거나 깨뜨리던 문제 수정
- [VSCode] 터미널의 Claude가 파일 안을 클릭하기 전까지 어떤 파일이 열려 있는지 모르던 문제 수정
- [VSCode] Session history에서 대기 중인 채팅을 보관한 뒤에도 Claude가 계속 실행되던 문제 수정
- [VSCode] 긴 채팅과 세션이 많은 세션 기록의 속도 개선
- [VSCode] 권한 요청과 질문이 떠도 키보드 입력이 입력창에 남도록 변경. 계속 입력할 수 있다.
- [VSCode] 홈 폴더를 포함해 신뢰한 폴더에서만 채팅이 시작되도록 변경
- [Claude Code on the web] 클라우드 세션 재시작 후 하위 에이전트 자동 재개 추가. 하위 에이전트의 권한 요청에도 계속 답할 수 있다.
- [Claude Code on the web] 세션을 시작할 수 없을 때 반복 예약 작업이 가끔 건너뛰어지던 문제와, 하위 에이전트가 작업 중인데 완료로 표시되던 문제 수정
- [Claude Code on the web] `/goal`로 목표를 설정한 뒤 작업 표시와 Stop 버튼이 사라지던 문제 수정
- [Claude Code on the web] self-hosted 환경에서 세션을 시작할 수 없을 때의 오류 개선. 저장소를 준비하지 못했는지, 브랜치나 태그를 찾지 못했는지 알려준다.
- [Remote Control] claude.ai/code의 세션 Changes 창에 "Compare against" 추가. 세션이 push한 커밋을 다른 GitHub 브랜치와 비교한다.
- [Remote Control] claude.ai/code에서 새 세션의 시작 위치 선택 개선. 컴퓨터를 먼저 고른 뒤 그 컴퓨터의 폴더를 고른다.
- [Claude Tag] 관리자 설정에 github.com 저장소용 읽기 전용 단계 추가. Claude가 Slack에서 저장소를 읽을 수 있지만 push나 댓글 작성은 할 수 없다.
- [Code Review] URL 경로의 ID처럼 꺾쇠괄호로 감싼 placeholder 이름이 GitHub 리뷰 댓글에서 가끔 빠지던 문제 수정
