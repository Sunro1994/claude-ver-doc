# Claude Code v2.1.275

> 배포일: 2026-09-18
> 작성일: 2026-12-07

---

# 요약본

## 신기능 (13건)
- **Claude apps gateway 로그인 계정 확인** — gateway가 계정 이름을 알려 주면, 자격 증명을 저장하기 전에 사용자가 그 계정을 확인한다. `/status`에도 계정이 표시된다.
- **즉시 전송 키** — ctrl+enter 또는 ctrl+x ctrl+s로 진행 중인 턴을 끊고, 대기 중인 메시지를 한 번에 보낸다.
  - 보냈거나 대기 중인 메시지는 모델이 받기 전까지 회색으로 표시된다.
- **`otelHeadersHelper` 실패 경고** — 설정한 `otelHeadersHelper`가 실패하면 시작할 때 경고를 띄운다. 텔레메트리(사용 기록)가 아무 말 없이 빠지는 세션을 알아챌 수 있다.
- **claude.ai 스킬·플러그인 동기화** — claude.ai 계정에서 켠 스킬과 플러그인이, 같은 계정으로 로그인한 터미널 세션에도 적용된다.
  - 끄려면 `syncClaudeAiSkills: false` 또는 `syncClaudeAiPlugins: false`를 설정한다.
- **`/plugin install <plugin> --marketplace <source>`** — 플러그인을 설치하기 전에 해당 마켓플레이스를 추가할지 먼저 묻는다.
- **[VSCode] Memory 대화상자에서 메모리 관리** — 저장된 메모리를 보고, 고치고, 지울 수 있다.
- **[VSCode] 이미지만 전송** — 글을 쓰지 않고 첨부 이미지만 보낼 수 있다.
- **[VSCode] MCP 서버 목록 Retry 링크** — 서버 목록을 불러오지 못하면 다시 시도하는 링크가 나온다.
- **[VSCode] 변경 단위 수락/거절 버튼** — 제안된 변경 diff 탭에서 변경마다 수락·거절 버튼이 붙는다. 수정 사항을 하나씩 검토할 수 있다.
- **[Claude Code on the web] "New routine" 버튼** — 열리지 않는 routine 링크 페이지에 새 routine을 만드는 버튼이 추가된다.
- **[Claude Tag] access bundle 적용 조건** — Owner가 access bundle을 멤버 전용 채널뿐 아니라 게스트가 있는 채널이나 Slack Connect 채널에도 적용하도록 허용할 수 있다.
- **[Claude Tag] 클라우드 모니터링 프리셋** — Credentials 탭에 Amazon CloudWatch, CloudWatch Logs, Amazon SNS, Google Cloud Monitoring, Cloud Logging 프리셋이 추가된다.
- **[Claude Tag] Datadog 프리셋 확대** — US3, AP1, AP2, US1-FED 사이트 프리셋이 추가된다. 새 Datadog 연결은 읽기·조회 API 경로만 쓸 수 있다.

## 개선/수정 (22건)
- **프롬프트 캐시 적중률 개선** — compaction(대화 압축)이나 resume 뒤 복원된 메모리 파일의 "얼마나 오래됐는지" 표시가 요청마다 바뀌어 캐시가 빗나가던 문제를 고쳤다. `--system-prompt` 안에 `__SYSTEM_PROMPT_DYNAMIC_BOUNDARY__` 줄이 있으면 그 위쪽 글은 전역으로 캐시된다.
- **세션 resume 안정성** — 저장된 기록에 망가진 메시지, 내용 블록, task-reminder, @-file 첨부 항목이 있으면 `--resume`·미리보기·transcript 화면이 실패하거나 앱이 죽던 문제를 고쳤다.
- **resume 시 thinking 유실 수정** — 서버 플래그로 내장 도구가 꺼진 경우에도 `--resume`·`--continue`가 이전 thinking을 버리지 않는다.
- **fullscreen 모드 안정화** — 큰 diff 위로 스크롤할 때 멈추거나 화면이 비던 문제, 빠르게 입력할 때 "unrecoverable interface error"로 종료되던 문제, 백그라운드 알림 위치가 틀리던 문제, 세션 선택기에서 마우스로 고른 글이 클립보드로 복사되지 않던 문제를 고쳤다.
- **플러그인·마켓플레이스 비밀값 노출 차단** — git·ssh·마켓플레이스 URL에 든 비밀번호나 토큰이 메시지, 로그, `claude plugin marketplace list`, VS Code 대화상자에 보이던 문제를 고쳤다.
- **`claude plugin marketplace update` 데이터 삭제 수정** — 가져오기에 실패했을 때 GitHub 마켓플레이스의 로컬 사본을 지우던 문제를 고쳤다.
- **npm 플러그인 보안 강화** — npm 출처 플러그인은 `npm pack --ignore-scripts`로 받고 무결성(파일이 변조되지 않았는지)을 검사한다. 패키지의 설치 스크립트가 더 이상 실행되지 않는다.
- **샌드박스 Bash 수정** — Linux에서 셸이 zsh일 때 실패한 명령이 종료 코드 0(성공)을 돌려주던 문제, `hooks/`·`config/`라는 이름의 디렉토리에 쓰지 못하던 문제를 고쳤다.
- **Grep·Glob·Read 멈춤 수정** — 20MB 출력 한도를 넘는 검색에서 멈추거나 메모리가 바닥나던 문제를 고쳤다. 메모리가 부족할 때 Read가 오류를 내지 않고 멈추던 문제도 고쳤다.
- **`/rewind` 파일 손상 수정** — fork·백그라운드 세션에서 파일이 0으로 채워지거나 잘린 채 복원되던 문제를 고쳤다.
- **네트워크 gateway 뒤 400 오류 수정** — gateway가 API 오류 응답을 바꿔 쓰는 환경에서 매 턴 `API Error: 400`이 나던 문제를 고쳤다.
- **시작 시 크래시 수정** — `~/.claude.json`의 `mcpNeedsAuthNoticed` 값이 잘못되어 있으면 앱이 죽던 문제를 고쳤다.
- **Hook·subagent 출력 수정** — 특정 `matcher`를 지정한 `SubagentStop` hook이 agent type이 비어 있는 subagent에도 실행되던 문제를 고쳤다. `--forward-subagent-text` 출력에서 forked skill이 띄운 subagent의 메시지가 빠지던 문제도 고쳤다.
- **`/update-config` 권한 규칙 수정** — 파일 권한 검사에 걸리지 않는 `Write(path)` 대신 `Edit(path)` 규칙을 쓴다.
- **Artifact 도구 개선** — 다른 기기에서 resume한 뒤 "File not found"가 나던 문제를 고쳤다. 게시 결과에 누가 페이지를 열 수 있는지 알려 준다. 편집 권한이 있으면 사본을 만들지 않고 그 자리에서 고친다. 첫 게시 때 이모지 대신 한 단어 탭 아이콘을 받는다.
- **이미지 첨부 개선** — 붙여 넣거나 첨부한 이미지를 권한 확인 없이 Claude가 파일로 열 수 있는 곳에 저장한다.
- **응답성·사용량 조회 개선** — 터미널이 느릴 때 출력이 계속 밀리지 않는다. 한 기기 안의 세션들은 최근 1분 안에 조회한 사용량을 함께 쓴다.
- **Claude in Chrome auto 모드** — 분류기가 승인한 호출은 사이트별 확인을 건너뛴다. 리다이렉트 뒤 `browser_batch`에서 "Permission denied"가 나던 문제를 고쳤다.
- **기타 동작 변경** — `/logout`이 토큰 폐기를 지원하는 gateway의 세션도 끝낸다. hosted 세션은 컨테이너가 재시작돼도 답하지 않은 권한 질문을 유지한다. 예약 routine은 편집 권한이 있는 artifact를 묻지 않고 갱신한다. 일회성 예약 routine 실행 안내는 없앴다.
- **[VSCode] 다수 수정** — 스크롤이 맨 아래로 끌려가던 문제, rewind·fork 뒤 권한 모드가 풀리던 문제, 실행 중인 세션의 이름을 바꾸면 되돌아가던 문제(2.1.269 회귀), 응답 중에 입력한 slash command가 일반 글로 전송되던 문제 등을 고쳤다. 맨 아래로 이동하는 동작을 끄는 `claudeCode.scrollToBottomOnSend` 설정이 추가됐고, agent map도 개선됐다.
- **[Claude Code on the web]·[Claude Tag] 수정** — routine 알림이 문장 중간에 잘리던 문제, 허용 도메인 목록이 길면 세션이 시작되지 않던 문제, AWS 연결을 거친 S3 업로드의 502 오류, Slack 스레드에서 바꾼 모델이 원래대로 돌아가던 문제, Claude가 두 번 답하던 문제를 고쳤다.
- **[Code Review] 수정** — 분석 일부가 빠지던 문제를 고쳤다. Claude 리뷰가 100건을 넘는 PR이 깨끗한 병합마다 전체 재리뷰를 받던 문제도 고쳤다.

## 이번 버전의 핵심 키워드
**"계정 연동과 복원 안정성"** — claude.ai 스킬·플러그인 동기화와 즉시 전송 키를 더하고, 망가진 기록 때문에 resume이 실패하던 경로와 비밀값이 노출되던 경로를 대거 막은 버전이다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- Claude apps gateway 로그인에 로그인한 계정 표시 추가: gateway가 계정을 알려 주면 자격 증명을 저장하기 전에 확인하며, `/status`에 표시된다
- 즉시 전송 키(ctrl+enter 또는 ctrl+x ctrl+s) 추가: 현재 턴을 중단하고 대기 중인 메시지를 모두 한 번에 보낸다. 보냈거나 대기 중인 메시지는 모델이 받을 때까지 회색으로 표시된다
- 설정된 `otelHeadersHelper`가 실패하면 시작 시 경고 추가. 텔레메트리를 아무 말 없이 내보내지 못하는 세션을 알아챌 수 있다
- claude.ai 계정에서 활성화한 스킬과 플러그인을 같은 계정으로 로그인한 터미널 세션에 동기화하는 기능 추가. `syncClaudeAiSkills: false` 또는 `syncClaudeAiPlugins: false`로 끌 수 있다
- `/plugin install <plugin> --marketplace <source>` 추가. 플러그인을 설치하기 전에 마켓플레이스 추가를 제안한다
- compaction 또는 resume 후 복원된 메모리 파일의 경과 시간 표시가 요청마다 바뀌어 프롬프트 캐시 미스가 나던 문제 수정
- `--forward-subagent-text` stream-json 및 SDK 출력에서 `context: fork` 스킬이 띄운 subagent의 메시지, 그리고 subagent나 다른 forked skill이 호출한 forked skill의 메시지가 빠지던 문제 수정
- 사용자 정의 `fileSuggestion` 명령을 쓰거나 `@.`/`@./`를 입력할 때 @-mention 파일 제안이 MCP 리소스 아래에 묻히던 문제 수정
- fullscreen 모드에서 백그라운드 작업 완료 알림이 도착한 위치가 아니라 긴 턴의 접힌 도구 행 아래에 놓이던 문제 수정. 이제 각 알림이 열린 행을 닫는다
- 마켓플레이스 이름이 저장소 이름과 같을 때, 가져오기에 실패하면 `claude plugin marketplace update`가 GitHub 마켓플레이스의 로컬 사본을 삭제하던 문제 수정
- 플러그인·마켓플레이스 메시지, 로그, `claude plugin marketplace list`에 git, ssh, 마켓플레이스 URL에 저장된 비밀번호나 토큰이 표시되던 문제 수정
- 재개한 클라우드 세션에서 대기 메시지가 질문을 대체한 뒤에도 답하지 않은 질문이 transcript에 열린 채 남던 문제 수정
- vim 모드에서 점 반복한 "!" 또는 빠르게 입력한 "i!"가 비어 있지 않은 프롬프트를 shell 모드로 바꾼 뒤 커서가 한 글자 오른쪽에 놓이던 문제 수정
- fullscreen 모드에서 큰 파일 diff 위로 스크롤할 때 몇 초 동안 멈추거나 화면이 비던 문제 수정
- 응답에 `` 같은 닫는 태그가 가끔 섞여 나오던 문제 수정
- 일부 git 주소에 대해 플러그인 메시지, 로그, VS Code 플러그인 대화상자가 잘못된 서버를 표시하던 문제 수정
- beta 요청 헤더가 거부될 때 API 오류 응답을 바꿔 쓰는 네트워크 gateway 뒤의 사용자에게 매 턴 `API Error: 400`이 나던 문제 수정
- Linux에서 셸이 zsh일 때 샌드박스 Bash 명령이 실패한 명령에 종료 코드 0을 보고하던 문제 수정
- 메모리 부족 상황에서 큰 파일 일부를 디코딩하지 못하면 Read 도구가 오류를 보고하지 않고 멈추던 문제 수정
- 저장된 기록에 잘못된 task-reminder 또는 @-file 첨부 항목이 있는 세션에서 `--resume`, resume 선택기 미리보기, 재개된 백그라운드 agent, transcript 화면이 실패하던 문제 수정
- transcript에 잘못된 메시지 항목이 있는 대화를 재개할 때 나던 크래시, 그리고 그런 대화가 위로 스크롤된 상태에서 새 메시지를 받을 때 fullscreen에서 나던 크래시 수정
- 저장된 transcript에 잘못된 메시지 content block이 있으면 세션이 재개되거나 시작되지 않던 문제 수정
- 20MB 출력 한도를 넘는 검색에서 Grep, Glob, @-file 제안이 멈추거나 메모리가 부족해지던 문제, 그리고 경고가 쏟아진 뒤 시스템 ripgrep이 오류 대신 "no matches"를 보고하던 문제 수정
- fork 또는 백그라운드 세션에서 세션의 file-history 백업을 완전히 복사하지 못했을 때 `/rewind`가 0으로 채워지거나 잘린 파일을 복원하던 문제 수정
- slash-command 드롭다운이 열린 상태에서 빠르게 입력하거나 키를 누르고 있으면 fullscreen 세션이 "Claude Code exited after an unrecoverable interface error"로 종료되던 문제 수정
- 파일 디스크립터가 바닥난 기기에서 stdin으로 들어온 명령이 실행되면 백그라운드 세션이 크래시 나고 worker를 재시작하던 문제 수정
- `~/.claude.json`의 `mcpNeedsAuthNoticed` 값이 잘못되었을 때 실행 시 크래시 나던 문제 수정
- 대화 시작 때 쓰던 내장 도구가 그 뒤 서버 측 플래그로 꺼졌을 때 `--resume`과 `--continue`가 대화의 이전 thinking을 버리던 문제 수정
- fullscreen `claude --resume` 세션 선택기에서 마우스로 선택한 텍스트가 클립보드로 복사되지 않던 문제 수정
- 플러그인을 `--plugin-dir` 또는 `--plugin-url` 아카이브에서 불러온 경우, 플러그인 reload 미리보기가 실행 중인 세션의 압축 해제된 플러그인 파일을 바꿔 버리던 문제 수정
- `--drain-wait-sec`을 쓰는 self-hosted runner가 SIGTERM drain 중에 끝난 턴의 최종 결과를 잃던 문제 수정. 이제 runner가 턴이 보고될 때까지 잠깐 기다린다
- 특정 `matcher`를 지정한 `SubagentStop` hook이 agent type이 비어 있는 모든 subagent가 멈출 때마다 실행되던 문제 수정
- 샌드박스 Bash 명령이 `hooks/` 또는 `config/`라는 이름의 프로젝트 디렉토리에 쓰지 못하던 문제 수정
- 세션이 다른 기기에서 재개되거나 scratchpad가 지워진 뒤 Artifact 업데이트가 "File not found"로 실패하던 문제 수정. 페이지의 마지막 게시 버전을 복원한다
- `/update-config`가 파일 권한 검사에 걸리지 않는 `Write(path)` 권한 규칙을 쓰던 문제 수정. 이제 `Edit(path)` 규칙을 쓴다
- 번들된 claude-api 스킬의 live-sources 표에 있던 죽은 문서 URL 4개(Pricing, Computer Use, Skills, CLI) 수정
- `__SYSTEM_PROMPT_DYNAMIC_BOUNDARY__` 줄이 들어간 `--system-prompt`의 프롬프트 캐싱 개선: SDK의 배열 형태처럼 그 줄 위의 텍스트를 전역으로 캐시한다
- Claude Desktop이 열리지 않을 때 `/desktop` 오류 개선: 이유와 다음에 할 일을 알려 준다
- Artifact 도구의 게시·읽기 결과 개선: 누가 페이지를 열 수 있는지, 소유자의 Share 메뉴에서 무엇을 할 수 있는지 알려 준다
- artifact 게시 결과 개선: 보낸 탭 아이콘 이름을 알려 주고, 페이지에 NUL 바이트가 있으면 경고하며, 오래된 게시 뒤 병합할 최신 페이지를 가져오다 일시적으로 실패하면 재시도한다
- 붙여 넣거나 첨부한 이미지 개선: Desktop과 VS Code를 포함해, Claude가 권한 확인 없이 파일로 열 수 있는 위치에 저장한다
- Artifact 도구 가이드 개선: 공유 artifact에 편집 권한을 받았다면 별도 사본을 게시하지 않고 그 자리에서 업데이트한다
- 플랜 사용량 조회 개선: 한 기기의 편집기 창과 비대화형 세션은 각자 사용량 endpoint를 호출하지 않고 최근 1분 안의 조회 결과를 함께 쓴다
- `ListPlugins` 도구 설명 개선: `/plugin`으로 로컬에 설치한 플러그인이 아니라 claude.ai 계정에서 활성화한 플러그인을 나열한다는 점을 Claude가 알게 한다
- 터미널이 느리거나 일시 정지됐을 때 응답성 개선: 터미널이 따라잡는 동안 출력이 더 밀리지 않는다
- 동기화된 account-skills 폴더 안 파일의 Write·Edit 결과 개선: 변경이 계정에 저장되지 않았다는 점과 저장 방법을 알려 준다
- Claude apps gateway 로그인의 `/logout`이 토큰 폐기를 알리는 gateway에서는 세션도 종료하도록 업데이트
- hosted 세션은 컨테이너가 재시작돼도 다시 묻지 않고, 답하지 않은 권한 질문을 그대로 유지하도록 변경
- Artifact 도구가 첫 게시 때 이모지 favicon 대신 한 단어 탭 아이콘을 요청하도록 변경
- auto 모드의 Claude in Chrome이 bypass 모드처럼 분류기가 승인한 호출에 대해 확장 프로그램의 사이트별 확인을 건너뛰도록 변경. 리다이렉트 뒤 `browser_batch` "Permission denied" 문제를 고친다
- npm 출처에서 설치한 플러그인을 `npm pack --ignore-scripts`로 가져오고 무결성을 검증하도록 변경. 패키지의 설치 스크립트가 더 이상 실행되지 않는다
- 예약 실행과 Run now routine 실행이 편집 권한이 있는 artifact에 데이터를 저장하고 페이지를 다시 게시할 때 묻지 않도록 변경. 공개 artifact, 첫 게시, 삭제는 여전히 묻는다
- 지난 세션 이후 일회성 예약 routine이 실행됐다고 알려 주던 시작 알림 제거
- [VSCode] Memory 대화상자 안에서 저장된 메모리를 보고, 편집하고, 삭제하는 기능 추가
- [VSCode] 텍스트 입력 없이 첨부 이미지만 보내는 기능 추가
- [VSCode] 서버 목록을 불러오지 못하면 MCP 서버 대화상자에 Retry 링크 추가
- [VSCode] 제안된 변경 diff 탭에서 각 변경 아래에 수락·거절 버튼 추가. 편집을 변경 단위로 검토할 수 있다
- [VSCode] 권한 카드가 대기 중이고 내용이 계속 들어올 때 transcript가 아래로 조금씩 밀려 내려가던 문제 수정
- [VSCode] rewind·fork한 대화가 원래 대화에서 고른 권한 모드를 유지하지 않던 문제 수정
- [VSCode] `environmentVariables` 설정에 빈 `CLAUDE_CONFIG_DIR` 항목이 있으면 Claude Code가 파일을 workspace에 두던 문제 수정
- [VSCode] 링크에 쓸 수 없는 플러그인 이름과 마켓플레이스 주소에 대해 플러그인 설치 링크가 Manage plugins 대화상자를 열던 문제 수정
- [VSCode] Claude Code가 실패로 보고한 끄기 이후에도 Remote Control이 연결된 상태로 표시되던 문제 수정. 이제 꺼짐으로 표시한다
- [VSCode] 전송 시 맨 아래로 스크롤하는 도중 답장이 도착하기 시작하면 답장 앞에서 스크롤이 멈추던 문제 수정
- [VSCode] 세션을 다시 열었을 때 크래시로 끝나지 못한 agent를 agent map이 failed가 아니라 stopped로 표시하던 문제 수정
- [VSCode] 백그라운드 작업이 실행 중인 상태로 크래시가 난 뒤 reload하면 "Continuing the step" 알림이 나오지 않고 continue 한도가 초기화되던 문제 수정
- [VSCode] 세션 목록이 마지막 메시지를 보낸 시각이 아니라 창 reload 등으로 세션을 마지막으로 다시 연 시각을 표시하던 문제 수정
- [VSCode] Claude가 작업 중일 때 보낸 메시지 바로 다음 메시지에서 "Fork conversation from here"가 실패하던 문제 수정
- [VSCode] Claude가 작업 중일 때 보낸 메시지가 있는 세션을 다시 열면 프롬프트 캐시 시계가 실제보다 적은 분을 표시하던 문제 수정
- [VSCode] Claude가 도구를 실행하는 동안 끝난 백그라운드 agent의 완료 알림과 agent map 결과가 창 reload 뒤 사라지던 문제 수정
- [VSCode] 확장 프로그램이 몇 초 동안 응답하지 않은 뒤, git-ignored 파일에서 선택한 텍스트가 Claude에게 전송될 수 있던 드문 경우 수정
- [VSCode] 실행 중인 세션 이름을 바꾸면 자동 생성된 이름으로 되돌아가던 문제 수정 (2.1.269 회귀)
- [VSCode] Claude가 응답하는 동안 입력한 slash command가 응답이 끝난 뒤 실행되지 않고 텍스트로 모델에 전송되던 문제 수정
- [VSCode] High Contrast Light 테마에서 plan 미리보기와 Hooks·Permission rules 대화상자의 코드가 읽기 어렵던 문제 수정
- [VSCode] Remote Control이 연결 중일 때 `/remote-control`이 무시되던 문제 수정. 다시 실행하면 즉시 Remote Control을 끈다
- [VSCode] 위로 스크롤한 뒤 답장이 스트리밍되는 동안 대화가 맨 아래로 끌어당기던 문제 수정. 전송 시 이동을 끄는 `claudeCode.scrollToBottomOnSend` 설정 추가
- [VSCode] Manage plugins 대화상자가 마켓플레이스 URL에 입력된 비밀번호나 토큰을 표시하던 문제 수정
- [VSCode] agent map 개선: pill이 실행 중인 agent 수를 세고 실패 후 빨간색으로 바뀌며, map을 스크롤해도 main agent가 보이고, agent가 상태 다음 종료 시각 순으로 정렬된다
- [VSCode] Preferred Location이 Sidebar로 설정된 경우, Claude 편집기 탭의 New session이 항상 다른 탭을 열지 않고 사이드바에서 열리도록 변경
- [VSCode] Claude가 작업 중일 때 보낸 메시지가 Claude가 처리를 시작할 때까지 대화 맨 아래에서 대기하도록 변경
- [Claude Code on the web] routine 링크가 더 이상 열리지 않을 때 보이는 페이지에, routine 목록으로 돌아가는 링크 옆에 "New routine" 버튼 추가
- [Claude Code on the web] routine "paused"·"on hold" 알림이 문장 중간에 잘리던 문제 수정. 구독 일시 정지 알림은 routine을 직접 다시 켜라고 안내한다
- [Claude Code on the web] 허용 도메인 목록이 매우 긴 클라우드 환경이 저장은 되지만 모든 세션 시작에 실패하던 문제 수정. 이제 저장 단계에서 실패하고 얼마나 줄여야 하는지 알려 준다
- [Claude Code on the web] 개인 계정의 클라우드 세션이 GitHub 접근을 거부당했을 때 Claude의 안내 수정: 관리자 설정 페이지 대신 claude.ai/connect-github로 연결한다
- [Claude Code on the web] Claude가 만들지 않은 routine을 편집, 삭제, 실행해 달라는 요청에 대한 안내 개선: 직접 할 수 있도록 routine 페이지 링크를 준다
- [Claude Tag] Claude Tag 설정에서 access bundle 적용 조건 추가: Owner가 bundle을 멤버 전용 채널뿐 아니라 게스트가 있는 채널이나 Slack Connect 채널에도 적용하도록 허용할 수 있다
- [Claude Tag] Claude Tag 관리자 설정의 access bundle Credentials 탭에 Amazon CloudWatch, CloudWatch Logs, Amazon SNS, Google Cloud Monitoring, Cloud Logging 프리셋 추가
- [Claude Tag] US3, AP1, AP2, US1-FED 사이트용 Datadog 프리셋 추가. 새 Datadog 연결은 Datadog의 읽기·조회 API 경로로 제한된다
- [Claude Tag] 최신 AWS CLI·SDK 버전에서 AWS 연결을 통해 보낸 S3 업로드가 502 오류로 실패하던 문제 수정
- [Claude Tag] Claude가 routine이나 스레드에서 채널에 계속 글을 올리는 중인데도 채널을 비활성으로 보고 태그 없는 메시지를 건너뛰던 문제 수정
- [Claude Tag] 스레드 뒤의 세션을 새로 고치거나 재시작한 뒤 스레드의 "Claude [task]" 표시 이름이 "Claude"로 되돌아가던 문제 수정
- [Claude Tag] Slack 스레드에서 바꾼 모델이 해당 스레드 세션을 재시작하거나 새로 고친 뒤 채널 기본값으로 조용히 되돌아가던 문제 수정
- [Claude Tag] 다른 앱이나 봇이 최상위 채널 메시지에서 Claude를 @mention하면 Claude가 가끔 두 번 답하던 문제 수정
- [Claude Tag] 여러 workspace에 공유된 Enterprise Grid 채널에서 Claude의 알림 개선: 아직 설정된 workspace가 없을 때, 또는 왜 조직 기본값만 적용되는지 알려 준다
- [Code Review] 리뷰 agent 중 하나가 예상과 다른 형식으로 결과를 돌려주면 리뷰 분석 일부가 가끔 빠지던 문제 수정
- [Code Review] Claude 리뷰가 100건을 넘는 pull request가 base 브랜치에서 깨끗하게 병합될 때마다, 가벼운 병합 중심 리뷰 대신 전체 재리뷰를 받던 문제 수정
