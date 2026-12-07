# Claude Code v2.1.260

> 배포일: 2026-09-04
> 작성일: 2026-12-07

---

# 요약본

## 신기능 (8건)
- **diff 패널** — 전체 화면 모드에서 대화 옆에 diff 패널이 열린다. Claude가 파일을 고치는 동안 커밋하지 않은 변경 사항을 바로 보여 준다. `/diff` 로 켜고 끈다.
- **프롬프트 캐시 미스 원인 표시** — 프롬프트 캐시는 앞서 보낸 입력을 재사용해 비용과 시간을 줄이는 기능이다. 캐시가 빗나가면 `/cost` 와 상태 줄의 `prompt_cache` 필드에 가능성이 높은 원인을 보여 준다.
  - 예: 도구 정의나 시스템 프롬프트가 바뀜, 유휴 시간이 TTL(캐시 유지 시간)을 넘김.
- **headless 세션에 `/reload-plugins` 추가** — 화면 없이 도는 세션에서도 쓸 수 있다. Claude Code Desktop과 SDK 명령 목록에 나타난다.
- **`/advisor` 텍스트 명령** — `/advisor`, `/advisor <model>`, `/advisor off` 를 지원한다. 데스크톱 앱, Remote Control, headless(`-p`/Agent SDK) 세션에서 쓸 수 있다.
- **`oidc.scope_on_refresh` 옵션** — Claude apps gateway용 설정이다. 일부 로그인 제공자(IdP)는 토큰을 갱신할 때 `openid` 를 다시 요청해야만 id_token을 준다. 이런 IdP에 대응한다.
- **gateway의 새 Desktop 정책 키 지원** — `desktop` 정책 블록에서 `userPluginMarketplacesEnabled`, `userPluginUploadsEnabled` 같은 최신 Claude Desktop 키를 지원한다.
- **[VSCode] 노력 수준 표시** — 하단 모델 표시 칩에 선택한 effort(추론 노력 수준)를 보여 준다. 모델을 바꾼 뒤 이전 노력 수준이 남던 문제를 고쳤고, 칩 크기를 예전의 작은 크기로 되돌렸다.
- **[VSCode] 세션 상태 필터 추가** — 세션 목록 상태 필터에 Open과 Closed를 추가했다.

## 개선/수정 (58건)
- **괄호가 든 경로의 권한 규칙** — 경로에 괄호가 있는 `Edit`/`Write`/`Read` 규칙이 무효로 버려지거나 Bash 샌드박스에서 무시되던 문제를 고쳤다. 이 때문에 "읽기 전용" 폴더에 쓰기가 가능했다.
- **잘못된 패턴 규칙 하나로 전체 편집 실패** — 닫히지 않은 `[` 처럼 해석할 수 없는 패턴이 하나만 있어도 모든 파일 편집이 `Invalid regular expression` 으로 실패했다. 이제 그런 deny(차단) 규칙은 적힌 글자 그대로의 경로를 막는다.
- **zsh 명령 치환 우회 차단** — `REPORTTIME`, `REPORTMEMORY`, `DIRSTACKSIZE` 변수 대입 안에 명령 치환을 숨긴 zsh 명령이 자동 승인되던 문제를 고쳤다. 이제 승인을 요청한다.
- **Bedrock 사내 인증서 오류** — 회사 루트 인증서가 OS 인증서 저장소에만 있을 때 Bedrock 모델 조회, 토큰 계산, AWS SSO/STS 자격 증명 호출이 "unable to get local issuer certificate" 로 실패하던 문제를 고쳤다.
- **macOS `permissions.blockReadsOutsideWorkingDirectories`** — 이 설정이 샌드박스 안의 git에서 사용자 git 설정을 가리고, worktree로 격리된 서브에이전트의 자기 체크아웃까지 가리던 문제를 고쳤다.
- **Enterprise/Team 관리 설정 미적용** — 이전 `/login` 에서 남은 API 키가 있으면 claude.ai Enterprise/Team 사용자의 관리 설정이 로드되지 않던 문제를 고쳤다.
- **`/status` 자격 증명 표시** — claude.ai 계정과 API 키가 둘 다 적용 중인 것처럼 표시되던 문제를 고쳤다. 쓰지 않는 쪽을 따로 표시한다.
- **`skillOverrides`·`Skill(name)` 규칙** — 기본 스킬의 별칭(예: `/doctor` 의 `checkup`)으로 지정한 관리형 `skillOverrides` 가 적용되지 않던 문제를 고쳤다. `<dir>:name` 으로 표시되는 중첩 스킬을 `Skill(name)` deny 규칙이 막지 못하던 문제도 고쳤다.
- **Fable 에이전트의 `[1m]` 무시** — `model: fable` 에이전트가 `ANTHROPIC_DEFAULT_FABLE_MODEL` 에 붙은 `[1m]` 표시를 무시하고 조용히 200K 컨텍스트로 돌던 문제를 고쳤다.
- **`/model` 선택기의 Fable 5.1 누락** — 사용 권한이 있는 조직에서도 선택기에 Fable 5.1이 보이지 않았다. `/model claude-fable-5-1` 로 직접 입력해야만 됐다. 이 문제를 고쳤다.
- **Fable 5.1 프롬프트 캐싱** — 도구 결과 뒤에 붙는 컨텍스트가 캐시되지 않아 도구 호출 턴마다 캐시 없이 다시 보내지던 문제를 고쳤다.
- **plugin hook 로드 실패 후 모델 전환 차단** — 한 번 실패하면 세션 끝까지 모델을 바꿀 수 없던 문제를 고쳤다. 이제 전환할 때마다 다시 확인하고, 거부하면 원인을 알려 준다.
- **조직 관리 플러그인 마켓플레이스 로드 실패** — 이때 세션 내내 모델 전환이 막히던 문제를 고쳤다.
- **SDK 제공 MCP 서버 누락** — Desktop 커넥터처럼 SDK가 넘기는 MCP 서버가 첫 턴에 빠지고 다음 턴에야 나타나던 문제를 고쳤다.
- **Claude in Chrome "Not connected"** — 클라우드 claude.ai 세션에서 커넥터를 추가하거나 제거하면 작업 도중 이 오류가 나던 문제를 고쳤다.
- **국기·결합 이모지·악센트 문자 줄바꿈** — 이런 문자가 줄 경계에서 쪼개지던 문제를 고쳤다. 터미널 마지막 두 칸에 걸리면 낡은 글자가 화면에 남던 문제도 고쳤다. 이 경우 이제 `…` 로 표시한다.
- **Remote Control 잘못된 모델 선택** — 유효하지 않은 모델 이름을 받아들이고 다음 메시지에서 실패하던 문제를 고쳤다. 이제 바로 오류로 거부한다.
- **`/rewind` 거짓 성공** — 체크포인트 백업 파일이 없어 실제로는 아무것도 복원하지 않았는데 `/rewind`, `--rewind-files` 가 성공으로 보고하던 문제를 고쳤다.
- **`/rewind` 후 읽기 기록 잔존** — 되감은 턴의 파일 읽기 기록이 남던 문제를 고쳤다. 이 때문에 "File unchanged since last read" 가 잘못 나오고, 외부 편집 뒤 파일 전체가 다시 들어갔다.
- **worktree 메타데이터 손실 시 재개 실패** — `-p --resume`/`--continue` 가 재시도할 때마다 실패하던 문제를 고쳤다. 이제 한 번만 실패하고 worktree 없이 재개한다.
- **SendMessage 재개 알림 누락** — 다른 에이전트를 재개한 서브에이전트가 그 에이전트가 끝나도 깨어나지 않던 문제를 고쳤다. 완료 알림이 메인 대화로 가고 있었다.
- **agent teams 대화 기록 손실** — 긴 API 재시도 대기 중에 재시도 안내가 실제 메시지를 밀어내, 같은 프로세스 팀원의 기록이 사라지거나 비던 문제를 고쳤다.
- **백그라운드 세션 중복 표시** — 백그라운드로 옮긴 세션이 ListAgents에 같은 이름의 가짜 "interactive" 세션과 함께 두 번 보이고, SendMessage가 뷰어로 가던 문제를 고쳤다.
- **"task output swap refused" 오류** — 여러 세션이 한 프로젝트 폴더를 함께 쓸 때 가끔 나던 문제를 고쳤다.
- **전체 화면 Ctrl+Z** — 셸이 보조 화면에 남아 일시정지된 화면 위에 그려지던 문제를 고쳤다.
- **Workflow 서브에이전트 오인 재시작** — 긴 컨텍스트 압축이 진행 중인데 멈춘 것으로 보고 재시작하던 문제를 고쳤다.
- **URL 마켓플레이스 플러그인 설치 실패** — Claude Desktop 같은 호스트 앱이 마켓플레이스를 폴더로 저장하면 "marketplace entry path does not stay inside the marketplace directory" 로 설치가 실패하던 문제를 고쳤다.
- **artifact 게시 시 브라우저 탭 추가 열림** — claude.ai, 데스크톱 앱, 모바일(Remote Control)에서 조종하는 세션에서 생기던 문제를 고쳤다.
- **Artifact 도구 첫 호출 실패** — 일부 Cowork 세션에서 첫 호출이 "Invalid tool parameters" 로 실패하던 문제를 고쳤다.
- **IDE 선택 영역 누락** — 스킬이나 슬래시 명령을 실행하면 IDE에서 선택한 줄이 빠지던 문제를 고쳤다. 이제 "N lines selected" 정보가 Claude에 전달된다.
- **GitLab 중첩 하위 그룹 인식** — `gitlab.com/group/subgroup/project` 같은 저장소를 인식하지 못하던 문제를 고쳤다.
- **GitLab 이슈 링크** — GitLab 저장소에서 `owner/repo#123` 이 github.com으로 연결되던 문제를 고쳤다. 이제 gitlab.com 이슈로 연결된다.
- **Glob/Grep 권한 확인 순서** — 권한을 확인하기 전에 디스크에서 경로부터 찾던 문제를 고쳤다. Read처럼 권한을 정한 뒤 없는 경로를 보고한다.
- **`Read()` 규칙의 Bash 적용 되돌림** — 2.1.259에서 넣은 변경을 되돌렸다. 이 변경은 `Read(./**/build/**)` 규칙 아래에서 `npm run build` 를 모든 모드에서 막았고, auto 모드에서도 `cd … && grep` 에 승인을 요청했다.
- **structured output 검증** — 정해진 형식으로 결과를 받는 기능이다. Workflow `agent({schema})` 가 절대 만족할 수 없는 JSON Schema를 처음부터 거부한다. 재시도 한도 오류에 마지막 검증 실패 내용이 들어간다.
- **푸시하지 않은 커밋이 있는 백그라운드 세션 삭제** — 안내 메시지에 브랜치 이름과 커밋 수가 나온다. 한 번 더 삭제하면 worktree를 버린다.
- **gateway 갱신 실패 로그** — Claude apps gateway가 토큰 갱신에 실패하면 어느 단계에서 실패했는지 로그에 적는다.
- **비대화형 세션 유휴 CPU** — `-p`/SDK 세션이 쉬는 동안 쓰는 CPU를 줄였다.
- **Bedrock gateway 토큰 계산** — 중단된 요청의 입력 토큰을 1토큰 요청 대신 AWS의 무료 CountTokens API로 센다. `bedrock:CountTokens` 권한이 필요하다.
- **Windows 경로 괄호 오류 안내** — `Edit(C:\dir\(name)\**)` 처럼 `\(` 가 경로 구분자가 아닌 이스케이프된 괄호로 읽히는 규칙에 대해, 오류 메시지가 헷갈리지 않는 표기를 제안한다.
- **1M 컨텍스트 자동 압축** — Opus·Fable 세션은 1M 토큰 한도 직전에 대화를 압축한다. 매우 큰 컨텍스트의 복구 압축이 10분에서 시간 초과되지 않는다.
- **ultrareview 대기 시간** — `/ultrareview`, `claude ultrareview` 가 오래 걸리는 클라우드 리뷰를 30분 대신 최대 45분까지 기다린다.
- **Fable 5.1 `/effort` 캐시 유지** — 세션 중 effort를 바꿔도 프롬프트 캐시가 무효화되지 않는다.
- **`claude-api` 스킬 갱신** — 기본 포함 스킬의 Go·Java·C# 예제가 현세대 모델 ID를 쓴다. 저렴한 worker·서브에이전트 모델도 현세대를 쓰라고 명시했다.
- **`ctrl+l`/`cmd+k` 동작 변경** — 전체 화면 모드에서 터미널 `clear` 처럼 대화 화면을 비운다. 이전 메시지는 위로 스크롤하면 보인다.
- **괄호 뒤에 글자가 붙은 권한 규칙** — `Bash(ls) x` 처럼 아무것도 매칭하지 못하던 규칙을 조용히 무시하지 않고 잘못된 설정으로 보고한다.
- **관리형 CLAUDE.md 승인 생략** — 서버 관리 설정의 `claudeMd` 는 보안 승인 창을 띄우지 않는다. hooks, 셸 명령, 샌드박스, 안전하지 않은 `env` 설정은 여전히 승인이 필요하다.
- **Claude in Chrome 관리자 설정 반영** — 관리자가 끄면 `--chrome`, `/chrome`, 브라우저 도구를 쓸 수 없다.
- **`orgPluginSettings` 형식 변경** — gateway가 Claude Desktop 1.15200.0 이상이 읽는 목록 형식으로 보낸다. 이전 버전 데스크톱은 이 값을 무시한다.
- **`desktop` 정책 오타 검사 확대** — `managedMcpServers`·`orgPluginSettings` 항목 안의 중첩 객체에 있는 필드 이름이 틀려도 gateway가 시작을 거부하고 틀린 필드 이름을 알려 준다.
- **`!` bash 모드 샌드박스 제외** — strict 샌드박스 모드(`sandbox.allowUnsandboxedCommands: false`)에서도 `!` 프롬프트에 직접 친 명령은 내 터미널에 친 것처럼 샌드박스 밖에서 실행된다.
- **`--kill-session-after-min` 동작 변경** — self-hosted runner에서 사용자 입력만 기다리는 세션은 강제 종료하고 실패로 보고하지 않는다. 일시정지 상태로 놓아주고, 다음 메시지가 오면 이어서 진행한다.
- **서브에이전트 백그라운드 명령 1시간 제한 제거** — 메인 세션처럼 끝나거나 중지될 때까지 실행된다.
- **[VSCode] 환영 화면 사라짐** — Remote Control이 자동으로 켜지면 새 세션의 환영 화면이 사라지던 문제를 고쳤다.
- **[VSCode] 세션 중복 로드** — 다른 탭에 이미 열린 세션을 기록에서 고르면 한 번 더 로드하던 문제를 고쳤다. 이제 그 탭으로 이동한다.
- **[VSCode] 이름 바꾸기 무반응** — 탭 화면이 다시 로드되는 동안 Rename이 조용히 무시되던 문제를 고쳤다. 이제 항상 적용된다.
- **[VSCode] 재시도 후 화면 잔여물** — 끊긴 응답을 재시도한 뒤 반쯤 쓴 메시지, 빈 도구 카드, 불필요한 "Thought for" 줄이 남던 문제를 고쳤다.
- **[VSCode] Remote Control 전체 적용 누락** — 토글을 켤 때 아직 시작 중이던 세션 탭에는 "Enable Remote Control for all sessions" 가 적용되지 않던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"권한 규칙의 구멍을 막고, Fable·1M 컨텍스트 세션을 안정화했다"** — 괄호·패턴·zsh 우회로 생기던 권한 허점을 막았다. Fable 5.1 캐싱·모델 선택과 1M 컨텍스트 자동 압축을 바로잡았다. 화면에는 diff 패널을 더했다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- 전체 화면 모드에서 대화 옆에 열리는 diff 패널을 추가했다. Claude가 편집하는 동안 커밋하지 않은 변경 사항을 보여 준다. `/diff` 로 켜고 끈다
- 프롬프트 캐시 미스의 가능한 원인(예: 도구 정의나 시스템 프롬프트 변경, TTL을 넘긴 유휴 시간)을 `/cost` 와 상태 줄의 `prompt_cache` 필드에 추가했다
- headless 세션에 `/reload-plugins` 를 추가해 Claude Code Desktop과 SDK 명령 목록에 나타나게 했다
- 데스크톱 앱, Remote Control, 기타 headless(`-p`/Agent SDK) 세션용으로 텍스트 형태의 `/advisor`(`/advisor`, `/advisor <model>`, `/advisor off`)를 추가했다
- 갱신할 때 `openid` 를 다시 요청해야만 id_token을 반환하는 IdP를 위해 Claude apps gateway에 `oidc.scope_on_refresh` 를 추가했다
- `desktop` 정책 블록에서 `userPluginMarketplacesEnabled`, `userPluginUploadsEnabled` 를 비롯한 최신 Claude Desktop 키를 Claude apps gateway가 지원하도록 추가했다
- 경로에 괄호가 들어간 `Edit`/`Write`/`Read` 권한 규칙이 무효로 버려지거나 Bash 샌드박스에서 무시되어 "읽기 전용" 폴더가 쓰기 가능하게 남던 문제를 수정했다
- 컴파일할 수 없는 패턴(예: 닫히지 않은 `[`)을 가진 파일 권한 규칙 하나 때문에 모든 파일 편집이 `Invalid regular expression` 으로 실패하던 문제를 수정했다. 이제 그런 deny 규칙은 적힌 그대로의 경로를 막는다
- `REPORTTIME`, `REPORTMEMORY`, `DIRSTACKSIZE` 대입 안에 명령 치환을 숨긴 zsh 명령을 Bash 권한 검사가 자동 승인하던 문제를 수정했다. 이제 승인을 요청한다
- 회사 루트 CA가 OS 인증서 저장소에만 있을 때 Bedrock 모델 조회, 토큰 계산, AWS SSO/STS 자격 증명 호출이 "unable to get local issuer certificate" 로 실패하던 문제를 수정했다
- macOS에서 `permissions.blockReadsOutsideWorkingDirectories` 가 샌드박스 git에서 사용자의 git 설정을 가리고, worktree로 격리된 서브에이전트의 자체 체크아웃을 가리던 문제를 수정했다
- 이전 `/login` 에서 남은 API 키가 있는 claude.ai Enterprise/Team 사용자에게 관리 설정이 로드되지 않던 문제를 수정했다
- `/status` 가 로그인한 claude.ai 계정과 설정된 API 키를 둘 다 적용 중인 것처럼 표시하던 문제를 수정했다. 이제 사용하지 않는 자격 증명을 표시한다
- 기본 포함 스킬의 별칭(예: `/doctor` 의 `checkup`)을 키로 한 관리형 `skillOverrides` 항목이 적용되지 않던 문제와, `<dir>:name` 으로 표시되는 중첩 스킬을 `Skill(name)` deny 규칙이 막지 못하던 문제를 수정했다
- `model: fable` 에이전트가 `ANTHROPIC_DEFAULT_FABLE_MODEL` 고정값의 `[1m]` 태그를 무시하고 조용히 200K 컨텍스트 창으로 실행되던 문제를 수정했다
- 사용할 수 있는 조직인데도 `/model` 선택기에 Fable 5.1이 보이지 않고, `/model claude-fable-5-1` 로 입력해야만 받아들여지던 문제를 수정했다
- Claude Fable 5.1의 프롬프트 캐싱이 도구 결과 뒤에 붙는 컨텍스트를 포함하지 않아, 도구 호출 턴마다 캐시되지 않은 입력으로 다시 보내지던 문제를 수정했다
- 플러그인 hook 로드 실패 후 세션 끝까지 모델 전환이 막히던 문제를 수정했다. 이제 전환할 때마다 다시 확인하고, 거부 시 원인을 밝힌다
- 조직 관리 플러그인의 마켓플레이스를 로드하지 못하면 세션 동안 모델 전환이 막히던 문제를 수정했다
- SDK가 제공하는 MCP 서버(예: Desktop 커넥터)가 가끔 첫 턴에서 빠지고 다음 턴에서야 나타나던 문제를 수정했다
- 클라우드 호스팅 claude.ai 세션에서 커넥터를 추가하거나 제거하면 Claude in Chrome 도구가 작업 도중 "Not connected" 로 실패하던 문제를 수정했다
- 국기, 결합 이모지, 악센트 문자가 줄바꿈 경계에서 쪼개지던 문제와, 국기나 결합 이모지가 터미널의 마지막 두 칸에 걸릴 때 낡은 텍스트가 화면에 남던 문제를 수정했다(이제 `…` 로 표시한다)
- Remote Control이 유효한 모델 이름이 아닌 모델 선택을 받아들이던 문제를 수정했다. 다음 메시지에서 실패하는 대신 이제 오류와 함께 거부한다
- 체크포인트 백업 파일이 없어 실제로는 아무것도 복원되지 않았는데 `/rewind` 와 `--rewind-files` 가 성공을 보고하던 문제를 수정했다
- `/rewind` 가 되감아 버린 턴의 낡은 파일 읽기 추적 정보를 남겨, "File unchanged since last read" 스텁과 외부 편집 후 파일 전체 재주입을 일으키던 문제를 수정했다
- 세션의 worktree 디렉터리가 git 메타데이터를 잃으면 (데스크톱 앱이 사용하는) `-p --resume`/`--continue` 가 재시도할 때마다 실패하던 문제를 수정했다. 이제 한 번 실패한 뒤 worktree 없이 재개한다
- SendMessage로 다른 에이전트를 재개한 서브에이전트가 그 에이전트 완료 시 깨어나지 않던 문제를 수정했다(알림이 메인 대화로 가고 있었다)
- agent teams: 긴 API 재시도 대기(예: `CLAUDE_CODE_RETRY_WATCHDOG` 사용 시) 동안 재시도 안내가 실제 메시지를 밀어내, 같은 프로세스 팀원의 대화 기록이 메시지를 잃거나 비어 버리던 문제를 수정했다
- 백그라운드로 옮긴 세션이 ListAgents에 두 번(같은 이름의 가짜 "interactive" 쌍둥이로 한 번 더) 나타나고 뷰어에서 SendMessage 전달을 받던 문제를 수정했다
- 많은 세션이 프로젝트 디렉터리를 공유할 때 간헐적으로 나던 "task output swap refused" 오류를 수정했다
- 전체 화면에서 Ctrl+Z를 누르면 셸이 보조 화면에 남아 일시정지된 인터페이스 위에 그려지던 문제를 수정했다
- 긴 컨텍스트 압축이 아직 진행 중인데 Workflow 도구 서브에이전트가 멈춘 것으로 간주되어 재시작되던 문제를 수정했다
- 호스트 앱(예: Claude Desktop)이 URL 마켓플레이스를 디렉터리로 저장할 때 그 플러그인이 "marketplace entry path does not stay inside the marketplace directory" 로 설치에 실패하던 문제를 수정했다
- claude.ai, 데스크톱 앱, 모바일(Remote Control)에서 조종하는 세션에서 artifact를 게시할 때 브라우저 탭이 하나 더 열리던 문제를 수정했다
- 일부 Cowork 세션에서 Artifact 도구의 첫 호출이 "Invalid tool parameters" 검증 오류로 실패하던 문제를 수정했다
- 스킬이나 슬래시 명령을 실행할 때 IDE 줄 선택이 누락되던 문제를 수정했다("N lines selected" 컨텍스트가 이제 Claude에 전달된다)
- 중첩 하위 그룹에 있는 GitLab 프로젝트(예: `gitlab.com/group/subgroup/project`)의 저장소 인식을 수정했다
- GitLab 저장소에서 작업할 때 출력된 `owner/repo#123` 이슈 참조가 github.com으로 연결되던 문제를 수정했다. 이제 gitlab.com 이슈로 연결된다
- Glob/Grep: 권한 확인 전에 검색 경로를 디스크에서 조회하던 문제를 수정했다. 이제 Read처럼 권한이 결정된 뒤 없는 경로를 보고한다
- `Read()` deny 규칙을 Bash 인자에 적용하던 2.1.259 변경을 되돌렸다. 이 변경은 `Read(./**/build/**)` 규칙에서 모든 모드의 `npm run build` 를 거부했고, auto 모드에서도 `cd … && grep` 에 승인을 요청하게 했다
- structured output 개선: Workflow `agent({schema})` 가 절대 만족할 수 없는 JSON Schema를 미리 거부하고, 재시도 한도 오류에 마지막 검증 실패 내용이 포함된다
- 푸시하지 않은 커밋이 있는 worktree를 가진 백그라운드 세션 삭제를 개선했다. 메시지가 브랜치 이름과 커밋 수를 알려 주고, 다시 삭제하면 worktree를 버린다
- Claude apps gateway의 갱신 실패 로그가 실패한 단계를 밝히도록 개선했다
- 비대화형(`-p` / SDK) 세션의 유휴 CPU 사용량을 개선했다
- Amazon Bedrock에서 Claude apps gateway를 개선했다. 중단된 요청의 입력 토큰을 1토큰 요청 대신 AWS의 무료 CountTokens API(`bedrock:CountTokens` 권한 부여 필요)로 센다
- `\(` 가 경로 구분자가 아닌 이스케이프된 괄호로 읽히는 `Edit(C:\dir\(name)\**)` 같은 규칙에 대해, 설정 오류가 모호하지 않은 표기를 제안하도록 개선했다
- 1M 컨텍스트 모델의 자동 압축을 개선했다. Opus·Fable 세션은 1M 토큰 한도 직전에 압축하고, 매우 큰 컨텍스트의 복구 압축이 더 이상 10분에서 시간 초과되지 않는다
- `/ultrareview` 와 `claude ultrareview` 가 오래 걸리는 클라우드 리뷰를 최대 45분(이전 30분)까지 기다리도록 개선했다
- Claude Fable 5.1에서 `/effort` 를 개선해, 세션 중 effort를 바꿔도 프롬프트 캐시가 무효화되지 않는다
- 기본 포함 `claude-api` 스킬을 갱신해 Go, Java, C# 예제가 현세대 모델 ID를 쓰게 했고, 더 저렴한 worker나 서브에이전트 모델도 현세대여야 함을 명확히 했다
- 전체 화면 모드에서 `ctrl+l` / `cmd+k` 가 터미널 `clear` 처럼 대화 화면을 비우도록 변경했다. 이전 메시지는 위로 스크롤해서 본다
- 닫는 괄호 뒤에 텍스트가 있는 권한 규칙(예: `Bash(ls) x`)은 아무것도 매칭하지 못했는데, 조용히 무시하지 않고 잘못된 설정으로 보고하도록 변경했다
- 서버 관리 설정에서 관리형 CLAUDE.md(`claudeMd`)가 더 이상 보안 승인 창을 띄우지 않도록 변경했다. hooks, 셸 명령, 샌드박스, 안전하지 않은 `env` 설정은 여전히 승인이 필요하다
- Claude in Chrome이 조직의 Claude in Chrome 관리자 설정을 따르도록 변경했다. 관리자가 끄면 `--chrome`, `/chrome`, 브라우저 도구를 쓸 수 없다
- Claude apps gateway가 Claude Desktop 1.15200.0 이상이 읽는 목록 형식으로 `orgPluginSettings` 를 보내도록 변경했다. 이전 데스크톱은 이를 무시한다
- `desktop` 정책에서 `managedMcpServers` 나 `orgPluginSettings` 항목의 중첩 객체 안 필드 이름이 틀렸을 때도 Claude apps gateway가 해당 필드를 밝히며 시작을 거부하도록 변경했다
- strict 샌드박스 모드(`sandbox.allowUnsandboxedCommands: false`)가 켜져 있어도 `!` bash 모드 프롬프트에 입력한 명령은 내 터미널에 입력하는 것처럼 샌드박스 밖에서 실행되도록 변경했다
- self-hosted runner의 `--kill-session-after-min` 이 사용자만 기다리는 세션(일시정지 상태, 다음 메시지로 재개 가능)을 종료하고 실패로 보고하는 대신 해제하도록 변경했다
- 서브에이전트가 시작한 백그라운드 명령의 1시간 제한을 없앴다. 이제 메인 세션과 같이 끝나거나 중지될 때까지 실행된다
- [VSCode] 하단 모델 칩에 선택한 effort 수준을 추가했고, 모델 전환 후 effort 수준이 낡은 값으로 남던 문제를 수정했으며, 하단 칩을 이전의 작은 크기로 되돌렸다
- [VSCode] 세션 목록의 상태 필터 메뉴에 Open과 Closed를 추가했다
- [VSCode] Remote Control이 자동으로 켜질 때 새 세션의 환영 화면이 사라지던 문제를 수정했다
- [VSCode] 다른 탭에 이미 열린 세션을 세션 기록 선택기가 한 번 더 로드하던 문제를 수정했다. 이제 그 탭으로 전환한다
- [VSCode] 탭 화면이 다시 로드되는 동안 세션 탭의 Rename 명령이 조용히 아무 일도 하지 않던 문제를 수정했다. 이제 항상 적용된다
- [VSCode] Claude Code가 끊긴 응답을 재시도한 뒤 반쯤 끝난 메시지, 빈 도구 카드, 여분의 "Thought for" 줄이 화면에 남던 문제를 수정했다
- [VSCode] 토글을 켤 때 아직 시작 중이던 세션 탭에 "Enable Remote Control for all sessions" 가 적용되지 않던 문제를 수정했다
