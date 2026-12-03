# Codex CLI v0.173.0

> 배포일: 2026-12-02
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (6건)
- **상태 줄 정렬 옵션** — 직접 만든 상태 줄(status line)의 항목을 왼쪽·가운데·오른쪽으로 정렬한다. 터미널 폭 전체에 고르게 펼칠 수도 있다.
- **터미널 Markdown 표현 확대** — 터미널에서 세 가지를 더 그린다.
  - Mermaid 흐름도 화살표의 여러 줄 라벨
  - 수식 블록의 라벨 달린 밑중괄호(underbrace)
  - 글자 하나 위의 `\widetilde`
- **MCP 연결 공유 기본 켜짐** — MCP 서버 연결을 기본으로 함께 쓴다. 첫 요청이 반드시 `initialize`여야 하는 오래된 로컬 서버도 지원한다.
- **훅 실패 시 차단(`onFailure: block`)** — 동기식 command 훅과 MCP 도구 훅(지원되는 것만)에 `onFailure`를 `block`으로 지정할 수 있다. `PreToolUse` 검사가 실패하면 도구가 실행되지 않는다.
- **관리자의 데몬 업데이트 차단** — 관리형 `requirements.toml`이나 로컬 MDM 정책에 `features.daemon_updates = false`를 넣으면 예약 업데이트와 수동 업데이트가 모두 막힌다.
- **설정 서버 OAuth 자동 탐색** — `config_server.oauth`를 비워 두면 설정 서버가 공개한 OAuth 엔드포인트를 Codex가 스스로 찾는다.

## 개선/수정 (8건)
- **사이드바 미리보기 갱신** — 디스크의 파일이 바뀌면 열린 미리보기가 새로 고쳐진다. 편집기가 저장할 때 파일을 통째로 바꿔 넣는 경우도 포함한다.
- **붙여 넣은 이미지 경로 보존** — 이미지 경로를 붙여 넣으면 Codex가 따로 복사본을 만든다. 보내기 전에 원본을 옮기거나 지워도 첨부가 남는다.
- **Agents 개요 동기화** — 다른 클라이언트에서 바꾼 Cloud 스레드의 이름·상태·안 읽음 표시가 바로 반영된다.
- **작업 멘션 검색 개선** — 화면에 보이는 제목으로 퍼지 검색(철자가 조금 달라도 찾는 검색)을 한다. 최근 스레드도 결과에 남는다.
- **실행 중 스레드 정책 갱신** — 설정을 다시 불러오거나 로그인·로그아웃하면 이미 실행 중인 스레드에도 새 승인 규칙과 Guardian 정책이 적용된다.
- **WebSocket 거부 사유 표시** — 서버가 WebSocket 요청을 거부한 이유를 알려 준다. 요청이 너무 큰 경우도 포함하며, 업로드가 멈추거나 실패해도 알려 준다.
- **TUI 스타일 가이드 보강** — 단축키를 해당 동작과 함께 적는 법(`esc close` 같은 스타일 힌트)을 문서에 추가했다.
- **npm 패키지 축소** — 패키지 크기를 줄여 설치·업데이트 때 내려받는 양이 줄었다.

## 이번 버전의 핵심 키워드
**"연결은 함께 쓰고, 검사는 단단하게"** — MCP 연결 공유가 기본이 됐고, 훅 실패로 도구 실행을 막을 수 있게 됐다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.173.0 · 2026-12-02

## 신기능

- 사용자 지정 상태 줄은 항목을 왼쪽·가운데·오른쪽으로 정렬하거나 터미널 폭 전체에 펼칠 수 있다. (#62569, #62637)
- 터미널 Markdown이 Mermaid 흐름도 화살표의 여러 줄 라벨, 수식 블록의 라벨 달린 밑중괄호, 글자 하나 위의 `\widetilde`를 그린다. (#62550, #62554, #62577)
- Codex는 기본으로 MCP 연결을 공유하고, 첫 요청으로 `initialize`가 필요한 오래된 로컬 서버를 지원한다. (#62552)
- 지원되는 동기식 command 훅과 MCP 도구 훅은 `onFailure`를 `block`으로 설정할 수 있다. 그러면 `PreToolUse` 검사가 실패할 때 도구가 실행되지 않는다. (#62831)
- 관리자는 관리형 `requirements.toml` 또는 로컬 MDM 정책에 `features.daemon_updates = false`를 설정해 예약 데몬 업데이트와 수동 데몬 업데이트를 모두 막을 수 있다. (#62690)
- `config_server.oauth`를 생략하면 Codex가 설정 서버가 공개한 OAuth 엔드포인트를 자동으로 찾는다. (#62824)

## 버그 수정

- 디스크의 파일이 바뀌면 열린 사이드바 미리보기가 새로 고쳐진다. 편집기가 저장할 때 파일을 교체하는 경우도 포함한다. (#62583)
- 이미지 경로를 붙여 넣으면 별도 복사본을 만든다. 보내기 전에 원본을 옮기거나 지워도 첨부가 유지된다. (#62687)
- 다른 클라이언트가 변경하면 Agents 개요가 Cloud 스레드 이름, 상태, 안 읽음 표시를 새로 고친다. (#62858)
- 작업 멘션 선택기가 화면에 보이는 제목으로 퍼지 매칭하고, 최근 스레드를 결과에 유지한다. (#62691)
- 설정을 다시 불러오거나 로그인·로그아웃하면 실행 중인 스레드가 갱신된 승인 요구 사항과 Guardian 정책을 반영한다. (#62585, #62614)
- 업로드가 멈추거나 실패해도 Codex가 서버의 WebSocket 요청 거부 사유를 보고할 수 있다. 요청이 너무 큰 경우도 포함한다. (#62749, #62771)

## 문서

- TUI 스타일 가이드에 키보드 단축키와 그 동작을 짝지어 적는 법과 `esc close` 같은 스타일 힌트 적는 법을 넣었다. (#62560)

## 기타 작업

- npm 패키지를 줄여 Codex 설치·업데이트 때 내려받는 크기를 줄였다. (#62643)

## 변경 내역

Full Changelog: https://github.com/openai/codex/compare/rust-v0.172.0...rust-v0.173.0

- #62525 파싱해 둔 번들 모델 카탈로그를 재사용 @jif-oai
- #62532 `PostToolUse` 훅 페이로드 복제를 피함 @jif-oai
- #62534 내장 네임스페이스 안내와 예산 도구 설명 접두어 추가 @tz-openai
- #62537 에이전트 메일함 깨우기에서 app-server 턴 수락 규칙을 따름 @jif-oai
- #62540 확장 턴 컨텍스트에서 사용자 입력을 빌려 씀 @jif-oai
- #62547 큐가 가득 찼을 때 원격 app-server 종료가 멈추지 않게 함 @jif-oai
- #62550 Mermaid 흐름도 간선의 여러 줄 라벨 렌더링 @etraut-openai
- #62552 MCP 연결 공유를 기본으로 켬 @charliemarsh-oai
- #62554 터미널 Markdown 수식에서 `\widetilde` 렌더링 @etraut-openai
- #62557 동시에 일어나는 unified exec 업데이트 사이에서 프로세스 상태 유지 @jif-oai
- #62558 rusty_v8 빌드에서 mksnapshot용 ICU 데이터 준비 @charliemarsh-oai
- #62559 넘치는 rollout 예산 청구를 게시 전에 거부 @tz-openai
- #62560 TUI 단축키 라벨 렌더링 방법 문서화 @fcoury-oai
- #62564 core 통합 테스트의 타이밍 경쟁 수정 @dylan-hurd-oai
- #62566 OTLP 헤더 헬퍼 타임아웃 테스트에서 실제 시간 대기 제거 @dylan-hurd-oai
- #62567 서브에이전트 생애주기에 OpenTelemetry 추가 @bryanashley
- #62568 관리형 자격 증명 로딩 future를 Box로 감쌈 @charliemarsh-oai
- #62569 사용자 지정 상태 줄 행에 정렬 추가 @joesavona
- #62571 서빙 프로브에서 비동기 Guardian 점수 계산 유지 @jif-oai
- #62573 Cloud 스레드 라벨에 구름 이모지 사용 @bc-openai
- #62577 TUI 수식 블록에서 LaTeX 밑중괄호 렌더링 @etraut-openai
- #62582 관련 없는 마운트 경고가 있어도 macOS 설치 프로그램 정리 허용 @etraut-openai
- #62583 파일이 바뀌면 열린 사이드바 파일 미리보기 갱신 @fcoury-oai
- #62585 실행 중인 스레드에 갱신된 Guardian 정책 적용 @ioanbudea-OAI
- #62587 설정 진단용 스키마 선택을 한곳으로 모음 @charliemarsh-oai
- #62588 Guardian에 호스트가 고른 추론 제공자 지원 @XMLIU-oai
- #62589 요청과 rollout에서 누적 MCP 귀속 정보 제거 @owenlin0
- #62593 Windows 샌드박스 로그온 정책 실패 이유 설명 @zm-oai
- #62599 app-server `fs/readFile` 응답을 stdio로 스트리밍 @charliemarsh-oai
- #62601 일시적인 exec-server 연결 실패 재시도 @richardopenai
- #62602 턴 입력이 전달될 때 추가 컨텍스트 적용 @dylan-hurd-oai
- #62604 `CodexThread`에 현재 턴 수락 상태 노출 @keitht-openai
- #62607 명시적 Guardian 제공자로 Guardian V2 점수 계산 활성화 @XMLIU-oai
- #62609 스레드 재개 시 app-server 요청 재생에 배압(backpressure) 적용 @ztanner-oai
- #62610 설치 상태가 바뀌면 플러그인 추천 갱신 @zamoshchin-openai
- #62614 설정 재로드와 계정 변경 시 Guardian 정책 갱신 @rreichel3-oai
- #62615 메모리 내 실행 정책 규칙을 별도 crate로 분리 @charliemarsh-oai
- #62621 각 정산 경로에서 rollout 예산 결정 처리 @tz-openai
- #62624 TUI에서 슬래시 명령 인자 범위 매핑 공유 @imac-oai
- #62627 Guardian 모델 탐색을 백그라운드에서 재시도 @XMLIU-oai
- #62633 스레드 컨텍스트 ID 할당을 한곳으로 모음 @euroelessar
- #62635 요청·접두어 ID 처리를 `ThreadContextIds`로 모음 @euroelessar
- #62636 스레드 목록 조회 시 rollout 스캔 부담 감소 @dkovalenko-oai
- #62637 상태 줄 행에 가운데·끝 정렬 추가 @joesavona
- #62639 보존된 최종 답변 뒤로 큐 전용 메일을 미룸 @pash-openai
- #62640 executor Discovery V2 인벤토리를 턴 사이에 재사용 @TAFOYA-OAI
- #62641 저장된 MCP 도구 결과를 진행 중 턴 메모리에서 해제 @btraut-openai
- #62642 경고가 하나뿐이면 경고 이동 힌트 숨김 @imac-oai
- #62643 libdeflate로 npm 릴리스 tarball 축소 @imac-oai
- #62644 상속된 기록 공개 범위를 스레드 저장소에 전달 @owenlin0
- #62648 GNU coreutils가 있는 macOS에서 독립 실행형 릴리스 정리 수정 @fcoury-oai
- #62653 `fs/getMetadata`에서 파일 크기 반환 @fcoury-oai
- #62654 주입된 항목에 스레드·자식 보존 정책 추가 @vivi
- #62674 원격 시작 중 executor 기능 탐색 미리 수행 @TAFOYA-OAI
- #62675 V2 캐시 무효화 후 executor 기능 재스캔 강제 @TAFOYA-OAI
- #62677 명시적으로 고정한 기록을 이월 토큰 예산 밖에 둠 @vivi
- #62679 executor discovery V2 실패를 backoff로 재시도 @TAFOYA-OAI
- #62684 호스트가 선택한 분석 이벤트를 라우팅하도록 허용 @ding-oai
- #62687 붙여 넣은 이미지 파일을 임시 TUI 첨부로 복사 @etraut-openai
- #62690 관리자가 Codex 데몬 업데이트를 끌 수 있게 함 @etraut-openai
- #62691 TUI 작업 멘션을 표시 제목으로 매칭 @etraut-openai
- #62709 rollout 추적에서 에이전트 도구 호출과 전달된 메시지 연결 @cassirer-openai
- #62742 배압 상황에서 유휴 Responses WebSocket pong 전송 @charliemarsh-oai
- #62749 Responses WebSocket 쓰기 실패 후 서버 응답 복구 @charliemarsh-oai
- #62771 업로드가 막힌 동안에도 Responses WebSocket 메시지 읽기 @charliemarsh-oai
- #62807 재연결 시 TUI 스레드 전환 상태 초기화 @fcoury-oai
- #62808 모델이 고르던 Search MCP 라우팅 제거 @yitaoh-oai
- #62810 ChatGPT 턴 비용 텔레메트리에 USD 기본값 포함 @jfoo-oai
- #62820 Bazel 9.3.3으로 업그레이드 @ioanbudea-OAI
- #62824 설정 서버의 OAuth 탐색을 기본으로 켬 @vishnu-oai
- #62827 Guardian 보존 한도를 스레드 설정에 저장 @ioanbudea-OAI
- #62828 어시스턴트 메시지에 Guardian 보존 설정 적용 @ioanbudea-OAI
- #62829 보존된 사용자·발신자 증거에 탄력적 Guardian 예산 적용 @ioanbudea-OAI
- #62831 필수 훅이 실패하면 진행을 막을 수 있게 함 @rtaylor-oai
- #62833 MCP 도구 호출 결과를 추적에 기록 @tigrantsat-openai
- #62837 plugin add·list에서 관리형 클라우드 설정 로드 @mpc-oai
- #62840 TUI Markdown 스타일을 만들 때 구문 강조기 하나를 재사용 @charliemarsh-oai
- #62842 모든 멀티 에이전트 역할 지시에 같은 방식으로 태그 부착 @rhan-oai
- #62846 명시적 Guardian 검토에 평가 결과 반환 @swastik-oai
- #62849 도구 스키마·카탈로그 준비 시 메모리 할당 감소 @dkovalenko-oai
- #62852 Guardian 응답 재샘플링을 한 번으로 제한 @charliemarsh-oai
- #62854 HTTP 추적·지표용 OpenTelemetry 제공자를 따로 만듦 @charliemarsh-oai
- #62857 내장 Default 모드 지시를 Plan 모드 뒤로 미룸 @dylan-hurd-oai
- #62858 Agents 개요에서 Cloud 스레드를 최신 상태로 유지 @bc-openai
- #62859 설정 서버의 시작 OAuth 프로토콜 정의 @arnavpatidar-OAI
