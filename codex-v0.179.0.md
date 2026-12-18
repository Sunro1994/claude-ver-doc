# Codex CLI v0.179.0

> 배포일: 2026-12-17
> 작성일: 2026-12-18

---

# 요약본

## 신기능 (6건)
- **대화 전용 보기 단축키** — `Ctrl+X` 다음 `o`를 누르면 양쪽 사이드바가 모두 숨고 대화 화면만 남는다. 작성 중인 입력 내용은 그대로 남는다.
- **선택 모드에서 Vim 스타일 복사와 링크 열기** — 대화 기록(transcript) 선택 모드에서 Vim 스타일 이동 키로 텍스트를 복사한다. `Enter`를 누르면 링크가 열린다.
- **Cloud 작업 고정** — 에이전트 개요 화면에서 Cloud 작업을 위쪽에 고정할 수 있다.
  - 공유 섹션을 쓸 수 없으면 이 기기에만 저장되는 고정 기능을 쓴다.
- **사이드바에서 파일 열기와 위치 표시** — macOS와 Linux의 TUI 사이드바에서 파일을 바로 연다. 데스크톱 파일 관리자(Finder 등)에서 파일 위치를 보여 주는 기능도 있다.
- **묶인 명령 개별 펼치기** — 대화 기록에서 여러 명령이 한 항목으로 묶여 있어도 명령을 하나씩 펼쳐 볼 수 있다.
- **`/mcp login` 서버 이름 자동완성** — `/mcp login`을 입력하면 MCP 서버 이름이 자동완성된다.

## 개선/수정 (10건)
- **샌드박스 밖 재시도에 별도 승인 필요** — 샌드박스 안에서 실행한 명령을 샌드박스 제한 없이 다시 실행하려면 새로 승인을 받아야 한다.
- **심볼릭 링크 경로에서도 읽기 전용 제한 유지** — 심볼릭 링크를 거쳐 디렉터리에 접근해도 샌드박스의 읽기 전용 제한이 풀리지 않는다.
- **MCP 도구 자동 복구** — 시작할 때 HTTP 연결이 잠깐 실패해도 다음 턴부터 MCP 도구가 다시 살아난다.
- **마우스 휠 스크롤 수정** — TUI 마우스 캡처를 꺼도 마우스 휠 스크롤이 동작한다.
- **WSL 이미지 붙여넣기 수정** — WSL에서 클립보드에 PNG 형식만 있는 이미지도 붙여넣을 수 있다.
- **Cloud 스레드 재연결 시 응답 중복 해결** — Cloud 스레드에 다시 연결한 뒤 답변이 두 번 나오거나 잘려 나오는 문제를 막는다.
- **`$openai-docs` 스킬 가이드 갱신** — 모델 이전 방법과 프롬프트 작성 가이드를 새로 고쳤다. 추론 설정과 Fast 모드 설정을 바꾸는 방법도 들어 있다.
- **Linux ARM64용 정적 ripgrep 포함** — 다른 라이브러리 없이 혼자 실행되는 ripgrep 실행 파일을 함께 넣었다. Alpine Linux에서도 파일 검색이 동작한다.
- **시작 속도 개선** — Linux 접근성 설정 확인을 다른 시작 작업과 동시에 처리한다. 중복되는 Git 작업도 없앴다.
- **HTTP 연결 재사용** — 모델 요청마다 HTTP 연결을 새로 만들지 않고 기존 연결을 다시 쓴다. 연결 준비 시간이 줄어든다.

## 이번 버전의 핵심 키워드
**"TUI 사용성 강화와 샌드박스 보안 보완"** — 대화 화면 조작이 편해졌고, 샌드박스 우회 승인과 심볼릭 링크 문제를 막았으며, 연결과 시작 비용을 줄였다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.179.0 · 2026-12-17

## 신기능

- `Ctrl+X` 다음 `o`를 누르면 작성 중인 내용을 잃지 않고 양쪽 사이드바를 숨겨 대화에 집중한다. (#68006)
- Vim 스타일 이동 키로 대화 기록 텍스트를 복사하고, 선택 모드에서 `Enter`를 눌러 링크를 연다. (#67780, #67667)
- 에이전트 개요에서 Cloud 작업을 고정한다. 공유 섹션을 쓸 수 없으면 기기 로컬 고정을 쓴다. (#68016, #68029)
- macOS와 Linux의 TUI 사이드바에서 파일을 열고 데스크톱 파일 관리자에서 위치를 표시한다. (#68082, #68294)
- 묶인 대화 기록 항목 안의 명령을 하나씩 펼친다. (#68270)
- `/mcp login` 사용 시 MCP 서버 이름을 자동완성한다. (#67641)

## 버그 수정

- 샌드박스에서 실행한 명령을 샌드박스 제한 없이 재시도할 때 별도 승인을 요구한다. (#67933)
- 심볼릭 링크를 통해 디렉터리에 접근할 때도 읽기 전용 샌드박스 제한을 유지한다. (#68036)
- HTTP 시작이 일시적으로 실패한 뒤 이후 턴에서 MCP 도구를 복구한다. (#67948)
- TUI 마우스 캡처가 꺼져 있어도 마우스 휠 스크롤이 동작하도록 유지한다. (#67596)
- WSL에서 PNG로만 제공되는 클립보드 이미지 붙여넣기를 수정한다. (#67665)
- Cloud 스레드에 재연결한 뒤 중복되거나 불완전한 응답이 나타나지 않게 한다. (#67796, #68277)

## 문서

- `$openai-docs` 스킬의 모델 이전 및 프롬프트 가이드를 갱신한다. 추론 및 Fast 모드 설정을 바꾸는 방법도 포함한다. (#67984)

## 기타 작업

- Linux ARM64용 정적 링크 ripgrep 바이너리를 번들해 Alpine Linux에서 파일 검색이 동작하게 한다. (#68001)
- Linux 접근성 확인을 병행하고 중복 Git 작업을 피해 시작 부하를 줄인다. (#67550, #67583, #67700)
- 모델 요청 간 HTTP 연결을 재사용해 연결 설정 부하를 줄인다. (#68026, #68027, #68028)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.178.0...rust-v0.179.0

- #67540 초기 TUI 스레드 설정 중 중단된 모델 새로고침을 재시도한다 @etraut-openai
- #67550 Linux 동작 줄이기(reduced-motion) 설정 조회를 TUI 시작과 병행한다 @fcoury-oai
- #67583 롤아웃 헤더에 스레드의 초기 Git 스냅샷을 재사용한다 @chess-oai
- #67596 TUI 마우스 캡처가 꺼져 있어도 휠 스크롤이 동작하도록 유지한다 @etraut-openai
- #67597 TUI Markdown 제목의 양방향 텍스트 렌더링을 수정한다 @etraut-openai
- #67617 TUI의 Command Center 탐색에 Vim 이동 키를 지원한다 @bc-openai
- #67628 TUI 변경에 대한 자동 승인 기준을 강화한다 @bc-openai
- #67630 이모지 다시 그리기 시 TUI 사이드바 제목과 크기 조절 가이드 정렬을 유지한다 @bc-openai
- #67635 TUI 에이전트 개요에서 보이는 Cloud 스레드를 미리 불러온다 @bc-openai
- #67641 TUI에서 `/mcp login`에 서버 이름 자동완성을 추가한다 @bc-openai
- #67646 Cloud 작업이 연결되는 동안 TUI 편집기에서 연다 @bc-openai
- #67661 워크스페이스 라우팅 새로고침 중에도 TUI 모델 선택지를 유지한다 @bc-openai
- #67665 WSL에서 PNG 전용 클립보드 이미지 붙여넣기를 지원한다 @bc-openai
- #67667 대화 기록 선택 모드에서 `Enter`로 링크를 연다 @bc-openai
- #67680 보고서와 함께 Cloud 스레드 기록을 공유하려면 동의를 요구한다 @bc-openai
- #67699 Windows가 절전 상태가 되면 활성 TUI 음성 세션을 종료한다 @bc-openai
- #67700 불필요한 Git 정보 보강을 건너뛰고 Windows에서 Git 콘솔을 숨긴다 @chess-oai
- #67732 TUI 음성 세션 중 Linux 시스템 절전을 처리한다 @bc-openai
- #67735 관리형 Guardian 리뷰에 실시간 모델 카탈로그를 사용한다 @ioanbudea-OAI
- #67743 Cloud app-server 클라이언트에서 기존 실시간 음성 통화를 처리한다 @bc-openai
- #67745 macOS에서 TUI 통화 중 시스템 절전을 감지한다 @bc-openai
- #67747 Cloud 음성 통화를 소유 백엔드와 계정에 묶어 둔다 @bc-openai
- #67749 `Ctrl+C`와 `/archive`에 같은 사이드 채팅 보관 프롬프트를 사용한다 @etraut-openai
- #67780 TUI 대화 기록 선택 모드에 Vim 스타일 yank 이동을 추가한다 @bc-openai
- #67791 MXC 샌드박스에서 빈 드라이브와 인식되지 않는 볼륨을 건너뛴다 @chess-oai
- #67795 Windows에서 SQLite 기본값을 증분 auto-vacuum으로 설정한다 @chess-oai
- #67796 Cloud 재연결 시 대체된 부분 응답을 버린다 @bc-openai
- #67809 워크스페이스 라우팅 캐시 적중 시 프로젝트 파일 재로드를 피한다 @malsamiri-oai
- #67878 TUI 슬래시 메뉴에서 `/model` 옆에 선택된 모델을 표시한다 @matthieucordier-oai
- #67891 `Ctrl+D` 응답 시간을 TUI 종료와 분리해 테스트한다 @jif-oai
- #67898 macOS 관리형 네트워크 정책에서 Statsig 메트릭에 TLS 1.3을 제공한다 @jif-oai
- #67900 새로고침 실패 후에도 설치된 앱 스냅샷을 유지한다 @jif-oai
- #67913 macOS에서 Statsig 메트릭 내보내기가 TLS로 실패하면 클라이언트당 한 번 경고한다 @jif-oai
- #67916 Guardian v3가 에이전트 간 조정을 검토하는 방식을 명확히 한다 @felixxia-oai
- #67933 샌드박스 밖에서 명령을 재시도할 때 새 승인을 요구한다 @jif-oai
- #67936 채팅 전환 후 Command Center를 자동으로 닫는 옵션을 추가한다 @fcoury-oai
- #67948 일시적인 MCP HTTP 시작 실패를 이후 턴에서 재시도한다 @jif-oai
- #67955 옵트인한 모델에 대해 MCP 리소스 도구를 지연 로드한다 @dylan-hurd-oai
- #67960 실시간 클라이언트 설정에 제공자 정보를 명시적으로 전달한다 @jiahao-oai
- #67963 기존 실시간 통화 검증에 로컬 기록 확인을 추가한다 @jiahao-oai
- #67964 접근 프로그램이 더 강한 로그인을 요구하면 재시도를 멈춘다 @igorrybalka-oai
- #67965 헬퍼에 카탈로그 메타데이터가 없을 때 상속된 접근 프로그램을 유지한다 @eagle-oai
- #67966 호스트가 제공한 지시문에 명시적 세션 격리를 추가한다 @Aismit
- #67973 app-server `thread/start`에서 격리된 동적 도구를 지원한다 @Aismit
- #67975 TUI에서 사이버 관련 거절 후 Daybreak Blue 모델 전환을 제안한다 @eagle-oai
- #67976 네트워크 프록시 TCP 연결에 Windows DNS 리졸버를 사용한다 @chess-oai
- #67977 `skills.list`가 로컬 경로를 노출하지 않고 호스트 스킬을 찾게 한다 @adaley-openai
- #67978 OAuth 저장소가 바뀌어도 영향받지 않은 MCP 상태 카탈로그를 재사용한다 @jif-oai
- #67979 TUI에서 저장된 사이드 채팅 단축키를 사용 가능할 때만 표시한다 @etraut-openai
- #67980 app-server 직접 실행에 `--log-dir`를 추가한다 @bc-openai
- #67981 애니메이션이 꺼져 있으면 TUI 상태 타이머 다시 그리기를 건너뛴다 @etraut-openai
- #67983 TUI 사이드 채팅이 지속 추론 강도를 상속하지 않게 한다 @jif-oai
- #67984 GPT-6.3 Astra용 `$openai-docs` 이전 가이드를 갱신한다 @kkahadze-oai
- #67985 TUI에서 긴 질문을 페이지 단위로 넘겨 볼 수 있게 한다 @imac-oai
- #67990 시작을 늦추지 않고 TUI 다중 백엔드 지원을 기본 활성화한다 @bc-openai
- #67991 공유 HTTP 프록시 뒤의 MCP 서버를 업스트림 URL로 구분한다 @zeno-oai
- #67995 턴 요약에서 위임된 프롬프트와 예약된 프롬프트를 유지한다 @btraut-openai
- #67996 Agent Center 섹션 탐색에서 그룹 시작과 목록 끝에서 멈춘다 @bc-openai
- #67998 R2에 게시할 때 일시적인 GitHub 에셋 다운로드 실패를 재시도한다 @imac-oai
- #68000 유휴 상태의 cloud 플러그인 사전 준비에 전체 조회 예산을 준다 @jaychen-openai
- #68001 Linux ARM64용 정적 ripgrep을 번들한다 @seanh-oai
- #68003 스레드 이름 변경과 목표 새로고침 중에도 TUI 재시도 상태를 계속 표시한다 @etraut-openai
- #68004 256색 터미널의 Markdown 응답에서 인라인 코드를 구분되게 유지한다 @fcoury-oai
- #68005 CloudKit 티켓 조회 연결이 끊기면 macOS stapler 작업을 재시도한다 @imac-oai
- #68006 TUI에 대화 전용 단축키를 추가한다 @fcoury-oai
- #68009 롤아웃 스캔 중 중단된 스레드 보관 파일을 복구한다 @chess-oai
- #68010 에이전트가 만든 채팅에 지속 읽음 상태를 활성화한다 @yiqian-oai
- #68011 Orca가 포커스를 다시 얻으면 TUI 팔레트를 새로 고친다 @fcoury-oai
- #68012 `Ready` 보고가 반복돼도 캐시된 MCP 입력을 유지한다 @won-openai
- #68014 Apple Notary 제출의 소요 시간과 HTTP 상태를 기록한다 @imac-oai
- #68015 보이는 cloud 스레드를 불러오는 동안 TUI 응답성을 유지한다 @bc-openai
- #68016 TUI 에이전트 개요에서 cloud 스레드 고정을 지원한다 @bc-openai
- #68017 Linux 샌드박스 실행 경로와 bubblewrap 봉인 메트릭을 보고한다 @iceweasel-oai
- #68020 Windows TUI에서 모호한 문자 폭을 존중한다 @fcoury-oai
- #68021 TUI 키보드 가이드에서 보조 키를 누르고 있으면 단축키를 미리 보여 준다 @bc-openai
- #68023 app 및 code 모드 프롬프트 생성 시 불필요한 작업을 건너뛴다 @dkovalenko-oai
- #68024 원격 플러그인 캐시 쓰기를 직렬화하고 영수증 읽기 범위를 제한한다 @TAFOYA-OAI
- #68026 한 턴 안에서 Responses HTTP 연결 풀을 재사용한다 @dkovalenko-oai
- #68027 완료 후 chunked SSE 본문을 비워 연결을 재사용할 수 있게 한다 @dkovalenko-oai
- #68028 macOS에서 신뢰 설정이 일치하면 직접 HTTP 연결을 재사용한다 @dkovalenko-oai
- #68029 TUI에서 Cloud 작업의 기기 로컬 고정을 지원한다 @bc-openai
- #68030 `CodexThread`에 실시간 기록 복구 상태를 노출한다 @kchainani-oai
- #68032 모델별로 스킬 도구 지연 로드와 설명 길이를 설정한다 @paris-oai
- #68036 심볼릭 링크 별칭을 거쳐도 샌드박스 제한을 유지한다 @viyatb-oai
- #68038 MCP 탐색 메트릭에 세션 프로토콜 플래그와 전송 방식을 태그한다 @tsarlandie-oai
- #68042 원격 플러그인 아카이브 다운로드 실패를 검증 실패와 분리해 보고한다 @caseysilver-oai
- #68043 독립 실행 네트워크 프록시가 Unix 정책 소켓을 참조하게 한다 @viyatb-oai
- #68044 자동 목표 턴에 현재 스레드의 Daybreak 설정을 사용한다 @sayan-oai
- #68048 모델별로 환경 컨텍스트 지연을 제어한다 @anp-oai
- #68050 TUI에 애니메이션 2026 Codex 연말 결산을 추가한다 @etraut-openai
- #68053 Responses API 클라이언트 메타데이터에 `originator`를 포함한다 @marksteinbrick-oai
- #68057 iTerm2와 Herdr 창에서 실시간 팔레트 알림을 활성화한다 @fcoury-oai
- #68058 Linux 샌드박스에서 사용하지 않는 Landlock 파일 시스템 강제를 제거한다 @ioanbudea-OAI
- #68060 IME 스크롤을 피하기 위해 숨긴 커서를 승인 푸터 위에 둔다 @etraut-openai
- #68066 관리형 요구 사항에서 워크스페이스 공지를 파싱하고 검증한다 @willwang-openai
- #68070 `codex-network-proxy`의 감독형 시작을 지원한다 @viyatb-oai
- #68071 더 적은 서브프로세스로 Git 메타데이터를 수집한다 @dylan-hurd-oai
- #68072 TUI 프롬프트에서 로컬 플러그인 멘션을 링크로 인코딩한다 @bc-openai
- #68079 명령 실행 분석에 실행 환경을 기록한다 @anorth-oai
- #68082 macOS TUI 사이드바에서 로컬 파일을 열고 Finder에서 위치를 표시한다 @fcoury-oai
- #68087 Codex 모델 카탈로그에 없는 경우에도 도구 검색을 사용 가능하게 유지한다 @charliemarsh-oai
- #68091 Mermaid 순서도 노드에 16진수 색상 스타일을 허용한다 @etraut-openai
- #68094 컨텍스트 텍스트에 환경 범위 자격 증명 마스킹을 추가한다 @viyatb-oai
- #68097 Linux 네트워크 프록시 수명을 정책 세션에 묶는다 @viyatb-oai
- #68098 활성 바인딩을 유지하지 않고 턴 간 MCP 도구 카탈로그를 재사용한다 @apanasenko-oai
- #68109 리뷰 결정을 전달하기 전에 원격 Guardian 체크포인트를 대기열에 넣는다 @bromano-oai
- #68111 서브에이전트 미디어 첨부 파일을 보낸 쪽 실행기를 통해 읽는다 @anp-oai
- #68119 Esc로 재개 선택기를 나가도 `--approve-for-me`를 유지한다 @etraut-openai
- #68147 실행기 스킬 카탈로그 메트릭에 탐색 버전을 태그한다 @TAFOYA-OAI
- #68162 늦은 DA1 마우스 보고 테스트에서 `/quit`에 bracketed paste를 사용한다 @jif-oai
- #68167 불리언 재정의 시에도 중첩된 `guardianv2` 설정을 유지한다 @ioanbudea-OAI
- #68198 샌드박스 거부 감지와 진단 기록을 분리한다 @ioanbudea-OAI
- #68222 세션 ID가 없을 때만 대체 스레드 ID를 생성한다 @jif-oai
- #68224 stage 1 메모리 출력 정렬 시 스레드 ID 문자열을 캐시한다 @jif-oai
- #68225 거부와 차단된 요청에서 샌드박스 위반을 직접 기록한다 @ioanbudea-OAI
- #68227 Guardian v3 수신함 게시물을 각각 별도의 리뷰어 입력으로 전달한다 @felixxia-oai
- #68229 Guardian 수신함 증거를 대기 중인 작업과 함께 예산에 반영한다 @felixxia-oai
- #68232 Guardian 리뷰 입력 한도를 지키고 생략 안내를 하나로 공유한다 @felixxia-oai
- #68237 `host_executable` 경로 중복 제거에 `contains`를 사용한다 @jif-oai
- #68238 실시간 인계 정리 중 반복 ID 스캔을 피한다 @jif-oai
- #68246 Guardian v2 비동기 채점이 기본적으로 동기 예산 설정을 상속하게 한다 @ioanbudea-OAI
- #68252 Windows 샌드박스 백엔드 간 unified exec 시작 시간을 맞춘다 @iceweasel-oai
- #68258 TUI 브랜치 요약용 `gh` 타임아웃을 늘린다 @etraut-openai
- #68262 도구 호출의 턴 상태를 단계 컨텍스트 하나로만 관리한다 @jif-oai
- #68266 TUI가 데몬을 재사용할 때 설치 버전 확인을 건너뛴다 @bc-openai
- #68270 TUI 대화 기록 그룹 안의 명령을 하나씩 펼칠 수 있게 한다 @etraut-openai
- #68274 `skills.read`가 목록에 없는 스킬을 정확한 이름으로 찾게 한다 @adaley-openai
- #68276 턴별 MCP 설정 새로고침이 사전 준비를 미룰 수 있게 한다 @TAFOYA-OAI
- #68277 기록이 실시간 응답보다 늦으면 TUI cloud 복구를 재시도한다 @bc-openai
- #68281 자식 턴 시작 중 cloud 플러그인 탐색을 시작한다 @bromano-oai
- #68283 상속된 V2 자식 포크에서 중단 표시를 생략한다 @rhan-oai
- #68285 TypeScript SDK에서 재개 스레드 ID를 위치 인자로 유지한다 @pakrym-oai
- #68286 외부 에이전트 메모리 가져오기를 기본 활성화한다 @aramaraju-oai
- #68289 기기 로그인이 선호될 때 자동 게이트웨이 브라우저 로그인을 건너뛴다 @vishnu-oai
- #68291 새 TUI 스레드에 서버가 확인한 권한을 사용한다 @etraut-openai
- #68292 새 TUI 세션의 권한을 app server가 결정하게 한다 @etraut-openai
- #68293 Linux 샌드박스 마운트에서 UTF-8이 아닌 경로를 유지한다 @viyatb-oai
- #68294 Linux 데스크톱에서 사이드바 파일 작업을 활성화한다 @fcoury-oai
- #68297 로컬 압축 프롬프트를 하네스 생성 콘텐츠로 태그한다 @jif-oai
- #68303 설정된 Vertex AI 카탈로그에서 사용자 지정 모델 슬러그를 유지한다 @andrewgu-oai
- #68306 런타임 인증 테스트 프록시에서 경로별로 요청을 제한한다 @won-openai
- #68307 WebSocket 요청에서 도구 목록을 두 번 직렬화하지 않는다 @dkovalenko-oai
- #68308 고정 구간 히스토그램과 함께 OTLP 지수 히스토그램을 내보낸다 @bromano-oai
- #68311 `configRequirements/read`에 관리형 워크스페이스 공지를 노출한다 @willwang-openai
- #68315 비동기 압축 후 유지되는 뒷부분에서 추론 내용을 제외한다 @rka-oai
- #68319 비동기 압축 후 유지되는 메시지를 모델이 구성하게 한다 @rka-oai
- #68324 보이는 TUI 대화 기록에 네이티브 Rex 파일 링크를 추가한다 @fcoury-oai
- #68325 TUI 시작 시 오래된 로컬 데몬에 백그라운드 업데이트 확인을 요청한다 @etraut-openai
- #68326 Windows에서 색상 감지 후 자동 TUI 테마를 새로 고친다 @etraut-openai
- #68327 TUI 기록 재생 중 인라인 시각화 권한 확인을 미룬다 @bc-openai
- #68335 `rmcp` 3.14.0으로 너무 크거나 잘못된 MCP 응답을 처리한다 @callie-openai
- #68336 스레드 재연결 훅에 호출별 호스트 데이터를 전달한다 @chiam-oai
- #68337 TUI 사이드바 탭에서 로컬 Windows 텍스트 미리보기를 활성화한다 @fcoury-oai
- #68341 워크스페이스 공지에 사용자 지정 제목과 닫기 버튼 라벨을 허용한다 @willwang-openai
- #68345 WFP로 오프라인 Windows 샌드박스 루프백 제한을 강제한다 @chess-oai
- #68346 MCP OAuth 콜백에서 루프백 IP와 명시적 포트를 존중한다 @chess-oai
- #68347 사용 중단된 `-c` 재정의에 대해 TUI 실행당 한 번 경고한다 @bc-openai
- #68348 기본적으로 활성화된 모든 권한 출처의 스킬을 나열한다 @adaley-openai
- #68354 그룹화된 스킬 카탈로그에서 중복되는 권한 출처 라벨을 숨긴다 @adaley-openai
- #68355 Agent Command Center에서 작업을 백그라운드로 보관한다 @bc-openai
- #68356 프록시 정책 소켓을 통해 HTTP 요청 1회 승인을 허용한다 @viyatb-oai
- #68357 `codex update`로 관리형 백그라운드 서버를 업데이트한다 @etraut-openai
- #68359 첨부 파일 저장소에 준비된 이미지 메타데이터를 전달한다 @bkotsopoulos
- #68365 새 로컬 `codex exec` 스레드에 서브에이전트 플래그를 추가한다 @bc-openai
