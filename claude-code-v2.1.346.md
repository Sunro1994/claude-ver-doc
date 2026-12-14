# Claude Code v2.1.346

> 배포일: 2026-12-12
> 작성일: 2026-12-14

---

# 요약본

## 신기능 (9건)
- **`sandbox.allowNewRepositories` (macOS)** — 이 설정을 켜면 샌드박스 안의 명령이 프로젝트 안에서 git 저장소를 clone 하거나 새로 만들 수 있다.
- **플러그인 제거 경고** — `claude plugin uninstall` 과 `/plugin` 이 플러그인의 저장된 옵션이나 시크릿이 지워지지 않았을 수 있으면 경고한다. 다음에 할 일도 함께 알려준다.
- **`OTEL_LOG_SYSTEM_PROMPTS`** — 사용자 지정 시스템 프롬프트와 덧붙인 시스템 프롬프트를 OpenTelemetry trace span 에 기록한다. 터미널·SDK 세션에 적용된다. 기본값은 꺼짐이다.
- **OpenTelemetry span 항목 추가** — `error.type`, 요청 설정, 도구 이름을 span 에 넣는다.
  - 실패한 턴은 이제 status 가 error 로 기록된다. 이 값을 세는 대시보드와 알림을 점검해야 한다.
- **`cc_entrypoint`** — LLM 게이트웨이를 거치는 요청의 `metadata.user_id` 에 사용 중인 Claude Code 앱 이름을 넣는다. `CLAUDE_CODE_ATTRIBUTION_HEADER=0` 으로 끌 수 있다.
- **Self-hosted runner 시크릿 만료 경고** — 환경 시크릿 만료 30일 전부터 매일 로그에 경고를 남긴다. 만료 시각을 담은 지표도 추가했다.
- **Self-hosted runner 대기 시간 지표** — runner 를 기다린 시간인 `claude_code_self_hosted_runner_session_queue_wait_seconds` 를 각 runner 의 `/metrics` 에 추가했다.
- **Self-hosted runner git 인증 안내** — git 인증 정보가 없어 세션을 시작하지 못하면 해결 방법을 로그에 남긴다.
- **[VSCode] MCP 링크·폼 지원** — 로그인 페이지처럼 링크를 열어 달라고 요청하는 MCP 서버를 지원한다. 패널의 예전 화면에서도 MCP 폼을 쓸 수 있다.

## 개선/수정 (21건)
- **대화 흐름과 압축** — `/compact` 나 `!` 명령에서 Esc 를 누르거나 명령 지점으로 `/rewind` 한 뒤 다음 메시지가 무시되던 문제를 고쳤다. `/rewind` 의 "Summarize from here" 가 대화를 일부 잃던 문제, 큰 `CLAUDE.md` 가 바뀐 뒤 "Prompt is too long" 으로 실패하던 문제, 요약 끝이 잘리던 문제도 고쳤다.
- **백그라운드·클라우드 세션 안정화** — `claude agents` 에서 세션을 지울 때 다른 세션이 쓰는 worktree 까지 지우던 문제를 고쳤다. Stop 뒤에 예전 메시지가 다시 실행되던 문제, Stop 으로 스스로 속도를 정하는 `/loop` 가 멈추지 않던 문제도 고쳤다.
- **서브에이전트와 긴 명령** — 서브에이전트가 Monitor 를 시작한 뒤 결과 없이 끝나거나 재개될 때 작업을 잃던 문제를 고쳤다. `claude -p`·Agent SDK·클라우드 세션에서 10분을 넘는 `timeout` 명령이 일찍 멈추던 문제도 고쳤다.
- **편집 내용 보존** — 일부 줄만 언급했을 때 Claude 가 사용자의 수정을 되돌리던 문제를 고쳤다. 터미널에서 Yes 를 누르면 VS Code diff 에서 고친 내용이 사라지던 문제, 다른 에이전트가 끝나면 승인 대기 중인 편집이 거절되던 문제도 고쳤다.
- **파일 찾기·읽기** — `@` 목록이 영어가 아닌 문자·기호·공백이 든 이름에서 엉뚱한 파일을 붙이던 문제를 고쳤다. Grep 이 CRLF 파일의 줄 끝 일치를 놓치던 문제, 너무 큰 Jupyter notebook 을 부분적으로 읽지 못하던 문제도 고쳤다.
- **명령·훅 동작** — `/` 메뉴에서 `/login` 같은 내장 명령을 고르면 같은 이름의 스킬이 실행되던 문제를 고쳤다. `UserPromptSubmit` 훅 도중 `/plan`·`/goal` 이 두 번 실행되던 문제도 고쳤다. `/cd` 뒤 `AGENTS.md` 를 불러오지 못하던 문제, `InstructionsLoaded` 훅 누락, `context: fork` 스킬의 결과 보고 오류도 고쳤다.
- **인증·게이트웨이** — 다른 이유로 거절된 요청에도 `/login` 을 안내하던 문제를 고쳤다. 게이트웨이 뒤에서 세션을 재개할 때 thinking 과 프롬프트 캐시를 잃던 문제도 고쳤다. 조직의 effort 상한이 적용되지 않던 문제, `ANTHROPIC_AUTH_TOKEN` 이 시작 시 과금 요청을 한 번 더 보내던 문제, `claude plugin eval` 이 사용자가 거절한 API 키를 쓰던 문제도 고쳤다.
- **macOS 키체인** — 키체인이 느릴 때 시작 시 "Not logged in" 이 뜨던 문제를 고쳤다. 원격 MCP 서버가 다시 로그인을 요구하던 문제, 비밀번호 입력 뒤 키체인이 다시 잠기던 문제도 고쳤다.
- **MCP 처리** — `tools.listChanged` 를 선언하지 않은 서버의 도구 변경을 재연결 전까지 보지 못하던 문제를 고쳤다. `claude mcp get` 은 이제 시크릿 값을 `[REDACTED]` 로 가린다. 백그라운드 MCP 도구의 50,000자 넘는 결과는 파일로 저장한다. 폼이 대기 중일 때 커서가 튀던 문제도 고쳤다.
- **샌드박스 변경** — macOS·Linux 샌드박스는 Claude Code 프로그램 자체를 읽기 전용으로 둔다. Linux 는 시스템의 `bwrap`·`socat` 을 우선 쓴다(breaking). `sysctl` 실패, 숨은 `~/.ssh` 등에 쓴 내용이 조용히 사라지던 문제, symlink 키로 하는 Git SSH 실패, `cp`·`sed` 의 불필요한 권한 요청을 고쳤다.
- **클라우드 제공자 호환** — Vertex AI 에서 모르는 모델 ID 로 웹 검색이 400 오류를 내던 문제를 고쳤다. Bedrock 이 `eager_input_streaming` 을 거절할 때 실패하던 문제도 고쳤다. AWS GovCloud Bedrock 은 긴 파일 쓰기를 실시간으로 보여준다.
- **플러그인 마켓플레이스·검증** — Bitbucket SSH 마켓플레이스 실패를 고쳤다. Anthropic 웹 주소를 마켓플레이스로 추가할 때 공식 마켓플레이스를 안내한다. `claude plugin validate` 는 `bin/` 파일을 경고가 아닌 참고로 보고한다.
- **종료 코드 정리** — `claude -p` 는 스킬·사용자 명령이 프롬프트를 만들지 못하면 1로 끝난다. `claude purge` 는 읽지 못한 폴더를 보여주고 1로 끝난다. npm 12 가 설치 스크립트를 건너뛰면 해결 명령을 안내하고 126으로 끝난다.
- **auto mode 훅 스크립트 검사** — `PreToolUse`·`PermissionRequest` 훅이 실행하는 스크립트를 Claude 가 고치면 auto mode 가 검사한다.
- **세션·명령 기타 수정** — `claude agents` 의 중복 표시를 고쳤고 오래된 세션에 `claude respawn` 을 안내한다. `/desktop` 실패, `/btw` 포크 시 질문 중복, 압축 뒤 Ultracode 를 꺼도 workflow 가 시작되던 문제, shallow clone 에서 `/code-review` 오보도 고쳤다.
- **전체화면·UI** — 선택 중 스크롤하거나 창을 줄이면 복사 텍스트가 빠지거나 중복되던 문제를 고쳤다. mod 의 떠 있는 상자가 경고를 가리던 문제, 클릭 위치가 어긋나던 문제도 고쳤다.
- **Remote Control** — 앱이 같은 대화를 다시 열 때 터미널 입력을 잃던 문제를 고쳤다. 로그인 만료 뒤 알림마다 실패하는 턴이 시작되던 문제도 고쳤다.
- **Windows 수정·개선** — PowerShell 5.1 파이프 스크립트가 첫 명령을 잃던 문제, 예전 Windows Terminal 의 마우스 hover 문제를 고쳤다. 터미널과 VS Code 의 MCP 서버가 서로 보이지 않던 문제도 고쳤다. PowerShell 명령 시작도 빨라졌다(`CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1` 로 끔).
- **클라우드 세션·검색 개선** — 네트워크 설정이 사이트를 막으면 허용된 공식 출처를 쓰거나 허용을 요청한다. macOS 의 내장 `rg` 는 `~/Library/Containers`·`~/Library/Group Containers` 를 건너뛰어 권한 팝업을 줄인다.
- **Self-hosted runner 수정** — 보존 디스크에서 재개한 세션이 동료의 작업을 되돌리던 문제를 대부분 고쳤다. setup·Stop 훅이 동시에 두 번 실행되던 문제도 고쳤다.
- **[VSCode] 수정·개선** — 동시 입력 시 편집 누락, 확장 재시작 시 미전송 텍스트 손실, 세션 목록 누락, `/review`·`/new` 충돌, Rewind 오작동, Cursor 서명 차단, CJK 2글자 검색, 밑줄 깨진 링크 등을 고쳤다. git 이 느려도 채팅이 빨리 열린다. 사용량 막대는 claude.ai 와 같은 비율에서 경고한다.

## 이번 버전의 핵심 키워드
**"관측성 확장과 안정성 대정비"** — OpenTelemetry 기록을 넓히고 샌드박스를 조였다. 대화·편집·세션 전반에서 데이터가 사라지던 문제를 대거 고쳤다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- macOS 에 `sandbox.allowNewRepositories` 추가: 켜면 샌드박스 안의 명령이 프로젝트 안에서 git 저장소를 clone 하거나 만들 수 있다
- 플러그인의 저장된 옵션이나 시크릿이 삭제되지 않았을 수 있을 때 `claude plugin uninstall` 과 `/plugin` 에 경고와 다음 조치 안내 추가
- `OTEL_LOG_SYSTEM_PROMPTS` 추가: 터미널과 SDK 세션에서 사용자 지정·덧붙인 시스템 프롬프트를 OpenTelemetry trace span 에 기록한다. 기본값은 꺼짐
- OpenTelemetry span 에 `error.type`, 요청 설정, 도구 이름 추가. 실패한 턴은 이제 status 가 error 이므로 이를 세는 대시보드와 알림을 확인할 것
- LLM 게이트웨이를 거치는 요청의 `metadata.user_id` 에 사용 중인 Claude Code 앱 이름인 `cc_entrypoint` 추가. `CLAUDE_CODE_ATTRIBUTION_HEADER=0` 이면 빠진다
- `/compact` 나 `!` 명령에서 Esc 를 누르거나 명령 지점으로 `/rewind` 한 뒤 Claude 가 다음 메시지를 자주 무시하던 문제 수정
- `/rewind` 의 "Summarize from here" 에서 이전 요약보다 앞선 메시지를 고르면 대화 일부를 잃던 문제 수정
- 큰 `CLAUDE.md` 가 바뀐 뒤 긴 대화가 "Prompt is too long" 으로 실패하던 문제와, 모델이 출력 한도에 닿으면 요약 끝이 잘리던 문제 수정
- `claude agents` 에서 백그라운드 세션을 삭제할 때 다른 세션이 쓰는 worktree 까지 커밋하지 않은 변경과 함께 삭제하던 문제 수정
- 클라우드·self-hosted 세션에서 Stop 을 누른 뒤 예전 메시지가 다시 실행되던 문제와, Stop 이 스스로 속도를 정하는 `/loop` 를 끝내지 못하던 문제 수정
- 서브에이전트가 Monitor 를 시작한 뒤 결과 없이 일찍 끝나던 문제와, 재개될 때 작업을 잃던 문제 수정
- `claude -p`, Agent SDK, 클라우드 세션에서 10분을 넘는 `timeout` 명령이 일찍 멈추던 문제 수정
- Claude 가 작성한 파일의 일부 줄만 언급했을 때 Claude 가 사용자의 수정을 되돌리던 문제 수정
- 터미널에서 Yes 를 누르면 VS Code diff 에서 고친 내용이 사라지던 문제와, 다른 에이전트가 끝나면 승인 대기 중인 편집이 거절되던 문제 수정
- 영어가 아닌 문자·기호·공백이 든 일부 이름에서 `@` 목록이 엉뚱한 파일을 붙이거나 아무것도 붙이지 않던 문제 수정
- Windows (CRLF) 줄바꿈 파일에서 Grep 이 줄 끝의 일치를 놓치던 문제 수정
- 통째로 읽기엔 너무 큰 Jupyter notebook 의 일부를 Claude 가 읽지 못하던 문제 수정
- `/` 메뉴에서 `/login` 같은 내장 명령을 고르면 같은 이름의 스킬이 실행되던 문제 수정
- 새 메시지가 `UserPromptSubmit` 훅을 끊을 때 `/plan`, `/goal` 같은 내장 명령이 두 번 실행되던 문제 수정
- `/cd` 로 폴더에 들어간 뒤 Claude 가 그 폴더의 `AGENTS.md` 를 받지 못하던 문제와, Claude 가 하위 폴더의 파일을 읽을 때 그 폴더의 `AGENTS.md` 에 대해 `InstructionsLoaded` 훅이 실행되지 않던 문제 수정
- `context: fork` 스킬이 에이전트가 `maxTurns` 에 닿았을 때나, 에이전트가 로드되지 않아 `general-purpose` 가 실행됐을 때 성공만 보고하던 문제 수정
- 차단된 IP 주소 등 다른 이유로 API 가 요청을 거절할 때 Claude Code 가 `/login` 을 실행하라고 안내하던 문제 수정
- 모델 이름을 자체적으로 쓰는 게이트웨이 뒤에서 대화를 재개할 때 이전 thinking 과 프롬프트 캐시를 잃던 문제 수정
- MCP 서버가 `tools.listChanged` 를 선언하지 않으면 재연결 전까지 Claude 가 그 서버의 도구 변경을 보지 못하던 문제 수정
- `CLAUDE_CODE_EFFORT_LEVEL` 이 `auto` 나 `unset` 이거나 effort 가 숫자일 때 조직의 effort 상한 `low`·`medium` 이 적용되지 않던 문제 수정
- 압축된 대화에서 Ultracode 를 끈 뒤에도 Claude 가 workflow 를 시작하던 문제 수정
- shallow clone 의 브랜치에 대한 `/code-review` 가 그 브랜치가 만들지 않은 변경을 보고하던 문제 수정
- 터미널의 `claude plugin eval` 이 claude.ai 로그인 대신 사용자가 거절한 `ANTHROPIC_API_KEY` 를 쓰던 문제 수정
- 게이트웨이 모드 밖에서 `ANTHROPIC_AUTH_TOKEN` 에 Claude apps 게이트웨이 토큰이 있으면 시작 시 과금 요청이 하나 더 나가던 문제 수정. 이런 세션의 지출 경고는 이제 첫 응답을 기다린다
- 첫 메시지 전에 `/desktop` 을 실행하면 실패하던 문제 수정
- `/btw` 곁가지 질문을 `f` 로 포크하면 질문을 두 번 하던 문제 수정
- 스킬, 에이전트, 명령, `--plugin-dir` 폴더의 파일을 읽기만 하는데도 `cp`, `sed` 가 편집 권한을 요청하던 문제 수정
- `claude agents` 가 재개된 백그라운드 세션을 두 번 표시하던 문제와, 오래된 세션 오류가 재시작 명령 `claude respawn` 을 알려주지 않던 문제 수정
- `claude purge` 가 transcript 폴더를 읽지 못해도 성공을 보고하던 문제 수정. 이제 해당 폴더를 나열하고 status 1 로 끝난다
- 전체화면 모드에서 선택 중 가장자리를 넘어 스크롤·드래그하거나 창을 줄이면 복사한 텍스트에서 줄이 빠지거나 반복되던 문제 수정
- MCP 서버의 폼이 대기 중일 때 입력 중 커서가 프롬프트 밖으로 튀던 문제 수정
- mod 의 떠 있는 상자가 경고와 대기 메시지를 가리던 문제와, mod 가 클릭 가능한 요소를 보여줄 때 VS Code 터미널의 전체화면에서 클릭이 엉뚱한 줄에 들어가던 문제 수정
- Claude Code 가 모델 ID 를 인식하지 못할 때 Vertex AI 에서 웹 검색이 400 오류로 실패하던 문제 수정
- 엔드포인트가 `eager_input_streaming` 필드를 거절하면 Bedrock 에서 도구가 포함된 요청이 실패하던 문제 수정
- `bitbucket.org` 와 `ssh.bitbucket.org` 중 하나만 신뢰하는 컴퓨터에서 Bitbucket 플러그인 마켓플레이스가 SSH 로 실패하던 문제 수정
- Anthropic 웹 주소를 플러그인 마켓플레이스로 추가할 때의 오류 수정. 이제 대신 추가할 공식 마켓플레이스를 알려준다 (anthropics/claude-code#64795)
- 키에 `allowRead` 를 줬는데도 `~/.ssh` 나 그 파일이 symlink 이거나 `allowRead` 에 `~` 도 있으면 샌드박스에서 Git over SSH 가 실패하던 문제 수정
- macOS: 키체인이 느릴 때 시작 시 "Not logged in" 이 뜨고 원격 MCP 서버가 다시 로그인을 요구하던 문제와, 비밀번호 입력 뒤 키체인이 다시 잠기던 문제 수정
- macOS: `hw.ncpu` 처럼 샌드박스가 허용하는 값에서도 `sysctl` 이 실패하던 문제 수정. 거절되는 값은 이제 오류 없이 출력에서 빠진다
- Linux: 샌드박스 명령이 숨은 `~/.ssh`, `~/.aws`, `~/.okta` 에 쓴 내용을 조용히 잃던 문제 수정. 이제 대부분 오류와 함께 실패한다
- Remote Control: Claude 앱이 같은 대화를 다시 열 때 터미널에 입력한 메시지를 잃던 문제 수정
- Remote Control: 터미널과 `claude -p` 세션에서 저장된 로그인이 만료된 뒤 알림마다 실패하는 턴이 시작되던 문제 수정
- Windows: Windows PowerShell 5.1 에서 Claude 가 다른 프로그램으로 파이프하는 스크립트가 첫 명령을 잃던 문제와, 예전 Windows Terminal 의 전체화면에서 마우스 hover 문제 수정
- Windows: 터미널에서 추가한 MCP 서버가 같은 폴더의 VS Code 에서 보이지 않던 문제와 그 반대 경우 수정
- npm 12 설치 개선: npm 이 Claude Code 설치 스크립트를 건너뛰면 오류가 해결 명령을 알려주고 `claude` 가 status 126 으로 끝난다
- 클라우드 세션 개선: 네트워크 설정이 사이트를 막으면 Claude 가 같은 용도의 허용된 공식 출처를 쓰거나 사이트 허용을 요청한다
- macOS: 홈 폴더 검색에서 "다른 앱의 데이터 접근" 팝업이 줄도록 개선. Claude 내장 `rg` 가 `~/Library/Containers` 와 `~/Library/Group Containers` 를 건너뛴다
- Windows: Bedrock, Vertex, Foundry 에서와 telemetry 가 꺼졌을 때 PowerShell 명령이 더 빨리 시작하도록 개선. `CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1` 로 끈다
- auto mode 가 `PreToolUse`·`PermissionRequest` 훅이 실행하는 스크립트에 대한 Claude 의 편집을 검사하도록 변경
- text 나 JSON 출력의 `claude -p` 가 스킬·사용자 명령이 프롬프트를 만들지 못하면(셸 명령 실패 등) 0 이 아닌 status 1 로 끝나도록 변경
- `claude mcp get` 이 `Authorization` 토큰 같은 시크릿 헤더·환경 변수 값을 숨기도록 변경. 이를 읽는 스크립트는 `[REDACTED]` 를 받는다
- 백그라운드 MCP 도구의 50,000자 넘는 결과를 파일로 저장해 컨텍스트를 덜 쓰도록 변경. 도구는 `anthropic/maxResultSizeChars` 로 한도를 올릴 수 있다
- macOS·Linux 샌드박스가 Claude Code 프로그램 자체를 읽기 전용으로 두도록 변경. 프로젝트가 Claude Code 나 Agent SDK 를 설치한다면 샌드박스 밖에서 `npm ci` 를 실행하거나 그 패키지를 업데이트할 것
- `OTEL_LOG_TOOL_DETAILS` 가 모델에 제공된 도구 이름도 OpenTelemetry trace span 에 넣도록 변경
- `claude plugin validate` 가 플러그인 `bin/` 폴더의 파일을 경고가 아닌 참고로 보고하도록 변경. `--strict` 가 더 이상 이것 때문에 실패하지 않는다
- `ANTHROPIC_BEDROCK_BASE_URL` 이 호스트를 지정하는 AWS GovCloud 의 Bedrock 에서 긴 파일 쓰기를 진행 중에 보여주도록 변경. `CLAUDE_CODE_ENABLE_FINE_GRAINED_TOOL_STREAMING=0` 으로 끈다
- Linux: (breaking) 샌드박스가 `PATH` 에 다른 것이 먼저 있어도 시스템의 `bwrap` 과 `socat` 을 실행하도록 변경. 관리형 설정 `sandbox.bwrapPath` 와 `sandbox.socatPath` 로 다른 것을 고른다
- Self-hosted runner: 환경 시크릿 만료 30일 전부터 매일 로그 경고와 만료 시각 지표 추가
- Self-hosted runner: 세션이 runner 를 기다린 시간인 `claude_code_self_hosted_runner_session_queue_wait_seconds` 를 각 runner 의 `/metrics` 에 추가
- Self-hosted runner: git 인증 정보가 없어 세션을 시작하지 못할 때 할 일을 알려주는 로그 줄 추가
- Self-hosted runner: 보존 디스크에서 재개한 세션이 동료의 작업을 되돌리던 문제 대부분 수정. 브랜치가 추가한 파일이 다르거나 git filter 를 쓰면 원래 브랜치에서 다시 시작한다
- Self-hosted runner: 사용자 설정은 background, 프로젝트 설정은 foreground 로 같은 setup·Stop 훅을 지정했을 때 동시에 두 번 실행되던 문제 수정
- [VSCode] 로그인 페이지처럼 링크를 열어 달라고 요청하는 MCP 서버와, 패널 예전 화면에서의 MCP 폼 지원 추가
- [VSCode] 파일에 동시에 입력할 때 Claude 의 편집이 열린 파일에서 빠지거나 다음 저장 때 사라지던 문제 수정
- [VSCode] VS Code 가 확장을 재시작할 때 Claude 탭의 보내지 않은 텍스트를 잃던 문제 수정
- [VSCode] 프롬프트가 `<task>` 같은 태그로 시작하고 제목이 만들어지지 않은 채팅이 세션 목록에서 빠지고 새로고침 뒤 빈 화면이 되던 문제 수정
- [VSCode] 접힌 권한 프롬프트의 화살표를 더블클릭하면 답변 하나가 눌리던 문제 수정
- [VSCode] `/review` 나 `/new` 를 입력하면 같은 이름의 사용자 명령 대신 내장 명령이 실행되던 문제 수정
- [VSCode] Claude 가 작업 중일 때 보낸 메시지에서 포크한 세션에서 Rewind code 가 원래 세션만 편집한 파일을 삭제하거나 되돌리던 문제 수정
- [VSCode] 같은 저장소의 두 창에서 그룹을 바꾸면 세션 그룹이 사라지던 문제 수정
- [VSCode] 서명 검증이 켜진 Cursor 에서 확장이 변조된 것으로 차단되던 문제 수정
- [VSCode] 파일을 닫은 뒤에도 선택한 줄이 Claude Code 터미널의 다음 메시지에 붙어 있던 문제 수정 (anthropics/claude-code#58886)
- [VSCode] `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` 이 설정되면 음성 받아쓰기가 꺼지던 문제와, 힌디어·벵골어·타밀어 등의 키보드에서 단축키가 동작하지 않던 문제 수정
- [VSCode] 세션 검색이 메시지 안의 두 글자 중국어·일본어·한국어 단어를 찾지 못하던 문제 수정
- [VSCode] Claude 응답 속 `__init__.py` 같은 파일 링크가 밑줄을 잃던 문제 수정
- [VSCode] git 시작이 느릴 때 채팅이 열리는 속도 개선
- [VSCode] 창 새로고침으로 끊긴 턴이 Manual 대신 보냈을 때의 모드로 이어지도록 변경
- [VSCode] 사용량 막대가 claude.ai 와 같은 비율에서 경고하도록 변경
