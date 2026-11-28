# Claude Code v2.1.331

> 작성일: 2026-11-29

---

# 📋 요약본

## 🎉 신기능 (9건)
- **클라우드 플랫폼에서 Code Mode 지원** — 이제 터미널 세션에서 Amazon Bedrock, Google Cloud Agent Platform, Microsoft Foundry, Claude Platform on AWS를 쓸 때도 Code Mode를 쓸 수 있다.
- **`claude doctor`에 API 연결 점검 추가** — API에 접속되는지 보여 준다. HTTP 상태 코드나 오류를 함께 띄운다. 점검을 건너뛰었으면 그 이유를 알려 준다.
- **응답 압축 끄기 환경변수 `CLAUDE_CODE_DISABLE_RESPONSE_COMPRESSION`** — 압축된 응답을 중간에 자르는 프록시 뒤에서는 압축하지 않은 응답을 받는다. 셀프호스트 러너와 Remote Control에는 아직 쓰지 않는 것이 좋다.
- **Claude apps gateway 설정 2종** — `oidc.groups_jsonpath`는 객체 목록에서 그룹 정보를 읽는다. JSONPath 문법 일부만 지원한다. `CLAUDE_GATEWAY_IDP_CONNECT_BY_HOSTNAME=1`은 `NO_PROXY`가 설정돼 있어도 로그인 요청을 IdP 호스트명으로 프록시에 넘긴다.
- **트레이스에 토큰·모델 정보 추가** — `claude_code.llm_request` 트레이스 스팬(요청 하나하나의 기록)에 `gen_ai.usage.*`, `gen_ai.response.model`, `gen_ai.operation.name`을 남긴다. `gen_ai.usage.input_tokens`에는 프롬프트 캐시 토큰도 들어간다.
- **플러그인 `optionalDependencies`** — 함께 설치되지만 따로 끄거나 지울 수 있는 의존 플러그인을 선언한다.
- **음성 받아쓰기 자동 종료 알림** — 탭 모드 받아쓰기가 15초 동안 말을 알아듣지 못했거나 2분 한도에 닿아 스스로 멈추면 알려 준다.
- **marketplace 자동 업데이트 예고** — 2026-11-30 이후 릴리스부터 managed 설정 `extraKnownMarketplaces`의 marketplace가 기본으로 자동 업데이트된다. 끄려면 해당 항목에 `"autoUpdate": false`를 넣는다.
- **VSCode 새 메뉴 6종**
  - 노트북 셀 메뉴 "Add Cell to Chat"
  - 오류·경고·실패한 테스트에 "Fix with Claude Code" 빠른 수정
  - Source Control에서 변경 파일 우클릭 시 "Add to Chat"
  - 병합 충돌 파일에 "Resolve Merge Conflicts"
  - 큰 선택 영역을 보내기 전 알림. "Prompt is too long"이 나면 어느 부분이 큰지와 해결 방법을 안내한다.
  - 로그아웃할 때 claude.ai 로그인 해제가 확인되지 않으면 경고와 해제 페이지 링크를 띄운다.

## 🛠️ 개선/수정 (12건)
- **MCP 도구 호출이 멈추던 문제** — 로컬이나 WebSocket MCP 서버가 깨진 응답을 보내면 최대 30분 동안 멈추던 것을 고쳤다.
- **compact 요약이 잘리던 문제** — `/compact`와 자동 compact가 특정 XML 태그를 인용한 요약 일부를 잃던 것을 고쳤다.
- **Stop·SubagentStop 훅이 마지막 답을 못 읽던 문제** — Claude Desktop에서 Stop 훅이 transcript(대화 기록 파일)의 마지막 답을 놓치던 것을 고쳤다. SubagentStop 훅도 이제 마지막 답이 기록될 때까지 기다린다.
- **답이 끊기면 한 번 더 요청** — 생각하는 도중 응답이 끊겨 실패하거나 시간 초과가 나면 요청을 한 번 다시 보낸다.
- **플러그인 업데이트 잔해 문제** — 업데이트가 중단되거나 실패해 반쯤 남은 플러그인 폴더가 스킬 일부가 빠진 채로 로드되던 것을 고쳤다.
- **Workflow 에이전트 뒷정리** — 보고서를 넘긴 뒤에도 백그라운드 셸이나 MCP 서버가 계속 돌던 것을 고쳤다.
- **`/loop` 중지 거부 문제** — auto mode가 `/loop` 중지 호출을 거부해 다음 예약 실행이 돌던 것을 고쳤다.
- **`@file#10-12` 줄 범위** — 지정한 줄 대신 파일 전체를 붙이던 것을 고쳤다.
- **되감기 안전성** — 복원이 실패한 뒤에도 rewind가 파일을 지우던 것을 고쳤다.
- **Code Mode 안정성** — 이어 하기(resume) 시 생각 내용과 캐시를 잃던 문제를 고쳤다. 긴 출력의 중간이 빠지던 문제, 요청을 1초마다 보내던 문제도 고쳤다.
- **시작 속도 개선** — 바로 이어서 연 세션은 모델 목록을 기다리지 않는다. git 저장소 밖이고 `.claude/settings.local.json`도 없으면 git을 기다리지 않는다.
- **VSCode 대량 수정·개선** — 입력 유실, Escape 오동작, diff 깨짐, 비ASCII 글자 깨짐, 메모리 증가를 고쳤다. 긴 대화·원격 창·시작 속도를 개선했다.

## 🔑 이번 버전의 핵심 키워드
**"멈춤·유실 제거"** — 멈추거나 내용이 사라지던 문제를 대량으로 고쳤다(MCP 무한 대기, compact 요약 손실, 훅의 마지막 답 누락, 플러그인 잔해). 진단 도구(`claude doctor`)와 토큰 계측도 보강했다.

---

# 📜 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- Amazon Bedrock, Google Cloud Agent Platform, Microsoft Foundry, Claude Platform on AWS의 터미널 세션에서 Code Mode 지원 추가
- Claude apps gateway에 `oidc.groups_jsonpath` 추가. 객체 목록 중 조건에 맞는 항목에서 그룹을 읽으며, JSONPath(RFC 9535)의 작은 부분집합을 쓴다
- `claude doctor`에 API 연결 섹션 추가. API 도달 여부를 HTTP 상태나 오류와 함께 보고하고, 테스트하지 않았으면 그 이유를 알려 준다
- 탭 모드 음성 받아쓰기가 인식된 말 없이 15초가 지나거나 2분 한도에 닿아 스스로 멈추면 알림 표시 추가
- `CLAUDE_CODE_DISABLE_RESPONSE_COMPRESSION` 추가. 압축 응답을 잘라 버리는 프록시 뒤에서 비압축 모델 응답을 요청한다. 셀프호스트 러너와 Remote Control에는 아직 권장하지 않는다
- Claude apps gateway용 `CLAUDE_GATEWAY_IDP_CONNECT_BY_HOSTNAME=1` 추가. `oidc.use_proxy: true`일 때 `NO_PROXY`가 설정돼 있어도 로그인 요청이 `https` IdP의 호스트명을 프록시에 넘긴다
- `claude_code.llm_request` 트레이스 스팬에 `gen_ai.usage.*`, `gen_ai.response.model`, `gen_ai.operation.name` 추가. `gen_ai.usage.input_tokens`는 프롬프트 캐시 토큰을 포함한다
- 플러그인 매니페스트에 `optionalDependencies` 추가. 이를 선언한 플러그인과 함께 설치되며, 따로 비활성화하거나 제거할 수 있다
- 로컬 또는 WebSocket 서버가 일부 잘못된 응답을 보낼 때 MCP 도구 호출이 최대 30분 멈추던 문제 수정
- 예약 실행 같은 headless 실행에서 PushNotification이 모바일 푸시 요청 여부 대신 "첫 1분간 터미널이 활성 상태"라고 알리던 문제 수정
- `/install-github-app`이 저장소를 찾지 못한 경우 설정 경고 뒤 저장소 단계를 건너뛰던 문제, 워크플로 목록과 로그인 단계에서 Esc로 뒤로 가지 못하던 문제 수정
- 좁은 창에서 한 줄 도구 결과가 말줄임표 없이 잘리던 문제, /permissions Auto mode 탭의 Markdown 별표 표시, 포크된 스킬을 멈추라는 훅 사유가 두 번 표시되던 문제 수정
- 24~26행 창에서 `/diff`가 키 안내를 숨기고 파일을 선택하지 못하던 문제, 커밋이 없는 저장소에서 `git add -N`으로 추가한 파일을 빠뜨리던 문제 수정
- 낮은 창에서 첫 실행 테마 목록이 너무 적게 보이던 문제, /usage 등 세로로 긴 화면이 깨지던 문제 수정
- 전체화면 `/bug`에서 긴 보고서가 Yes·No 답을 가리던 문제, 아주 낮은 창에서 Yes가 보이지 않던 문제 수정
- 요약이 특정 XML 태그를 인용할 때 /compact와 자동 compact가 대화 요약 일부를 잃던 문제 수정
- 이미 끝난 서브에이전트로 보낼 대기 메시지를 Agent 도구 권한 규칙이 버렸을 때 Claude에게 알리지 않던 문제 수정
- Remote Control 메시지가 보낼 당시 마무리 중이던 답보다 위에 표시되던 문제 수정
- Claude Desktop에서 transcript를 읽는 Stop 훅이 마지막 답을 놓치던 문제 수정. SubagentStop 훅도 이제 그 답을 기다린다
- Claude가 생각하는 도중 응답이 끊기면 클라우드 세션에서 턴·서브에이전트가 실패하거나 다른 환경에서 긴 답이 시간 초과되던 문제 수정. 이제 요청을 한 번 더 시도한다
- Claude가 읽는 클라우드·네트워크 파일 내용이 멈추면 Esc와 Stop이 1분 이상 기다리던 문제 수정
- `--resume`이나 `--continue`로 다른 권한 모드에서 이어 간 Code Mode 세션이 생각 내용과 프롬프트 캐시를 잃던 문제 수정. 묻는 모드에서 시작한 세션은 그 모드의 스크립트 제한을 유지한다
- 스크립트 실행 중 `!`나 슬래시 명령을 입력하면 Code Mode가 약 1초마다 요청을 보내던 문제 수정
- 플러그인 업데이트가 중단·실패해 반쯤 남은 플러그인 폴더가 나중에 스킬 등 구성요소가 빠진 채 로드되던 문제 수정 (anthropics/claude-code#102186)
- Windows: 일부 플러그인 세션에서 FAT32·exFAT 드라이브에 파일을 쓸 때마다 권한을 묻던 문제 수정
- null 출력이나 traceback 없는 오류 출력이 있는 노트북을 읽지 못하던 문제 수정
- 복원이 실패한 뒤 rewind가 파일을 삭제하던 문제 수정
- auto mode가 /loop를 멈추려는 Claude의 호출을 거부해 다음 깨우기가 실행되던 문제 수정
- Workflow 에이전트가 보고서를 넘긴 뒤 백그라운드 셸과 MCP 서버가 계속 실행되던 문제 수정
- Windows: `/desktop`이 구버전 Claude Desktop 설치 파일을 받던 문제, 이전 설치 폴더가 남아 있으면 업데이트를 요구하던 문제 수정
- managed 설정이 물어볼 수 없는 승인을 필요로 할 때 `claude plugin install`, `marketplace add` 등이 출력 없이 멈추던 문제 수정
- `Agent(model:*)` 같은 서브에이전트 모델 권한 규칙이, 이 버전에서 모델 지정 없이 시작한 서브에이전트에 대한 Claude의 후속 메시지를 막던 문제 수정
- PermissionRequest 훅이 local 설정 외의 위치에 `Skill(name:*)` 허용 규칙을 저장하지 못하던 문제 수정
- 팀 공동 그룹 예산 때문에 막혔는데 "Ask your admin"이 본인 한도를 올리라고 하던 문제, 몇 분 내 관리자가 승인했는데 "Request sent"라고 하던 문제 수정
- Code Mode가 긴 스크립트 출력의 중간을 잃던 문제 수정. 이제 Claude가 잘리지 않은 원문 경로를 받는다 (anthropics/claude-code#111373)
- Claude Code가 바쁠 때 누르고 말하기 받아쓰기가 일찍 멈추고 단어를 잃던 문제 수정
- `--bare`의 Code Mode가 스크립트에서 무엇을 호출할 수 있는지 Claude에게 알리지 않던 문제 수정
- 커스텀 API 엔드포인트가 도구 이름 없는 도구 호출을 반환하면 크래시하던 문제 수정. 이제 해당 호출만 오류로 실패하고 세션은 계속된다
- Windows: 메모리가 거의 바닥났을 때 생길 수 있던 크래시 수정
- 일부 응답에서 CLI가 멈추던 문제, 인용 텍스트가 사라지거나 두 번 보이던 문제 수정
- Windows: 레지스트리의 managed 설정에 일본어 같은 비ASCII 문자가 있으면 시작을 거부하던 문제 수정 (anthropics/claude-code#93280)
- Windows: Remote Control 클라이언트에서 새 서브에이전트의 단계가 보이지 않던 문제 수정
- `@file#10-12` 형식의 @-멘션이 해당 줄 대신 파일 전체를 붙이던 문제 수정
- 붙여 넣은 artifact 초대 링크를 Claude가 잘못 읽던 문제 수정. 이제 초대를 수락하고 artifact 자체 링크를 붙여 달라고 요청한다
- 파일 규칙상 명령이 임시 디렉터리에 접근하지 못하는 샌드박스에서, 임시 디스크가 가득 차면 샌드박스 Bash 명령이 시작되지 않던 문제 수정
- 스크린 리더 모드의 입력 속도 개선. 긴 세션에서 특히 빨라졌다
- 시작 시간 개선: 다른 세션 직후 시작한 세션은 모델 목록을 기다리지 않는다. git 저장소 밖이고 `.claude/settings.local.json`이 없는 세션은 git을 기다리지 않는다
- Windows: 사용자 셸 시작 파일이 없는 기기에서 세션 첫 Bash 명령 속도 개선
- 플러그인 자동 업데이트 알림이 의존성으로 새로 설치한 플러그인을 업데이트된 플러그인과 구분해 표시하도록 개선
- Code Mode 도구 검색이 MCP 도구 설명을 더 많이 보여 주도록 개선. 제한·형식·기본값을 포함한다
- /login과 `claude auth login --console`이 보여 주는 Console 로그인 링크를 훨씬 짧게 개선
- Claude가 보는 내 artifact 목록에서 웹 페이지를 표시해, Claude Docs 커넥터로 웹 페이지를 열려 하는 일을 줄이도록 개선
- 낮은 터미널의 폴더 신뢰 프롬프트 개선: 전체화면 `/cd`·`/add-dir`이 선택지를 더 적은 줄에 보여 주고, 시작 시 프롬프트는 경고가 많아도 폴더 경로를 화면에 유지한다
- `/ide` 자동 연결 중지 질문과, 서브에이전트 화면의 `/clear`·`/compact`·`/rewind` 질문이 Yes를 먼저 나열하도록 변경. 여전히 No에서 시작하므로 이제 Down 후 Enter가 No로 답한다
- `PermissionDenied` 훅의 `retry: true`가 Claude에게 전하는 내용 변경: 해당 호출을 사용자가 요청했을 때만 거부된 호출을 다시 시도하라고 알린다
- 2026-11-30 이후 릴리스에서 변경 예정: managed `extraKnownMarketplaces`의 플러그인 marketplace가 기본으로 자동 업데이트된다. 제외하려면 해당 항목에 `"autoUpdate": false`를 설정한다
- Windows: 레지스트리 managed 설정이 있는 경우의 시작 동작 변경. `HKLM` 정책이 `managed-settings.json`보다 우선하고 잘못된 값이 시작을 막을 수 있으니 업그레이드 전에 확인할 것
- [VSCode] 로그아웃할 때 claude.ai 로그인 해제 요청이 확인되지 않으면 경고와 해제 페이지 링크 표시 추가
- [VSCode] 아주 큰 선택 영역이나 첨부 텍스트 파일을 보내기 전 알림 추가. "Prompt is too long" 아래에 큰 부분과 다음 조치를 알려 주는 안내 추가
- [VSCode] 노트북 셀 메뉴에 "Add Cell to Chat" 추가. 셀을 출력이나 오류와 함께 첨부한다
- [VSCode] 오류·경고의 빠른 수정과, test peek·Test Results 보기의 실패 테스트에 "Fix with Claude Code" 추가. 문제를 채팅 입력창에 넣는다
- [VSCode] Source Control 보기의 변경 파일 우클릭 메뉴에 "Add to Chat" 추가
- [VSCode] 병합 충돌 파일의 에디터 제목 영역과 Source Control의 Merge Changes 그룹에 "Resolve Merge Conflicts" 추가
- [VSCode] 고쳐 쓴 프롬프트 아래 선택 코드의 원시 태그, 모드 버튼이 Manual로 깜빡이던 문제, 슬래시 메뉴가 강조 행을 숨기던 문제, 깨진 로그인 이미지, 깜빡이는 Accept/Reject 바 수정
- [VSCode] 포크한 대화가 원래 대화의 plan 파일을 덮어쓰던 문제 수정. plan을 복사할 수 없는 포크나 rewind는 이제 경고를 띄운다
- [VSCode] 연결이 닫혔거나 열리지 않았는데 음성 받아쓰기가 "인식된 말 없음"이라고 하던 문제 수정. 이제 연결이 끊겼거나 연결하지 못했다고 알린다
- [VSCode] 패널을 닫으면 보내지 않은 사이드 질문이 사라지던 문제 수정
- [VSCode] 세션 이름을 바꾼 뒤 Escape가 Claude를 멈추던 문제, Escape로 세션 기록을 닫은 뒤 입력이 어디에도 들어가지 않던 문제 수정
- [VSCode] 기록에서 세션을 이어 간 탭에서 Rename, Mark as Unread, Add to Group이 "still connecting"이라고 하던 문제 수정
- [VSCode] 넓은 표와 긴 경로가 잘리던 문제, 긴 오류가 닫기 버튼을 가리던 문제, Add MCP server 양식과 Chrome 대화상자의 오류가 화면 밖에 있던 문제, 플러그인 그림이 에디터 테마를 무시하던 문제 수정
- [VSCode] 이후 프롬프트와 메시지 창이 Rewind code 대화상자를 가리던 문제, 파일 확인이 끝나면 포커스가 "Never mind"에서 "Rewind"로 넘어가던 문제 수정
- [VSCode] 명령 메뉴 필터에 더 입력해도 이전 일치 항목이 강조된 채 남아 Enter가 엉뚱한 행을 실행할 수 있던 문제 수정
- [VSCode] @ 메뉴가 첫 검색 결과가 오기 전이나 아주 큰 워크스페이스의 전체 파일을 검색하지 못할 때 "No files found"를 표시하던 문제 수정. 후자의 경우 이제 그 사실을 알린다
- [VSCode] MCP·Hooks·Memory 대화상자의 Remove·Delete 확인, 사이드 질문 패널의 버튼·링크, 패널이 열린 Bookmarks 버튼에서 Escape가 Claude를 멈추던 문제 수정
- [VSCode] diff에서 +·− 기호 대신 빈 상자가 보이던 문제 수정 (anthropics/claude-code#73069)
- [VSCode] 패널 크기를 바꾸거나 숨겼다 다시 보이면 채팅이 Claude 답을 따라가지 않던 문제 수정
- [VSCode] 설정이 bypass를 막을 때, bypass permissions 모드로 남겨 둔 채팅이 초기 권한 모드 대신 Auto mode로 다시 열리던 문제 수정
- [VSCode] 일부 CSS 코드 블록과 diff에서 채팅 패널이 멈추던 문제 수정
- [VSCode] API 오류, "Prompt is too long", 슬래시 명령 뒤에 컨텍스트 사용량 표시가 사라지던 문제 수정
- [VSCode] 대기 중인 /clear 뒤에 대기한 메시지가 사라지던 문제 수정
- [VSCode] Manage Plugins가 검색창을 잃거나 검색 결과가 없을 때 메시지를 표시하지 않던 문제, 사용 가능한 플러그인 목록을 불러오지 못했다고 알리지 않던 문제 수정
- [VSCode] 노트북과 커스텀 에디터 파일에 대한 제안 변경이 Accept·Reject 없는 탭으로 열리고 답한 뒤에도 남아 있던 문제 수정
- [VSCode] 지출 한도 메시지가 Team·Enterprise 구성원에게, 패널에서는 관리자에게 요청을 보낼 수 없는 `/usage-credits`를 실행하라고 하던 문제 수정
- [VSCode] "/" 버튼 메뉴의 명령에서 Tab을 누르거나 온보딩 제안을 클릭하면 작성 중인 메시지가 지워지던 문제 수정
- [VSCode] 작업 도중 코드를 rewind해도 Claude가 계속 파일을 수정하던 문제 수정
- [VSCode] /tasks, /copy, /export, 건너뛴 /feedback, 이미 plan mode일 때의 /plan 뒤에 입력한 텍스트가 사라지던 문제 수정
- [VSCode] 질문 카드가 Ctrl/Cmd+Enter에서 입력한 "Other" 답을 버리던 문제, 아무것도 입력하지 않았을 때 "Other"라는 단어를 보내던 문제 수정
- [VSCode] 게이트웨이가 이름 없는 도구 호출을 보낸 대화에서 패널이 "Something went wrong"을 표시하던 문제 수정
- [VSCode] 심볼릭 링크로 연 폴더에서 저장하지 않은 변경을 놓치고, Claude의 수정이 다음 저장으로 덮어써지던 문제 수정
- [VSCode] Claude가 `cd`로 폴더를 옮긴 뒤 @-멘션이 아무것도 붙이지 않거나 같은 이름의 다른 파일을 붙이던 문제 수정
- [VSCode] 선택 중 화살표 키가 입력한 텍스트를 이전 프롬프트로 바꾸던 문제, 불러온 프롬프트의 수정을 버리던 문제 수정
- [VSCode] 권한 프롬프트가 열려 있는 동안 추가한 @-멘션이 사라지던 문제 수정
- [VSCode] Ctrl+1, Alt+1, Ctrl+Space 같은 단축키가 열린 대화상자에 답해, rewind 확인에서 파일을 복원하거나 git 브랜치를 바꿀 수 있던 문제 수정
- [VSCode] 파일 경로나 코드 주석으로 시작하는 프롬프트가 선택한 코드 없이 전송되고 fork·rewind 메뉴가 없던 문제 수정
- [VSCode] 채팅의 파일 링크가 워크스페이스 파일(노트북 제외)에 대한 에디터 연결 설정을 무시하던 문제 수정 (anthropics/claude-code#81482)
- [VSCode] 파일 탭을 닫은 뒤에도 선택한 줄이 다음 메시지에 붙어 있던 문제 수정
- [VSCode] Shift+Tab으로 Edit를 거쳐 Plan mode로 가면 새 세션이 자동으로 Edit에서 시작하던 문제 수정
- [VSCode] 권한 프롬프트에서 수정한 명령이 입력하거나 붙여 넣은 줄바꿈 없이 실행되던 문제 수정
- [VSCode] 새로 연 Claude 탭이 메시지 창에 포커스를 주지 않거나, 터미널·명령 팔레트에서 키보드를 늦게 가져와 입력한 텍스트를 프롬프트로 보내던 문제 수정
- [VSCode] `@app.ts#5-10` 같은 Alt+K 줄 범위가 선택한 줄 대신 파일 전체나 처음 2,000줄을 보내던 문제 수정
- [VSCode] 여러 서브에이전트가 승인을 기다릴 때 diff 탭이 순서 없이 열리던 문제, 같은 파일의 이후 수정이 이전 수정을 취소하던 문제 수정
- [VSCode] `/api` 같은 `/word`가 다른 텍스트 옆에 있을 때 Enter가 메시지를 바꾸거나 메뉴 동작을 실행하던 문제, 입력한 슬래시 명령을 인자 없이 실행하던 문제 수정
- [VSCode] Claude·훅·MCP 서버에서 Electron 앱과 확장 테스트가 시작되지 않던 문제 수정. VS Code를 Node로 실행하는 래퍼·훅·서버는 이제 `ELECTRON_RUN_AS_NODE=1`을 설정해야 한다
- [VSCode] 제안된 수정의 일부를 거부하거나 승인 전에 diff 보기에서 바꿨을 때 Claude에게 알리지 않던 문제 수정
- [VSCode] 권한 프롬프트에서 Escape가 취소 대신 반쯤 입력한 지시를 Claude에게 보내던 문제 수정
- [VSCode] Windows·Linux에서 채팅의 Ctrl+J·Ctrl+O가 VS Code 터미널이나 Open File 대화상자도 열던 문제 수정
- [VSCode] 빠르게 Tab이나 Enter를 누르면 @ 메뉴가 엉뚱한 파일을 넣던 문제, 일치 파일이 없는 @word로 끝나는 프롬프트를 Enter로 보내지 못하던 문제 수정
- [VSCode] Claude 시작 중 탭을 닫으면 새 Claude 탭이 빈 화면으로 남고 사이드바가 로드되지 않던 문제 수정
- [VSCode] 패널에서 빠르게 두 번 클릭하면 첫 클릭 뒤 나타난 버튼·행이 눌리던 문제, 컨텍스트 사용량 원에서 두 번째 compact가 시작되던 문제 수정
- [VSCode] settings.json이 비었거나 BOM으로 시작하면 모델 전환이 "Settings file is not valid JSON"으로 실패하던 문제 수정
- [VSCode] 긴 대화를 fork·rewind할 때마다 창을 다시 불러올 때까지 메모리가 늘던 문제 수정
- [VSCode] Focus view의 plan 승인 카드에 plan 댓글이 보이지 않던 문제 수정
- [VSCode] 줄 번호 없는 파일 링크가 열린 파일의 커서를 1행으로 옮기던 문제 수정
- [VSCode] 같은 패널에서 다른 대화 뒤에 실행 중인 대화가 권한이나 답을 기다릴 때 알림이 없던 문제 수정
- [VSCode] Claude Code가 느리게 시작하거나 시작에 실패하면 Manage Plugins가 로드되지 않던 문제 수정. 이제 시작을 막는 플러그인을 끌 수 있다
- [VSCode] `files.encoding`이 UTF-8이 아니면 제안된 diff가 비ASCII 텍스트를 깨진 채 보여 주고 저장하던 문제 수정
- [VSCode] 히브리어·아랍어·페르시아어가 있는 줄에서, 승인한 수정·쓰기가 오른쪽→왼쪽 표시를 문자 그대로 `\u200F` 이스케이프로 저장하던 문제 수정
- [VSCode] Claude 프로세스가 끝났거나 시작 중일 때 고른 모델이 다음 메시지에 무시되던 문제 수정
- [VSCode] Claude 프로세스가 끝난 뒤 Rewind가 "No active session"을 표시하던 문제 수정
- [VSCode] 연결된 브라우저가 없을 때 @를 입력하면 탭마다 보조 프로세스가 남던 문제 수정(Claude in Chrome 서비스에 닿을 수 없는 경우는 제외)
- [VSCode] 세션 목록이 모든 transcript를 한꺼번에 열어 에디터 확장이 멈추고, 세션이 많은 프로젝트에서 일부 세션이 빠지던 문제 수정
- [VSCode] Python 확장이 설치돼 있고 Python이 없는 새 폴더에서 첫 답까지의 시간 개선
- [VSCode] 요청이 거부돼 로그인 화면이 열렸을 때 그 사실을 알려 주도록 개선
- [VSCode] 긴 대화를 열고·복원하고·다시 전환하는 속도 개선. 파일 수정이 많거나 git이 느린 경우 특히 빨라졌다
- [VSCode] 긴 채팅의 반응성 개선: 답이 스트리밍되는 동안 부드러운 입력과 큰 파일 쓰기, 빨라진 권한 프롬프트, 접근성 지원을 켰을 때 전송 시 멈춤 대폭 감소
- [VSCode] 시작과 메모리 사용 개선: 패널과 새 채팅 탭이 더 빨리 열리고 새 탭의 첫 메시지에 더 빨리 답한다. Pro·Max 플랜에서는 폴더 신뢰 대화상자가 더 빨리 뜬다
- [VSCode] 원격 창(SSH, WSL, 컨테이너) 속도 개선: 패널 시작, 답 표시, 세션 재오픈이 빨라졌다
- [VSCode] 메모리가 부족한 기기에서 채팅이 몇 분간 쉰 뒤 첫 메시지의 응답 시간 개선
- [VSCode] 느리거나 백신이 검사하는 디스크에서 채팅 시작, 기록에서 열기, 재시작 후 복귀 속도 개선
- [VSCode] 다시 연 대화에서 diff가 뜨는 속도 개선, 작동하지 않던 diff 메뉴 항목 제거
- [VSCode] @ 파일 메뉴가 열린 에디터 탭의 파일을 먼저, 최근 사용한 것을 맨 위에 보여 주도록 개선
- [VSCode] 제안된 diff를 저장하면 오른쪽(제안) 쪽을 클릭하거나 입력한 뒤에만 승인하도록 변경. 저장이 거부되거나 Save로 닫았는데 아무것도 적용되지 않으면 알림으로 알린다
- [VSCode] 터미널 세션의 diff가 키보드 포커스를 옮기지 않고, 저장하지 않은 변경이 있는 파일 옆에 열리도록 변경. 답하려면 Accept를 클릭하거나 터미널을 쓴다
- [VSCode] `allowManagedPermissionRulesOnly`가 설정돼 있고 카드가 허용 규칙을 제안하려 할 때 권한 카드에 Yes·No만 보이도록 변경. 이 카드에서 2번 키는 이제 No로 답한다
- [VSCode] Find 상자가 키보드를 잃었을 때 Claude 탭이 Enter를 무시하고 알림을 띄우도록 변경

---

## 🎯 챌린지

이번 버전에서 내 환경에 적용해볼 만한 항목입니다.

### 1. statusLine 플러그인 경로 점검
- **파일**: `~/.claude/settings.json`
- **근거**: `statusLine.command`가 플러그인 캐시의 버전 폴더(`token-optimizer/5.8.8/...statusline.js`)를 직접 가리킨다. 그런데 이 플러그인은 `enabledPlugins`에서 `false`다. 이번 버전은 업데이트가 중단되면 플러그인 폴더가 반쯤 남는 문제를 고쳤다. 업데이트 중에 이 폴더가 지워지거나 바뀌면 상태줄이 조용히 깨진다. `ls`로 파일이 있는지 확인한다. 쓸 거면 `~/.claude/` 아래 고정 경로로 복사해 가리키게 한다. 안 쓸 거면 `statusLine`을 지운다.
- **난이도**: ★☆☆ (약 10분)

### 2. 체인지로그 자동 동기화에 API 연결 사전 점검 추가
- **파일**: `~/.claude/skills/claude-changelog-sync/` (매일 08:00 cron이 실행하는 스크립트)
- **근거**: 이번에 `claude doctor`가 API 연결 여부와 HTTP 상태·오류를 알려 주게 됐다. cron이 `claude -p --model opus`를 부르기 전에 `claude doctor` 결과를 로그에 남긴다. 그러면 버전 문서가 안 만들어진 날 원인이 네트워크인지 인증인지 바로 가를 수 있다. headless 실행이라 실패가 조용히 묻히기 쉽다.
- **난이도**: ★★☆ (약 15분)

### 3. 토큰·캐시 사용량 트레이스 켜기
- **파일**: `~/.claude/settings.json` (`env` 블록)
- **근거**: `claude_code.llm_request` 스팬에 `gen_ai.usage.*`가 추가됐다. `input_tokens`에는 캐시 토큰도 들어간다. 지금은 token-optimizer가 꺼져 있다. Opus·`xhigh` 기본에 서브에이전트까지 모두 Opus를 쓰는 환경이라 요청별 토큰 비용을 보는 데 쓸모가 있다. `env`에 `CLAUDE_CODE_ENABLE_TELEMETRY=1`과 OTel 트레이스 exporter(로컬 console이나 collector)를 넣는다. 그 뒤 세션 하나를 돌려 스팬에 토큰 값이 찍히는지 확인한다.
- **난이도**: ★★★ (약 25분)
