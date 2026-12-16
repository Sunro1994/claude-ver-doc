# Codex CLI v0.178.0

> 배포일: 2026-12-15
> 작성일: 2026-12-16

---

# 요약본

## 신기능 (6건)
- **새 채팅 기본 모델 GPT-6.3 Astra** — 모델을 따로 설정하지 않은 대상 개인·비즈니스 계정은 새 채팅을 GPT-6.3 Astra로 시작한다.
  - **Try in this thread** 를 고르면 저장된 기본 모델은 그대로 두고 이 채팅에서만 바꿔 쓴다.
- **`/goal`·`/persistent` 지속 모드** — 지원되는 채팅에서는 `/goal` 만 먼저 입력하고 작업 내용을 따로 보낼 수 있다.
  - `/persistent` 로 지속 모드(Persistent mode)를 켜고 끈다.
  - 지금 진행 중인 턴은 `Tab` 으로 방향을 바꾼다. 턴이 대기(sleep) 중이어도 된다.
- **Windows Cloud 채팅 지원** — 실험 기능인 `/agents` 연동으로 Windows에서도 Cloud 채팅을 연다.
  - Cloud 채팅에서 `$` 를 입력하면 업로드한 스킬, ChatGPT 기본 제공 스킬, 설치한 플러그인의 스킬 중에서 고를 수 있다.
- **사용자 정의 MCP 하단 표시줄** — 로컬 채팅에서는 `/statusline` 에서 사용자 정의 MCP 하단 표시줄(footer)을 고를 수 있다. 실험 설정을 켜거나 Codex를 재시작할 필요가 없다.
- **월간 지출 표시와 한도 경고** — 지원되는 공급자와 게이트웨이를 쓰면 `/status` 가 이번 달 지출액을 보여 준다. 지출 한도의 70%와 85%에 이르면 경고한다.
- **`codex exec --json` 출력 보강** — 그동안 빠졌던 도구 호출, 훅(hook) 프롬프트, 서브에이전트 활동을 출력한다. 경고에 표시를 붙여 스크립트가 오류와 구분할 수 있게 한다.

## 개선/수정 (10건)
- **채팅 전환 시 권한 유지** — 채팅을 전환·재개·포크해도 채팅마다 권한과 작업 폴더가 유지된다. 재연결 뒤 권한이 바뀌었는지 확인하지 못하면 대기 중인 프롬프트를 보내지 않고 붙잡아 둔다.
- **`exec resume`·`exec fork` 설정 유지** — `codex exec resume` 와 `codex exec fork` 는 따로 지정하지 않는 한 저장된 모델·공급자·추론 강도를 그대로 쓴다. 두 명령 모두 파이프로 넘긴 입력을 명시한 프롬프트 뒤에 붙인다.
- **`codex exec` 목표 대기** — 목표(goal)가 진행 중이면 후속 턴이 끝날 때까지 기다린 뒤 최종 답을 돌려준다.
- **Cloud 재연결 복구** — 다시 연결하면 놓친 답변을 되찾고, 작성 중인 초안은 계속 고칠 수 있다. 전달됐는지 알 수 없는 메시지는 보내지 않고 사용자가 확인하도록 붙잡아 둔다.
- **샌드박스 메타데이터 보호** — Linux·macOS 샌드박스는 쓰기 허용 폴더가 서로 겹쳐도 보호 대상인 작업 공간 메타데이터를 읽기 전용으로 유지한다.
- **MCP 자식 프로세스 정리** — Unix에서는 Codex가 종료할 때나 시작에 실패했을 때 로컬 MCP 서버가 남긴 자식 프로세스를 정리한다.
- **상태 표시줄 가이드** — Codex 클라이언트가 지원하는 UI 요소를 확인하는 방법과 구버전 클라이언트를 다루는 방법을 설명한다.
- **app-server 레퍼런스** — 채팅 기록을 읽을 때 이미지와 도구 출력을 필요한 때에만 불러오는 방법을 보여 준다.
- **구형 CPU 지원** — Linux x86-64 musl 빌드는 AVX나 BMI2가 없는 구형 CPU에서도 실행된다.
- **exec 서버 동시 처리** — exec 서버는 이제 기본으로 연결 하나당 요청을 최대 32개까지 동시에 처리한다. 파일 변경과 프로세스별 표준 입력 쓰기는 계속 순서대로 처리한다.

## 이번 버전의 핵심 키워드
**"GPT-6.3 Astra 기본화와 지속 모드, 그리고 채팅별 권한·설정 보존"** — 새 기본 모델과 `/goal`·`/persistent` 장시간 작업 흐름을 들여오고, 채팅을 전환·재개·포크할 때 권한·모델 설정이 바뀌지 않게 막는다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.178.0 · 2026-12-15

## 새 기능

- 모델을 설정하지 않은 대상 개인·비즈니스 계정은 새 채팅이 기본으로 GPT-6.3 Astra를 쓴다. **Try in this thread** 를 고르면 저장된 기본값은 바꾸지 않고 이 채팅만 전환한다. (#67276, #67370, #67380)
- 지원되는 채팅에서는 `/goal` 만 먼저 실행한 뒤 작업 내용을 보낼 수 있다. `/persistent` 로 지속 모드(Persistent mode)를 켜고 끄며, 현재 턴이 대기(sleep) 중이어도 `Tab` 으로 방향을 바꿀 수 있다. (#67312, #67313, #67314, #67315)
- Windows 사용자는 이제 실험 기능인 `/agents` 연동으로 Cloud 채팅을 열 수 있다. Cloud 채팅에서 `$` 를 입력하면 업로드한 스킬, ChatGPT 기본 제공 스킬, 설치한 플러그인의 스킬을 고를 수 있다. (#66826, #66867, #66941, #67294)
- 로컬 채팅에서 실험 설정을 켜거나 Codex를 재시작하지 않고도 `/statusline` 에서 사용자 정의 MCP 하단 표시줄을 고를 수 있다. (#66774)
- 지원되는 공급자와 게이트웨이를 쓰면 `/status` 가 월간 지출을 보여 준다. 지출 한도의 70%와 85%에 이르면 Codex가 경고한다. (#66752, #66772, #66783)
- `codex exec --json` 이 그동안 빠졌던 도구 호출, 훅 프롬프트, 서브에이전트 활동을 출력한다. 경고에도 표시를 붙여 스크립트가 오류와 구분할 수 있게 한다. (#66906)

## 버그 수정

- 채팅을 전환·재개·포크해도 채팅마다 권한과 작업 폴더가 유지된다. 재연결 뒤 권한 변경을 확인하지 못하면 Codex가 대기 중인 프롬프트를 붙잡아 둔다. (#67507, #67508, #67511, #67512, #67519)
- `codex exec resume` 와 `codex exec fork` 는 따로 지정하지 않는 한 저장된 모델·공급자·추론 강도를 유지한다. 두 명령 모두 이제 파이프로 넘긴 입력을 명시한 프롬프트 뒤에 붙인다. (#66960, #67523)
- `codex exec` 는 진행 중인 목표의 후속 턴이 끝날 때까지 기다린 뒤 최종 답을 돌려준다. (#66928)
- Cloud에 다시 연결하면 놓친 답변을 되찾고 초안을 계속 편집할 수 있다. 메시지가 전달됐는지 알 수 없으면 Codex가 사용자 확인을 위해 붙잡아 둔다. (#67295, #67361)
- Linux·macOS 샌드박스는 쓰기 가능한 폴더가 겹쳐도 보호 대상인 작업 공간 메타데이터를 읽기 전용으로 유지한다. (#66733, #67048, #67096)
- Unix에서는 Codex가 이제 종료 시나 시작 실패 뒤 로컬 MCP 서버가 남긴 자식 프로세스를 정지시킨다. (#66779)

## 문서

- 사용자 정의 상태 표시줄 가이드가 Codex 클라이언트가 지원하는 UI 요소를 확인하는 방법과 구버전 클라이언트를 다루는 방법을 설명한다. (#66773)
- app-server 레퍼런스가 채팅 기록을 읽을 때 이미지와 도구 출력을 필요할 때 불러오는 방법을 보여 준다. (#66785, #67260)

## 잡무

- Linux x86-64 musl 빌드가 이제 AVX나 BMI2가 없는 구형 CPU에서도 실행된다. (#66998)
- exec 서버가 이제 기본으로 연결 하나당 요청을 최대 32개까지 동시에 처리한다. 파일 변경과 각 프로세스 표준 입력 쓰기는 계속 순서대로 실행된다. (#66666, #67159, #67263)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.177.0...rust-v0.178.0

- #66606 호스팅된 턴을 넘겨받는 동안 에이전트 메시지를 보존 @jif-oai
- #66608 `aws-config` 를 1.8.13으로 올림 @andy-tang-oai
- #66615 exec-server 파일 열기를 안전하게 취소할 수 있게 함 @anp-oai
- #66620 MCP 도구 호출 이벤트 헬퍼를 리소스 작업과 공유 @jif-oai
- #66624 Guardian 체크포인트 복구 기대 동작을 명시 @jif-oai
- #66626 네트워크 승인을 텔레메트리 결과와 함께 처리 @jif-oai
- #66630 `view_image` 세부 정보·해상도 테스트 통합 @jif-oai
- #66631 생성된 이미지를 스레드 턴 메타데이터에 노출 @btraut-openai
- #66635 컨텍스트 사용자 메시지의 레거시 경고 감지를 통합 @jif-oai
- #66636 대화 기록의 도구 호출·출력 매칭을 한곳으로 모음 @jif-oai
- #66637 세마포어로 세션 네트워크 승인을 순서대로 처리 @jif-oai
- #66638 도구 호출 메타데이터 필터링 시 불필요한 복제 제거 @jif-oai
- #66639 지원되지 않는 이미지·오디오를 한 번에 정규화 @jif-oai
- #66640 색이 입혀진 배경에서도 TUI 프롬프트 글자를 읽기 쉽게 유지 @fcoury-oai
- #66644 선택한 뷰의 백엔드 기준으로 TUI 대화를 라우팅 @bc-openai
- #66647 네트워크 승인 읽기가 세션 정책 커밋을 기다리는지 테스트 @jif-oai
- #66650 Guardian 프로브 비교 지표 추가 @jif-oai
- #66651 안전 버퍼링 재시도 확인 스냅샷 안정화 @jif-oai
- #66656 중간 활동을 턴 메타데이터에 요약 @btraut-openai
- #66664 exec-server 쓰기·복사에서 FIFO 대상 거부 @jif-oai
- #66666 exec-server에서 파일 시스템 변경 순서 보존 @jif-oai
- #66668 unified exec에서 명령 출력 복사 회피 @jif-oai
- #66669 멀티 에이전트 도구 간 JSON 출력 처리 공유 @jif-oai
- #66672 턴 diff 갱신 시 경로 처리 감소 @jif-oai
- #66675 Codex 업그레이드 후에도 Linux 샌드박스 헬퍼 고정 @iceweasel-oai
- #66676 오류 후에도 오래된 헬퍼 디렉터리 정리를 계속 @chess-oai
- #66678 서브에이전트 활동을 스레드 턴 메타데이터에 노출 @btraut-openai
- #66685 동기 리뷰와 비동기 채점이 Guardian 탄력 한도를 공유 @ioanbudea-OAI
- #66686 기준 저장소에서 Git replacement ref 무시 @andy-tang-oai
- #66689 거부된 설정 서버 OAuth 권한 부여를 시작 시 복구 @vishnu-oai
- #66691 수집되지 않은 Code Mode 셀을 사용 불가로 보고 @euroelessar
- #66692 웹 검색 세부 정보를 항목당 턴 메타데이터 레코드 하나로 묶음 @btraut-openai
- #66693 콜드 재개 시 기본 WebSocket 워밍업 사용 @bkotsopoulos
- #66696 macOS 릴리스 서명·검증을 composite action으로 분리 @tarunoai
- #66699 TUI 트리 레이아웃의 고유 높이 측정값 캐시 @joesavona
- #66700 MCP 바인딩 캡처에서 JSON 크기 텔레메트리 제거 @dkovalenko-oai
- #66701 스레드가 Search MCP를 못 쓰면 기본 웹 검색으로 대체 @willson-oai
- #66702 로컬 Apps 게이트웨이를 통한 Search MCP 허용 @willson-oai
- #66707 Windows CI 설정과 파일 시스템 회귀 테스트 갱신 @chess-oai
- #66710 MCP 호출 진행 중에도 Apps 도구 카탈로그 갱신 반영 @fahad-OAI
- #66713 일시적인 WinGet 포크 동기화 실패 재시도 @imac-oai
- #66714 첫 제출 후 TUI 시작 안내 팁 닫기 @imac-oai
- #66721 명령 인증 모델 공급자에서 Daybreak 지원 @pash-openai
- #66723 `command/exec` 작업 공간 쓰기를 선택한 프로젝트로 한정 @dkovalenko-oai
- #66724 요청 준비 헬퍼 분리와 프리웜 테스트 제어 추가 @bkotsopoulos
- #66725 훅 입력에 선택형 작업 공간 루트 추가 @Aismit
- #66731 클라이언트 연결이 끊기면 일회성 퍼지 파일 검색 취소 @chess-oai
- #66732 턴·도구 호출 ID를 시간 공급자에 전달 @euroelessar
- #66733 작업 공간 메타데이터에 대한 샌드박스 쓰기 보호 강화 @viyatb-oai
- #66734 파일 시스템 감시 정리가 `SessionEnd` 훅을 지연시키지 않게 함 @etraut-openai
- #66735 네트워크 프록시에 테스트 전용 자격 증명 파일 마스커 추가 @viyatb-oai
- #66736 VTE 0.76.0의 SSH 환경에서 기본 스크롤백 보존 @apanasenko-oai
- #66737 네이티브 Cloud 세션에서 기본 상태 표시줄 사용 @joesavona
- #66738 사용자 정의 TUI 상태 표시줄에 app-server 정책 적용 @joesavona
- #66740 루트 Persistent 턴에 모델 카탈로그 시간 예산 추가 @rka-oai
- #66742 초기 인벤토리 동기화 후 플러그인 추천 재검증 @apanasenko-oai
- #66743 스킬 탐색 시 파일 시스템 작업 감소 @chess-oai
- #66744 활성 모델용 Search MCP 도구 탐색 @fahad-OAI
- #66749 루트 쓰기 프로필에 샌드박스 모드 허용 목록 적용 @aionescu-oai
- #66750 HTTP MCP 탐색에서 executor 설정 읽기 재사용 @won-openai
- #66752 TUI에 사용자 정의 공급자 월간 지출 표시 @alexsong-oai
- #66753 선택한 환경에서 이미지 편집 경로 해석 @sayan-oai
- #66758 app-server 턴 메타데이터에 파일 편집 노출 @btraut-openai
- #66761 Cloud 스레드 이름을 첫 저장 프롬프트로 지정 @bc-openai
- #66762 Codex 터미널 간 실시간 음성 인계 @bc-openai
- #66763 확정된 TUI 키맵을 입력창과 편집기에서 공유 @bc-openai
- #66766 스레드 cwd가 정확히 일치하면 파일 시스템 정규화 생략 @charliemarsh-oai
- #66770 모델 컨텍스트 파싱 시 도구 완료 페이로드 축소 @owenlin0
- #66771 엔진 시간을 턴 임계 경로의 샘플링에 귀속 @akak-oai
- #66772 TUI에서 공급자 월간 지출 한도 접근 경고 @alexsong-oai
- #66773 UI 확장용 TUI 렌더링 규약에 버전 부여 @joesavona
- #66774 사용자 정의 MCP 상태 표시줄 공급자를 기본으로 활성화 @joesavona
- #66775 인라인 오디오의 컨텍스트 토큰 추정 개선 @wei-openai
- #66779 Unix에서 로컬 stdio MCP 하위 프로세스 정리 @charliemarsh-oai
- #66782 ChatGPT 모바일 원격 제어에서 MCP 시작 알림 생략 @apanasenko-oai
- #66783 관리형 게이트웨이에서 사용량·지출 한도 읽기 @alexsong-oai
- #66784 Windows 샌드박스 설정에서 구성된 읽기 루트 적용 @zm-oai
- #66785 app-server 스레드 기록 목록에서 인라인 이미지 지연 로드 @prajna-oai
- #66789 TUI 스레드 전환 시 서브에이전트·사이드 채팅 뷰 보존 @bc-openai
- #66792 Agents Overview 검색어 편집 시 첫 기록 묶음 재사용 @bc-openai
- #66793 Windows 데몬 시작 시 PID 파일 게시 수정 @etraut-openai
- #66794 Agent Command Center에 `g`·`G` 이동 추가 @bc-openai
- #66796 TUI에서 Cloud 플러그인·커넥터 멘션 보존 @bc-openai
- #66798 재개 간 캐시 재사용을 위한 스레드 항목 리비전 노출 @jimmyl-oai
- #66812 app-server 턴 메타데이터에 MCP 도구 호출 노출 @btraut-openai
- #66818 호스트가 앱 도구 사전 승인을 끌 수 있게 함 @rhan-oai
- #66826 Cloud TUI 스레드에서 업로드한 스킬 멘션 지원 @bc-openai
- #66830 app-server 테스트의 JSON-RPC 응답 매칭 수정 @euroelessar
- #66831 TUI에서 스레드 이름 변경 즉시 표시 @bc-openai
- #66839 단독 서브에이전트 압축의 완료 보고 억제 @jif-oai
- #66848 조건부 인터럽트 테스트에서 사용자 입력을 대기열에 유지 @jif-oai
- #66860 Cloud로 전환하는 동안 TUI 프롬프트를 대기열에 보관 @bc-openai
- #66867 Windows TUI에서 실험용 Cloud 백엔드 활성화 @bc-openai
- #66900 새 세션 로딩 중에도 Command Center 독 표시 유지 @imac-oai
- #66901 Command Center에 작업 시작 진행 상황 표시 @imac-oai
- #66903 TUI 대화 기록의 줄 스크롤을 묶어서 처리 @etraut-openai
- #66904 세션 명령에서 로컬 `codex exec` 세션을 이름으로 찾기 @etraut-openai
- #66906 `codex exec --json` 에서 도구·서브에이전트 활동을 더 많이 보고 @etraut-openai
- #66907 로컬 CLI 스레드용 선택형 Search MCP 설정 추가 @willson-oai
- #66924 app-server 턴 메타데이터에 도구 카드 노출 @btraut-openai
- #66925 Guardian 직접 리뷰 준비를 명시적으로 처리 @swastik-oai
- #66926 기록된 네이티브 에이전트 호출의 Guardian 리뷰 지원 @swastik-oai
- #66928 활성 목표 턴 동안 codex exec 실행 유지 @etraut-openai
- #66931 데몬 시작 지표에서 app-server 조기 종료 분류 @etraut-openai
- #66932 네이티브 Cloud 스레드에 표시 전용 미리보기 추가 @bc-openai
- #66934 일시적인 rusty_v8 릴리스 에셋 다운로드 실패 재시도 @imac-oai
- #66935 그룹화된 스킬 카탈로그용 플러그인 메타데이터 추가 @adaley-openai
- #66936 `skills.read` 가 호스트 스킬을 이름으로 열 수 있게 함 @adaley-openai
- #66937 겹친 전각 글리프로 드러난 스타일 적용 공백 다시 그리기 @fcoury-oai
- #66941 Cloud 스레드에서 설치한 플러그인 스킬 멘션 지원 @bc-openai
- #66943 Linux 샌드박스 작업을 실행한 프로세스에 묶어 둠 @jackz100
- #66947 턴 메타데이터에 호스팅 MCP 도구 카드 추가 @btraut-openai
- #66951 서버가 버퍼링을 해제하면 안전 버퍼링 UI 숨김 @jif-oai
- #66956 ChatGPT 계정 기준으로 정책 탐색 라우팅 @jackz100
- #66958 Guardian 리뷰어에게 제안된 작업을 실행하지 말라고 지시 @felixxia-oai
- #66960 `codex exec` 에서 저장된 모델 설정 보존 @etraut-openai
- #66966 `skills.read` 를 쓸 수 있으면 호스트 스킬을 이름으로 나열 @adaley-openai
- #66968 HTTPS 프록시를 통해 파일 기반 자격 증명 중계 @viyatb-oai
- #66969 최종 사용량 제한 오류에 재시도 안내 표시 @etraut-openai
- #66970 TUI에서 활성 Tempest 리뷰 활성화 @bc-openai
- #66971 기본 셸 감지를 비동기 워커 밖으로 옮김 @zm-oai
- #66972 플러그인 로드 시 탐색된 스킬 루트 재사용 @zm-oai
- #66973 인증된 게이트웨이를 통해 OpenAI 자격 증명 전달 @smurching-oai
- #66974 macOS Cargo 릴리스 빌드에서 rusty_v8 Git 서브모듈 생략 @imac-oai
- #66979 반복된 기능 설정의 중복 설정 재로드 생략 @bz-openai
- #66985 macOS 릴리스 패키지 업로드 전 아티팩트 DNS 대기 @imac-oai
- #66987 Bearer·Basic 인증에서 파일 자격 증명 자리 표시자 지원 @viyatb-oai
- #66989 프롬프트 카탈로그 스킬을 플러그인별로 묶는 테스트 전용 지원 추가 @adaley-openai
- #66993 Guardian 비동기 채점기에서 이전 리뷰에 예산 적용 @ioanbudea-OAI
- #66994 관리형 worktree 원본 신뢰를 권한과 별도로 확인 @etraut-openai
- #66995 읽기 요청에 샌드박스 파일 시스템 헬퍼 재사용 @dkovalenko-oai
- #66997 `skills.list` 에 플러그인 필터 추가 @adaley-openai
- #66998 Linux musl 릴리스의 기본 x86-64 호환성 유지 @etraut-openai
- #66999 게이트웨이 지출 한도 오류를 실행 가능한 안내와 함께 표시 @alexsong-oai
- #67005 Command Center에서 Cloud 작업을 여는 동안 미리보기 표시 @bc-openai
- #67010 Code Mode의 셸 출력 예산 설명 수정 @anp-oai
- #67019 그룹화된 스킬 카탈로그에 예산 기반 렌더링 추가 @adaley-openai
- #67023 HTTP 대체 쿨다운 후 Responses WebSocket 재시도 @apanasenko-oai
- #67029 두 번째 ChatGPT 로그인 저장 지원 추가 @dhruvgupta-oai
- #67030 증분 도구 업데이트에서 지연된 도구 보고 @akira-oai
- #67043 호스트 순환 후에도 Linux 샌드박스 자격 증명 파일 마스킹 유지 @viyatb-oai
- #67048 임시 쓰기 권한 부여 중에도 샌드박스 메타데이터 보호 유지 @viyatb-oai
- #67052 World State에 그룹화된 스킬 카탈로그 렌더링 @adaley-openai
- #67057 단계 준비 시간과 후보 선택 추적 @dozaki-openai
- #67060 TUI 재연결 실패 후 재시도·종료 선택지 추가 @etraut-openai
- #67066 Local·Cloud 대화 간 모델 기본값 공유 @bc-openai
- #67074 턴이 먼저 도착하면 투기적 WebSocket 워밍업 생략 @charliemarsh-oai
- #67075 시작 시 WebSocket 프리웜의 첫 턴 대기 시간 측정 @charliemarsh-oai
- #67076 스킬 카탈로그 레이아웃을 모델별로 설정 가능하게 함 @adaley-openai
- #67077 알 수 없는 quality 값의 이미지 응답 허용 @alicec-oai
- #67096 겹치는 Seatbelt 권한 부여에서도 쓰기 제한 유지 @viyatb-oai
- #67107 명령 환경 설정을 샌드박스된 자격 증명 파일 자식 프로세스로 미룸 @viyatb-oai
- #67125 Responses WebSocket으로 턴 제출자 세션 귀속 정보 전달 @kev-oai
- #67130 샌드박스 메타데이터를 해석할 수 없어도 쓰기 가능 루트 표시 유지 @viyatb-oai
- #67139 에이전트 메시지가 오면 유휴 상태의 호스팅 루트를 깨움 @jif-oai
- #67142 Dot 이미지 재연결 테스트에 안정적인 픽스처 인증 사용 @jif-oai
- #67159 exec-server에서 stdin 쓰기 순서 보존 @jif-oai
- #67227 링크를 닫은 뒤 이전 사이드바 뷰 복원 @fcoury-oai
- #67243 Bazel 스키마 내보내기와 분석 전용 CI 검사 추가 @aibrahim-oai
- #67245 TUI 사이드바 에이전트 이동 future를 Box로 감쌈 @aibrahim-oai
- #67246 측정과 다시 그리기 간 TUI UI Tree 레이아웃 재사용 @joesavona
- #67248 TUI 행 너비를 미리 할당하고 Chromium 기준으로 검증 @joesavona
- #67257 TUI 루트 세션 상태에 스레드별 저장소 사용 @bc-openai
- #67259 패키지 스모크 테스트 작업 축소와 Bazel V8 체크아웃 정리 @aibrahim-oai
- #67260 `thread/items/read` 에서 이미지·출력 지연 로드 지원 @charliemarsh-oai
- #67261 `turn/steer` 성공 시 스레드 최근성 갱신 @charliemarsh-oai
- #67262 자격 증명 파일용 선택형 Seatbelt 보호 추가 @viyatb-oai
- #67263 exec-server 동시 요청을 기본으로 활성화 @jif-oai
- #67268 이동 중에도 보이는 Cloud 스레드 구독 유지 @bc-openai
- #67272 Codex CLI 테스트 묶음의 Bazel libtest 샤드 선택을 묶어서 처리 @aibrahim-oai
- #67273 플러그인 지표를 정규 executor 경로 기준으로 해석 @wiltzius-openai
- #67275 스트리밍 WAV 오디오 토큰을 완전한 프레임 기준으로 추정 @ax-openai
- #67276 Codex 모델 카탈로그에 GPT-6.3 Astra 추가 @andrewgu-oai
- #67278 임시 스레드에서 고정된 동적 도구 카탈로그 지원 @Aismit
- #67279 실험용 턴 요약 페이지에 항목 리비전 노출 @btraut-openai
- #67280 로그인 테스트를 Bazel 샤드별로 묶고 큰 테스트 묶음을 워커에 분산 @aibrahim-oai
- #67284 패키지 스모크 빌드 속도 향상 @aibrahim-oai
- #67285 TUI 스레드 뷰별로 작업 루트 추적 @bc-openai
- #67286 플러그인 구체화를 전용 crate로 분리 @TAFOYA-OAI
- #67288 스레드 재연결용 확장 수명 주기 훅 추가 @chiam-oai
- #67290 진행 상황 관찰자만 남은 유휴 V2 자식 스레드 언로드 @dkovalenko-oai
- #67291 TUI 서브에이전트 이동 상태를 해당 작업과 함께 유지 @bc-openai
- #67292 봉인된 실시간 인계가 취소되면 복구 요구 @owenlin0
- #67294 Cloud 프롬프트에서 ChatGPT 기본 제공 스킬 지원 @bc-openai
- #67295 Cloud 재연결 시 대화 기록 연속성 유지 @bc-openai
- #67298 선택한 ChatGPT 계정으로 Dot 방 접근 권한 확인 @fcoury-oai
- #67303 모델용 ID 맵을 직렬화 가능하게 하고 할당 로직 공유 @zm-oai
- #67304 상속된 Bazel 건너뛰기 필터를 Windows 테스트 대상 두 개로 한정 @aibrahim-oai
- #67305 보이는 Cloud 스레드를 선택하지 않고 미리 로드 @bc-openai
- #67306 프록시 파일 자격 증명에 명령별 취소 추가 @viyatb-oai
- #67312 TUI에 `/persistent` 토글 추가 @etraut-openai
- #67313 TUI에 지속 턴 상태 표시와 Tab으로 방향 바꾸기 지원 @etraut-openai
- #67314 TUI에서 `/goal` 로 지속 모드 활성화 @etraut-openai
- #67315 대상 새 TUI 채팅에서 목표에 지속 모드 사용 @etraut-openai
- #67320 클라이언트가 실행 중인 스레드를 재개하면 미완료 항목 재생 @owenlin0
- #67321 일시적인 GitHub 다운로드 실패 시 macOS 음성 릴리스 빌드 재시도 @imac-oai
- #67322 원격 플러그인 번들을 영수증과 함께 설치·제거 @TAFOYA-OAI
- #67324 자격 증명 파일 전체 마스킹 시 마지막 줄바꿈 보존 @viyatb-oai
- #67328 사용자가 턴 방향을 바꿔도 Apps 확인 프롬프트 유지 @hlevy-openai
- #67337 `ThreadState::default()` 에서 `response_tasks` 초기화 @seanh-oai
- #67338 계정 자격 증명 갱신 실패 시 Statsig 설정 연기 @iceweasel-oai
- #67347 Guardian 기록에서 부모 추론 암호문 제외 @owenlin0
- #67348 app-server 설정 재정의 검증과 저장된 데몬 토글 보존 @bc-openai
- #67349 TUI 작업에 현재 채팅 설정 사용 및 환경설정을 로컬에서 다시 읽기 @etraut-openai
- #67350 롤아웃 크기 히스토그램에 1.5·3·5 MiB 구간 경계 추가 @owenlin0
- #67352 Guardian이 채점된 리뷰에 근거를 요청하는 시점 갱신 @aqin-oai
- #67353 추가 컨텍스트를 `AGENTS.md` 지침 앞에 배치 @dylan-hurd-oai
- #67359 `rmcp` 를 3.12.1로 올리고 MCP 클라이언트 호환성 유지 @callie-openai
- #67360 TUI에서 미리 로드된 Cloud 스레드의 이전 기록을 필요할 때 페이지 단위로 로드 @bc-openai
- #67361 Cloud에 연결하는 동안 TUI 초안 편집 가능 상태 유지 @bc-openai
- #67365 Command Center 구독을 위해 보이는 Cloud 스레드 추적 @bc-openai
- #67370 TUI에서 이 스레드 한정 GPT-6.3 Astra 체험 제공 @bc-openai
- #67380 요금제별로 TUI 모델 기본값을 선택하고 업그레이드 거부 설정 존중 @bc-openai
- #67412 Code Mode 호스트의 Cargo 빌드에서 Bazel로 샌드박스 V8 빌드 @seanh-oai
- #67501 입력창 예측에서 원본 턴의 접근 프로그램을 더 이상 상속하지 않음 @keyz
- #67507 TUI 권한을 활성 스레드 범위로 한정 @etraut-openai
- #67508 TUI에서 스레드 전환 시 저장된 권한 보존 @etraut-openai
- #67511 TUI에서 스레드 재개 시 저장된 작업 공간 루트 보존 @etraut-openai
- #67512 TUI 세션 포크 시 부모의 권한과 작업 공간 루트 보존 @etraut-openai
- #67519 `codex fork` 에서 저장된 권한 보존과 재정의 검증 @etraut-openai
- #67523 `exec resume`·`exec fork` 에서 파이프로 넘긴 stdin을 명시한 프롬프트 뒤에 붙임 @etraut-openai
