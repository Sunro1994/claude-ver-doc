# Codex CLI v0.180.0

> 배포일: 2026-12-23
> 작성일: 2026-12-23

---

# 요약본

## 신기능 (6건)
- **추론 강도 플래그 `--effort`** — `codex exec` 와 `codex review` 에서 추론 강도를 명령줄로 바로 지정한다.
  - 로컬 실행은 `--verbosity` 와 `--reasoning-summary` 도 지원한다.
- **`codex exec` 실행별 직접 제어** — 로컬 `codex exec` 명령에서 서비스 등급, 승인 검토자, 웹 검색, 메모리 읽기를 직접 제어한다.
  - `--service-tier`, `--approvals-reviewer`, `--web-search` 플래그가 추가됐다.
- **자동 승인 검토 기본 적용** — 조건을 충족하는 `workspace-write` 세션은 자동 승인 검토가 기본값이 된다. 사용자가 명시한 검토자 설정과 관리형 정책은 그대로 존중한다.
- **장시간 MCP 작업 추적** — 오래 걸리는 MCP 작업을 완료될 때까지 따라가고, TUI 와 `codex exec` 에 실시간 진행 상황을 표시한다.
- **턴 실행 중 세션 전환** — 턴이 실행 중이어도 새 세션을 시작하거나, 이름 또는 ID 로 스레드를 재개하거나, 설정을 열 수 있다.
- **분할 화면 파일 링크 열기** — 분할 화면의 어느 채팅에서든 파일 링크를 연다. 로컬 문서와 미디어는 해당 데스크톱 앱에서 열리고, 소스 위치는 사이드바에 열린다.

## 개선/수정 (10건)
- **`/export` 메시지 누락 수정** — 대화 기록이 일부만 로드된 상태에서 메시지가 알림 없이 빠지던 문제를 고쳤다.
- **끊긴 Cloud 스레드 재개 개선** — 다시 열 때 이미 확인된 메시지를 재전송하지 않는다. 중단된 입력은 검토할 수 있게 보존한다.
- **자동 컨텍스트 압축 개선** — 턴 시작 전에 새로 들어올 프롬프트 텍스트까지 계산해 컨텍스트 초과를 줄인다.
- **Windows 외부 편집기 키 입력 수정** — Enter 와 Backspace 가 제대로 동작하지 않던 문제를 고쳤다.
- **RTL 렌더링 수정** — 오른쪽에서 왼쪽으로 쓰는 언어의 Markdown 표와, 인라인 hex 색상이 포함된 본문이 올바르게 표시된다.
- **Linux 샌드박스 권한 적용 수정** — 심볼릭 링크와 bind mount 를 거치는 경로에도 권한이 올바르게 적용된다. 동시에 실행 중인 샌드박스가 아직 사용 중인 마운트 지점을 제거하던 문제도 막았다.
- **OpenTelemetry 설정 예시 추가** — 공통 리소스 속성을 로그, 트레이스, 메트릭에 적용하는 예시를 문서에 추가했다.
- **MCP 작업 진행 알림 문서화** — app-server 클라이언트가 장시간 MCP 작업의 진행 상황을 받는 방법을 문서화했다.
- **프로젝트 설정 탐색 부하 감소** — Git 체크아웃 조회 결과를 재사용하고 설정 디렉터리를 동시에 확인한다.
- **TUI 진단 로그 기본 활성화** — 순환 방식의 진단 로그를 기본으로 기록하고, 진단 보고서에 최근 세션 로그를 포함한다.

## 이번 버전의 핵심 키워드
**"명령줄 제어 확대와 자동 승인 검토 기본화"** — `codex exec` 의 실행별 옵션을 크게 늘리고, 자동 승인 검토와 장시간 MCP 작업 추적으로 사람의 개입 없이도 매끄럽게 돌아가도록 다듬은 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.180.0 · 2026-12-23

## 신기능 (New Features)

- `codex exec` 와 `codex review` 에서 `--effort` 로 추론 강도를 설정한다. 로컬 실행은 `--verbosity` 와 `--reasoning-summary` 도 지원한다. (#68370, #68374, #68378)
- 로컬 `codex exec` 명령에서 서비스 등급, 승인 검토자, 웹 검색, 메모리 읽기를 직접 제어한다. (#68914, #68935, #68944, #68947)
- 조건을 충족하는 `workspace-write` 세션은 이제 자동 승인 검토를 기본으로 사용하며, 명시적인 검토자 선택과 관리형 정책을 존중한다. (#68884)
- Codex 가 장시간 실행되는 MCP 작업을 완료될 때까지 추적하고, TUI 와 `codex exec` 에 실시간 진행 상황을 표시한다. (#68372, #68972)
- 턴이 실행 중일 때 새 세션을 시작하거나, 이름 또는 ID 로 스레드를 재개하거나, 설정을 열 수 있다. (#68939)
- 분할 화면의 어느 채팅에서든 파일 링크를 열 수 있다. 로컬 문서와 미디어는 해당 데스크톱 앱에서 열리고, 소스 위치는 사이드바에 유지된다. (#68566, #68986, #68987)

## 버그 수정 (Bug Fixes)

- 대화 기록이 일부만 로드됐을 때 `/export` 가 메시지를 알림 없이 누락하던 문제를 수정했다. (#68976)
- 연결이 끊긴 Cloud 스레드를 다시 열 때 확인된 메시지를 재전송하지 않으며, 중단된 입력을 검토할 수 있도록 보존한다. (#68767)
- 자동 컨텍스트 압축이 이제 턴 시작 전에 들어올 프롬프트 텍스트를 계산에 포함해 컨텍스트 초과를 줄인다. (#68618)
- Windows 의 외부 편집기에서 Enter 와 Backspace 가 올바르게 동작하지 않던 문제를 수정했다. (#68642)
- Markdown 표와 인라인 hex 색상이 포함된 본문의 오른쪽에서 왼쪽 방향 렌더링을 바로잡았다. (#68760, #68908)
- 심볼릭 링크와 bind mount 전반의 Linux 샌드박스 권한 적용을 수정하고, 동시에 실행되는 샌드박스가 아직 사용 중인 마운트 지점을 제거하지 않도록 했다. (#68890, #68907)

## 문서 (Documentation)

- 공유 OpenTelemetry 리소스 속성을 로그, 트레이스, 메트릭에 적용하는 설정 예시를 추가했다. (#68881)
- app-server 클라이언트가 장시간 실행되는 MCP 작업의 진행 상황 업데이트를 받는 방법을 문서화했다. (#68972)

## 기타 작업 (Chores)

- Git 체크아웃 조회를 재사용하고 설정 디렉터리를 동시에 확인해 프로젝트 설정 탐색 부하를 줄였다. (#68969, #68970)
- 순환 방식의 TUI 진단 로그를 기본으로 활성화하고, 최근 세션 로그를 진단 보고서에 포함했다. (#68619, #68620)

## 변경 내역 (Changelog)

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.179.0...rust-v0.180.0

- #68367 JSON 동등성 검사를 `codex-utils-json-equality` 로 분리 @shaqayeq-openai
- #68370 `codex exec` 와 `codex review` 에 `--effort` 추가 @bc-openai
- #68372 작업(task)을 반환하는 MCP 도구 호출 지원 @callie-openai
- #68374 로컬 `codex exec` 와 `codex review` 에 `--verbosity` 추가 @bc-openai
- #68378 로컬 `exec` 와 `review` 에 `--reasoning-summary` 추가 @bc-openai
- #68384 가로챈 CONNECT 터널의 HTTPS 요청을 개별 검토 @viyatb-oai
- #68387 모델 메타데이터가 불완전할 때도 저장된 Daybreak 설정을 존중 @sayan-oai
- #68391 이미지 세부 예산 테스트와 Top Chats 테스트를 이름 있는 케이스로 분리 @dylan-hurd-oai
- #68392 직접 MCP 도구 호출의 혼합 출력에 대한 옵트인 지원 추가 @shaqayeq-openai
- #68393 분석 데이터 전송 실패와 큐 누락에 구조화된 경고 사용 @anorth-oai
- #68396 이미지 편집 호출을 참조 출처별로 집계 @verma-oai
- #68399 계정 전환 후 goal 턴에서 저장된 Daybreak 선택을 존중 @sayan-oai
- #68404 호스트 권한을 기능 출시 단계와 분리 @celia-oai
- #68422 관리형 설정과 기능 목록에 호스트 기능 정책 적용 @celia-oai
- #68425 `/cd` 와 관리형 worktree 생성 시 백그라운드 터미널 확인 수정 @etraut-openai
- #68431 설정 계층 병합 전에 호스트 기능 정책 적용 @celia-oai
- #68436 CLI 와 프로세스 내 app server 에서 기능 정책 준수 @celia-oai
- #68439 Windows 샌드박스 프로필 ACL 업데이트 중 공유 위반 방지 @zm-oai
- #68448 Windows 샌드박스 프로필 목록 조회를 읽기 권한 기준으로 제한 @zm-oai
- #68460 `config/read` 클라이언트가 출처 메타데이터를 받지 않도록 선택 가능 @btraut-openai
- #68467 `experimentalFeature/list` 에 이름 필터링과 간결한 응답 추가 @btraut-openai
- #68499 로컬 이미지·오디오 래퍼를 하네스 소속으로 표시 @jif-oai
- #68501 최종 답변 중 지연된 호스팅 응답에 대해 루트 에이전트를 깨움 @jif-oai
- #68505 nextest 에서 TUI `startup_idle_escape` 테스트를 격리 실행 @jif-oai
- #68507 SQLx 를 0.9.1 로 업그레이드하고 Git 패치 제거 @zm-oai
- #68510 로컬 이미지·오디오 준비 오류를 하네스 소속으로 표시 @jif-oai
- #68515 Seatbelt 규칙과 경로 바인딩을 함께 생성 @ioanbudea-OAI
- #68521 내장 리뷰 프롬프트와 사용자 지정 지침을 구분 @jif-oai
- #68553 확정된 설정 분석에 턴 컨텍스트 사용 @jif-oai
- #68557 모델 샘플링 전에 초기 턴 입력을 해제 @jif-oai
- #68559 도구 호출 생성 시 응답 항목을 빌려 사용(borrow) @jif-oai
- #68566 분할 TUI 의 어느 채팅에서든 파일 미리보기 열기 @fcoury-oai
- #68567 Linux 에서 터미널 재개 토큰을 제자리에서 삭제 @fcoury-oai
- #68585 이미지 생성 시 불필요한 대화 기록 읽기 방지 @jif-oai
- #68594 추론 재현을 위해 샘플링 단계와 직접 의존성 추적 @jif-oai
- #68595 자격 증명 파일 마스킹을 위한 Linux 샌드박스 실행 준비 @viyatb-oai
- #68597 unified exec 에서 프로세스 ID 가 너무 일찍 재사용되는 것을 방지 @jif-oai
- #68616 Codex Recap 이 이 기기에 저장된 세션을 사용한다는 점을 명확히 표시 @etraut-openai
- #68618 턴 시작 전 자동 압축에서 대기 중인 사용자 텍스트를 계산에 포함 @jif-oai
- #68619 TUI 실행마다 순환 진단 로그를 기본으로 기록 @etraut-openai
- #68620 진단 보고서에 최근 TUI 세션 로그 첨부 @etraut-openai
- #68621 내장 app server 용 재사용 가능한 SQLite 저장소 추가 @etraut-openai
- #68629 내장 app server 가 SQLite 시작과 복구를 담당 @etraut-openai
- #68630 도구 런타임에서 중복된 `Sandboxable` 트레이트 제거 @ioanbudea-OAI
- #68635 재개된 스레드에 Daybreak 프로그램 전파 적용 @sayan-oai
- #68636 `CONNECT` 이후 각 MITM 요청마다 호스트 정책 재확인 @viyatb-oai
- #68637 `workload_grants` 를 단일 관리형 요구 사항으로 처리 @nicksteele-oai
- #68641 OpenAI 카탈로그에서 빠진 모델에 번들 설정 사용 @sayan-oai
- #68642 Windows 외부 편집기의 Enter 와 Backspace 수정 @etraut-openai
- #68643 재개 선택기의 디렉터리 필터 범위를 소유 백엔드로 한정 @etraut-openai
- #68646 대기 중인 메시지별 Daybreak 선택 보존 @eagle-oai
- #68649 필터링된 Command Center 목록 전체에서 Cloud 작업 미리 로드 @bc-openai
- #68650 워크로드 ID 토큰 교환 응답에 JSON 객체를 필수로 요구 @nicksteele-oai
- #68651 터미널이 `•` 를 두 칸으로 렌더링할 때 TUI 메시지 텍스트 보존 @etraut-openai
- #68654 알 수 없는 ChatGPT 모델에 번들 기본값 사용 @sayan-oai
- #68655 `Esc Esc` 툴팁에서 "type" 대신 "press" 사용 @bc-openai
- #68656 번들 클라이언트 키가 있는 빌드에서 Statsig 게이트를 기본 활성화 @iceweasel-oai
- #68658 `mxc-sdk` 를 1.1.0 에서 1.2.0 으로 업데이트 @iceweasel-oai
- #68659 5초 후 TUI 훅 상태에 경과 시간 표시 @zm-oai
- #68662 포크된 에이전트에서 중복된 추론 강도 업데이트 방지 @rhan-oai
- #68663 멘션 해석 시 비동기 질문 텍스트를 문자 그대로 유지 @imac-oai
- #68664 Windows MXC 실행 실패를 구분된 종료 코드로 보고 @iceweasel-oai
- #68665 `incremental_exec_tools` 를 기본 활성화 @akira-oai
- #68666 워크로드 ID 권한 부여를 위한 일회성 브로커 교환 추가 @nicksteele-oai
- #68671 등록된 환경의 파일을 위한 `env://` URI 추가 @zm-oai
- #68674 롤아웃 이미지용 중복 제거 SQLite 저장소 추가 @dkovalenko-oai
- #68676 macOS TUI 사이드바 미리보기의 Show in Finder 수정 @fcoury-oai
- #68677 Codex 자격 증명 보안 저장이 실패한 위치와 이유 보고 @celia-oai
- #68680 Linux 샌드박스 프로필에서 자격 증명 파일 마스킹 준수 @viyatb-oai
- #68684 보고된 스레드의 로그에 느리거나 실패한 훅의 소요 시간 포함 @zm-oai
- #68685 페이지로 나뉜 롤아웃 이미지를 콘텐츠 해시로 저장하도록 지원 @dkovalenko-oai
- #68687 `PathUri` 에서 경로를 결합할 때 네이티브 파일명 보존 @zm-oai
- #68690 CLI 가 지원하면 TypeScript SDK 에서 `--effort` 를 우선 사용 @bc-openai
- #68691 지속형 Guardian 섀도 리뷰용 메일박스 인터페이스 추가 @felixxia-oai
- #68692 지속형 섀도 리뷰 전반에서 하나의 Guardian v3 스레드 공유 @felixxia-oai
- #68693 지속형 Guardian 검토자를 위해 구독한 게시물을 큐에 추가 @felixxia-oai
- #68695 지속형 Guardian v3 섀도 리뷰 지원 @felixxia-oai
- #68696 `codex app-server` 에 `--forced-login-method` 추가 @bc-openai
- #68698 TUI 에서 페이지를 불러올 때 지속형 goal 타이머의 정렬 유지 @etraut-openai
- #68699 CLI 버그 보고에 모델 요청과 응답 공유 지원 @thorvald-oai
- #68701 부분 TUI 대화 기록을 입력창 위에 정렬 @bc-openai
- #68702 호스트 스킬 카탈로그에서 중복된 `skills.read` 핸들 숨김 @adaley-openai
- #68704 로컬 롤아웃용 이미지 blob 저장소를 옵트인으로 추가 @dkovalenko-oai
- #68714 일반 GCP Responses 에 `incremental_tools` 사용 @akira-oai
- #68719 위임과 자동화 프롬프트를 도구 결과와 구분 @charliemarsh-oai
- #68727 증분 도구 윈도에서 최상위 지침 렌더링 생략 @dkovalenko-oai
- #68728 턴 내에서 최상위 도구 선언과 해시 캐시 @dkovalenko-oai
- #68734 TUI 전반에서 GPT 모델 이름 표기 통일 @etraut-openai
- #68748 긴 토큰이 있는 TUI 명령의 Bash 구문 강조 생략 @etraut-openai
- #68750 옵트인 TUI 세션 레코더 제거 @etraut-openai
- #68751 해결된 서브에이전트 앱 로그인 프롬프트를 TUI 에서 닫음 @etraut-openai
- #68753 Code Mode 도구 입력 시그니처에 숫자 범위 표시 @bz-openai
- #68760 TUI 에서 인라인 hex 색상이 있는 오른쪽에서 왼쪽 방향 본문 렌더링 @etraut-openai
- #68763 TUI 에서 연결별로 Cloud 스킬 캐시 @bc-openai
- #68767 끊긴 Cloud 스레드를 다시 열 때 대기 중인 입력 조정 @bc-openai
- #68771 비어 있는 레거시 사용자 메시지의 텍스트 요소 보존 @btraut-openai
- #68802 재선택 시에도 위임된 실행기 바인딩을 서로 구분되게 유지 @jif-oai
- #68805 주입된 응답 항목의 파싱·검증 헬퍼 분리 @vivi
- #68810 Guardian 섀도 테스트의 트레이싱 레지스트리를 SQLite 워커와 공유 @jif-oai
- #68815 스레드 검색 시 사용자 ripgrep 설정 무시 @jif-oai
- #68816 턴 메타데이터용 제한된 롤아웃 스캔을 블로킹 워커로 이동 @jif-oai
- #68822 메모리 검색 윈도를 선형 시간에 필터링 @jif-oai
- #68825 성공한 exec-server 프로세스의 샌드박스 거부 확인 생략 @jif-oai
- #68826 메시지 기록 메타데이터를 단일 블로킹 작업으로 스캔 @jif-oai
- #68845 각 에이전트 메시지의 파일 환경 캡처 @charliemarsh-oai
- #68854 Guardian 점수 산정 범위를 각 도구 호출을 실행한 모델 선택으로 한정 @charliemarsh-oai
- #68855 Node REPL 검토에 호출을 실행한 모델의 설정 사용 @charliemarsh-oai
- #68856 Guardian 분류기 지침이 달라도 모델 전환 허용 @charliemarsh-oai
- #68858 자식이 작업 공간을 재정의할 때 상속된 실행기 보존 @jif-oai
- #68872 스레드 미리보기와 TUI 에 예약 작업 지침 표시 @charliemarsh-oai
- #68880 턴 분석에 세분화된 승인 설정 기록 @ioanbudea-OAI
- #68881 Codex 설정에서 사용자 지정 OTLP 리소스 속성 지원 @henzelmann-oai
- #68884 조건을 충족하는 workspace-write 세션에 자동 검토를 기본 적용 @jif-oai
- #68886 마지막 steer 가 확인됐을 때의 TUI 중단 알림 수정 @jif-oai
- #68887 종료 중 늦게 도착한 에이전트 메시지가 세션을 깨우는 것을 방지 @jif-oai
- #68890 동시 실행 전반에서 공유 Linux 샌드박스 마운트 지점 유지 @viyatb-oai
- #68905 느린 터미널에서 Codex Recap 캡션을 계속 표시하고 로딩 반응성 유지 @etraut-openai
- #68906 Bedrock Mantle 코멘터리 재현 시 빈 주석 보존 @akira-oai
- #68907 bind mount 와 심볼릭 링크 별칭 전반에서 Linux 샌드박스 거부 유지 @viyatb-oai
- #68908 TUI 에서 오른쪽에서 왼쪽 방향 Markdown 표 렌더링 @etraut-openai
- #68914 새 로컬 대화용으로 `codex exec` 에 `--service-tier` 추가 @bc-openai
- #68916 TUI 에 닫을 수 있는 게이트웨이 조직 공지 표시 @xli-oai
- #68921 WebRTC 세션 핸들에서 `ApplyAnswer` 메시지 생성 @jiahao-oai
- #68923 MCP 위젯 리소스 읽기를 위젯을 연 계정으로 라우팅 @victor-openai
- #68926 자격 증명 누락을 보고하기 전에 macOS 생체 인증 확인 @chatgpt-codex-connector[bot]
- #68927 TUI 대화 기록 그룹에서 최신 도구 호출 라벨만 유지 @bc-openai
- #68931 사용자 검토가 필요한 앱 동작을 호스트가 스레드별로 차단하도록 허용 @rhan-oai
- #68932 엔드포인트 클록이 멈춰도 Windows 마이크 캡처가 계속 동작하도록 유지 @bc-openai
- #68933 뒤섞인 프로세스 출력에 대한 자격 증명 마스킹 추가 @viyatb-oai
- #68935 로컬 `codex exec` 명령에 `--approvals-reviewer` 추가 @bc-openai
- #68939 활성 TUI 턴 중 세션 전환과 설정 메뉴 허용 @bc-openai
- #68943 이름으로 읽는 카탈로그에서 클라우드·실행기 스킬 경로 생략 @adaley-openai
- #68944 로컬 `codex exec` 명령에 `--web-search` 추가 @bc-openai
- #68947 `codex exec` 가 호출별로 메모리 읽기를 제어하도록 허용 @bc-openai
- #68950 `/analytics` 에서 개인 계정의 요금제 이력을 항상 표시 @fcoury-oai
- #68953 TUI 와 app server 의 실시간 통화 설정 리팩터링 @jiahao-oai
- #68959 턴 분석에 명시적 Windows MXC 옵트아웃 기록 @iceweasel-oai
- #68960 MDM 등록 게이트웨이에서 MDM 과 서버의 제공자 허용 목록 결합 @arnavpatidar-OAI
- #68961 도구 시작 시점의 기록 스냅샷을 MCP 메타데이터 제공자와 공유 @pakrym-oai
- #68967 지속형 턴 알림에 남은 비용 단위 표시 @jif-oai
- #68969 프로젝트 신뢰 확인에 Git 체크아웃 탐색 결과 재사용 @zm-oai
- #68970 프로젝트 탐색 중 `.codex` 디렉터리를 동시에 확인 @zm-oai
- #68972 작업 기반 MCP 도구 호출의 실시간 진행 상황 표시 @callie-openai
- #68974 패키징된 실행기 시작 smoke 테스트에서 Statsig 게이트 비활성화 @charliemarsh-oai
- #68975 Windows 샌드박스 파일 시스템 재정의 해석을 중앙화 @ioanbudea-OAI
- #68976 TUI 대화 기록 내보내기가 메시지를 알림 없이 누락하는 것을 방지 @bc-openai
- #68979 새 스레드의 추론 강도 기준으로 첫 요청 사용 @rhan-oai
- #68980 네이티브 V2 워커의 공유 비용 예산 범위를 루트 턴으로 한정 @jif-oai
- #68986 TUI 대화 기록 파일 링크를 Rex 이외로 확장 @fcoury-oai
- #68987 로컬 TUI 대화 기록 파일 링크를 파일 유형별로 라우팅 @fcoury-oai
- #68988 `--worktree` 를 거부하는 명령의 도움말에서 해당 옵션 숨김 @etraut-openai
- #68989 TUI 입력창의 Vim Normal 모드에서 깜박이지 않는 블록 커서 표시 @bc-openai
- #68992 유효하지 않은 gRPC 상태 수신 시 클라우드 클라이언트 연결 폐기 @bc-openai
- #68993 턴 입력 기록을 통합하고 작업 실행을 워커로 중앙화 @jif-oai
- #68998 app server 가 생성된 이미지를 작업 공간에 저장하도록 허용 @aramesh117-oai
- #68999 형식이 잘못된 gRPC 상태 수신 시 클라우드 읽기와 초기 `Attach` 설정 재시도 @bc-openai
- #69001 번들 및 호스팅 `review-agent` 스킬 중복 제거 @willwang-openai
- #69005 TUI 의 `/usage` 가 활성 계정과 제공자를 따르도록 변경 @abhinav-oai
- #69008 활성화 전에 원격 플러그인 번들과 영수증을 함께 스테이징 @TAFOYA-OAI
- #69012 이름을 확보하기 전에 `fs/createUniqueDirectory` 가 실패하면 보고 @charliemarsh-oai
- #69017 각 단계에서 캡처한 설정에 따라 기록 노트를 제한 @won-openai
- #69018 Code Mode 에서 모델이 기록·노트 도구를 옵트인하도록 허용 @won-openai
- #69025 원시 값을 노출하지 않고 형식이 잘못된 Cloud gRPC 상태를 로깅 @bc-openai
- #69026 재연결 시 만료되거나 거부된 실행기 랑데부 URL 갱신 @richardopenai
- #69031 캐시된 원격 플러그인에 2단계 조정 추가 @TAFOYA-OAI
- #69032 호스팅 기록과 노트에 `harness_v1` 지원 @jif-oai
