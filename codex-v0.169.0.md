# Codex CLI v0.169.0

> 배포일: 2026-11-13
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (6건)
- **터미널 작업 공간 사이드 채팅 여러 탭 지원** — 터미널 작업 공간은 직접 켜야 쓰는 기능이다. 이 공간에서 사이드 채팅을 여러 탭으로 띄울 수 있다.
  - 키보드나 마우스로 탭을 바꾼다.
  - Codex를 다시 켜도 저장된 로컬 사이드 채팅을 다시 연다.
- **에이전트 커맨드 센터에서 지난 작업 검색** — 이름, 프롬프트 미리보기, 작업 디렉토리로 지난 작업을 찾는다.
- **Collapse turn details** — 전체 화면 대화 기록에서 이 옵션을 켜면 끝난 작업 과정이 각 프롬프트 아래로 접힌다. 답변은 그대로 보이고, 도구 출력은 계속 검색할 수 있다.
- **터미널에서 사용자 지정 모델 공급자 추가·편집** — 터미널에서 모델 공급자를 바로 추가하고 고친다.
  - 사용자 지정 게이트웨이 온보딩을 켜면 로그인하면서 공급자를 만들 수 있다.
  - 지원되는 게이트웨이는 기기 코드(device code)로 로그인한다. SSH로 접속했거나 로컬 브라우저가 없어도 된다.
- **진단 ZIP 로컬 저장** — 터미널 리포트 편집기에서 `Ctrl+S`를 누르면 진단 ZIP이 내 컴퓨터에 저장된다. 업로드가 꺼져 있어도 된다.
- **Cloud 대화 터미널 조작** — macOS·Linux에서 직접 켜는 Cloud 연결 기능이다. 터미널에서 이미지를 보내고, 모델과 추론 강도를 고르고, Cloud 대화를 보관하거나 복원한다.

## 개선/수정 (10건)
- **`codex exec` 프로젝트 신뢰 강화** — 신뢰하지 않은 디렉토리에서는 `--sandbox workspace-write`를 줘도 프로젝트 설정과 MCP 서버를 끈 채로 둔다. 신뢰를 저장하려면 `codex exec`·`codex review`에 `--trust`를 붙인다.
- **계획 넘겨주기 수정** — **Yes, clear context and implement**를 누르면 승인한 계획 전체가 새 세션으로 넘어간다. 넘겨주기에 실패하면 지금 세션을 닫지 않는다.
- **Windows 샌드박스 수정** — 따옴표로 감싼 `cmd.exe` 경로를 제대로 처리한다. 상위 폴더를 읽을 수 없는 작업 디렉토리에서도 PowerShell 세션이 정상 동작한다.
- **macOS 이미지 붙여넣기 수정** — 붙여넣은 이미지의 방향이 유지된다. 클립보드에 원본 PNG·JPEG 데이터가 있으면 그것을 쓴다.
- **MCP 대기 멈춤 수정** — 공유 앱 서버가 알려주지 않은 MCP 서버를 터미널이 계속 기다리지 않는다.
- **턴 중단 처리 수정** — 중단한 턴이 깔끔하게 닫힌다. 늦게 도착한 중단 신호나 파일 승인 취소가 다음 턴을 끊지 않는다.
- **`openai-docs` 스킬 범위 조정** — Codex·ChatGPT Work 질문과 첫 API 설정에 집중한다. 팀 전체에 Codex를 설정하는 안내를 따로 둔다.
- **앱 서버 문서 추가** — 앱 서버 클라이언트가 기본 공급자를 바꾸지 않고 설정된 공급자의 모델을 조회하거나 게이트웨이를 승인하는 방법을 문서에 적었다.
- **내장 SQLite 3.54 업데이트** — 쓰기 로그(WAL) 버그 수정을 반영한다.
- **플러그인 마켓플레이스 업그레이드 최적화** — 디스크에 이미 있는 Git 객체를 다시 써서 같은 파일을 반복해 받지 않는다.

## 이번 버전의 핵심 키워드
**"터미널 작업 공간 확장 + 비대화 실행의 신뢰 경계 강화"** — 터미널에 탭·검색·접기·공급자 편집이 생겼다. 대신 `codex exec`는 신뢰를 명시해야 프로젝트 설정과 MCP를 쓴다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.169.0 · 2026-11-13

## 신기능

- 직접 켜는 터미널 작업 공간이 여러 사이드 채팅 탭을 지원한다. 키보드나 마우스로 탭을 바꾸고, Codex를 다시 시작한 뒤에도 저장된 로컬 사이드 채팅을 다시 연다. (#59784, #60152, #60181)
- 에이전트 커맨드 센터에서 이름, 프롬프트 미리보기, 작업 디렉토리로 지난 작업을 검색한다. (#60286)
- 전체 화면 대화 기록에서 **Collapse turn details**를 켜면 끝난 작업 과정이 각 프롬프트 아래로 접힌다. 답변은 보이고 도구 출력은 검색할 수 있다. (#60554, #60555, #60556, #60557)
- 터미널에서 사용자 지정 모델 공급자를 추가하거나 편집한다. 사용자 지정 게이트웨이 온보딩을 켜면 로그인 중에 공급자를 만들 수 있다. 지원되는 게이트웨이는 SSH 접속이나 로컬 브라우저가 없는 환경에서 기기 코드로 로그인한다. (#59779, #60009, #60186, #60486, #60662)
- 터미널 리포트 편집기에서 `Ctrl+S`를 누르면 업로드가 꺼져 있어도 진단 ZIP을 로컬에 저장한다. (#60542)
- macOS·Linux에서 직접 켜는 Cloud 연결로 터미널에서 이미지를 보내고, 모델과 추론 강도를 고르고, Cloud 대화를 보관하거나 복원한다. (#59828, #60061, #60635, #60651)

## 버그 수정

- `codex exec`는 신뢰하지 않은 디렉토리에서 `--sandbox workspace-write`를 줘도 프로젝트 설정과 MCP 서버를 끈 채로 둔다. 프로젝트 신뢰를 명시적으로 저장하려면 `codex exec`나 `codex review`에 `--trust`를 붙인다. (#60041)
- **Yes, clear context and implement**는 이제 승인한 계획 전체를 새 세션에 넘긴다. 넘겨주기에 실패하면 지금 세션을 열어 둔다. (#60763)
- Windows 샌드박스에서 따옴표로 감싼 `cmd.exe` 경로 처리를 고쳤다. 상위 폴더를 읽을 수 없는 작업 디렉토리의 PowerShell 세션 처리도 고쳤다. (#60624, #60647)
- macOS에서 붙여넣은 이미지가 원래 방향을 유지한다. 가능하면 클립보드의 원본 PNG·JPEG 데이터를 쓴다. (#60455)
- 터미널이 공유 앱 서버가 알려주지 않은 MCP 서버를 기다리느라 계속 바쁜 상태로 남지 않는다. (#60280, #60622)
- 중단한 턴이 깔끔하게 닫힌다. 늦게 온 중단 신호나 파일 승인 취소가 다음 턴을 끊지 않는다. (#59910, #60700)

## 문서

- `openai-docs` 스킬을 Codex·ChatGPT Work 질문과 첫 API 설정에 집중하도록 바꿨다. 팀 전체에 Codex를 설정하는 안내를 따로 두었다. (#59944, #59949)
- 앱 서버 클라이언트가 기본 공급자를 바꾸지 않고 설정된 공급자의 모델을 조회하거나 게이트웨이를 승인하는 방법을 문서화했다. (#59776, #59819)

## 잡무

- 쓰기 로그(WAL) 수정을 반영하려고 내장 SQLite를 3.54로 올렸다. (#60432)
- 플러그인 마켓플레이스 업그레이드가 디스크에 있는 Git 객체를 다시 써서 반복 다운로드를 줄인다. (#60528)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.168.0...rust-v0.169.0

- #59739 사이드바 선택기와 떠 있는 작업 공간 단축키 패널 추가 @fcoury-oai
- #59743 명시적 사이버 접근 프로그램을 헤더 인증과 함께 전달 @jamy-OAI
- #59745 SYSTEM 계정용 레거시 Windows 샌드박스 bin 권한 복구 @zm-oai
- #59746 타입이 지정된 Cloud 사용자 메시지 제출 영수증 추가 @bc-openai
- #59749 OpenAI MCP·앱 요청에 런타임 인증 사용 @cooper-oai
- #59750 실행기 자격 증명이 거부되면 Noise 릴레이 복구 중단 @richardopenai
- #59752 Opus Bazel 패치 구성과 인증 테스트 격리 @bkotsopoulos
- #59754 스레드별로 호스트 필수 사이버 접근 프로그램 강제 @jamy-OAI
- #59759 WebSocket 의존성 포크 업데이트 @charliemarsh-oai
- #59767 사이드바 탭과 막히지 않는 사이드 채팅 생성 추가 @fcoury-oai
- #59768 앱 서버 시작 시 플러그인 탐색 미리 가져오기 중단 @zamoshchin-openai
- #59769 텔레메트리에서 디코딩된 WebSocket 이벤트 종류 재사용 @charliemarsh-oai
- #59770 호스트 소유 에이전트에 공유 서비스 티어 지원 추가 @rhan-oai
- #59772 레거시 샌드박스 정책 생성자 제거 @ioanbudea-OAI
- #59774 레거시 Seatbelt 명령 래퍼 제거 @ioanbudea-OAI
- #59776 `model/list`에서 설정된 공급자 선택 허용 @abhinav-oai
- #59778 롤아웃 트레이스에 수락 메타데이터와 코드 셀 링크 노출 @tz-openai
- #59779 TUI에 공급자 설정 편집 추가 @alexsong-oai
- #59780 x86-64 musl 릴리스에 안전한 동일 코드 병합 활성화 @dkovalenko-oai
- #59783 gRPC 코드 모드 연결 수명을 살아 있는 세션에 묶음 @frantic-openai
- #59784 TUI 사이드바에서 여러 사이드 채팅 지원 @fcoury-oai
- #59785 메시지 생명주기 상태를 모델에 보이는 항목 ID와 분리 @euroelessar
- #59787 게이트웨이 인증용 자격 증명 내보내기 명령 지원 @alexsong-oai
- #59789 TUI에서 위임된 스레드 메시지를 Markdown으로 렌더링 @bc-openai
- #59792 관리형 프록시 준비와 샌드박스 라우팅 중앙화 @viyatb-oai
- #59793 포크된 스레드 기록 전반에 업데이트 경계 페이지 넘김 지원 @owenlin0
- #59794 모델 생성 요청 전 확장 예산 확인 @rhan-oai
- #59795 호스팅 파일 업로드에서 선택적 스레드 ID 지원 @lt-oai
- #59805 x86-64 musl 릴리스 빌드에서 상대 재배치 압축 @dkovalenko-oai
- #59816 권한 없음 응답 후 게이트웨이 자격 증명 내보내기 재시도 @alexsong-oai
- #59817 TUI 메시지 제출 영수증 처리와 불확실한 초안 보존 @bc-openai
- #59819 게이트웨이 OAuth 읽기·로그인에서 공급자 선택 허용 @abhinav-oai
- #59822 게이트웨이 OAuth에 기기 코드 인증 추가 @smurching-oai
- #59823 런타임 인증을 공급자가 선택한 자격 증명 출처에 묶음 @cooper-oai
- #59824 사이드바 선택기 크기 조절 활성화 @fcoury-oai
- #59826 대기열에 들어간 제출에서 클라이언트 메타데이터 보존 @eddie-openai
- #59828 TUI에 게이트된 Cloud 백엔드 추가 @bc-openai
- #59832 일반 OpenAI Responses에 직접 켜는 점진적 도구 추가 @akira-oai
- #59842 최종 답변 메시지에 대상 지정 모더레이션 결정 포함 @psachdeva-oai
- #59887 에셋 업로드 실패 후 불완전한 프리릴리스 제거 @jif-oai
- #59891 탄력적 컨텍스트 준비에서 REPL 출처 비용 제한 @jif-oai
- #59893 모델 전환 시 승인 검토자 재계산 @jif-oai
- #59902 탄력적 예산에서 검증된 질문·답변 기록을 온전히 유지 @jif-oai
- #59903 불완전한 프리릴리스를 릴리스 ID로 삭제 @jif-oai
- #59905 Guardian Decisions의 암묵적 API 키 검증 @jif-oai
- #59908 원본 상세 컨텍스트 추정 시 전체 이미지 디코딩 피함 @jif-oai
- #59910 파일 변경 승인 취소를 요청한 턴으로 한정 @jif-oai
- #59913 검토 대상 스레드의 카탈로그에서 Guardian 정책 결정 @jif-oai
- #59914 Guardian Decisions 요청을 자격 증명 출처에 묶음 @jif-oai
- #59928 사이드바 채팅 선택과 탭 호버 강조 개선 @fcoury-oai
- #59933 보호 모델 시작 시 다운그레이드에 권한 프로필 사용 @ioanbudea-OAI
- #59944 `openai-docs`를 제품 Q&A와 첫 API 설정으로 좁힘 @provencher-oai
- #59949 넓은 Codex 설정 질문을 자기 지식 안내로 라우팅 @vb-openai
- #59954 읽기·설치 도구에서 스킬 표시 이름 해석 @jif-oai
- #59955 `ignore`를 `0.4.30`으로 올림 @iceweasel-oai
- #59958 각 스레드의 카탈로그와 설정에서 모델 메타데이터 노출 @seanh-oai
- #59960 원격 결정이 모두 처리되면 네트워크 거부 유예 기간 건너뜀 @jif-oai
- #59963 턴 컨텍스트 권한을 필수 프로필로 정규화 @ioanbudea-OAI
- #59969 스레드 작성기 잠금 조정의 경합 감소 @dkovalenko-oai
- #59972 상대 심볼릭 링크 입력에서 Opus 헤더 설치 수정 @bc-openai
- #59973 코드 모드에 gRPC와 호스트 출력 잘라내기 기본 활성화 @seanh-oai
- #59974 네트워크 거부 유예 만료 전 명령 완료 테스트 @jif-oai
- #59980 크기는 읽히지만 픽셀이 손상된 PNG 거부 테스트 @fjord-oai
- #59983 TUI에서 입력한 프롬프트를 Markdown으로 렌더링 @bc-openai
- #59987 스레드 생성 옵션으로 시작 모델 결정 @seanh-oai
- #59988 TUI 표시 트리에 상속 스타일 추가 @joesavona
- #59991 MCP 도구 새로고침 중 앱 호출 컨텍스트 보존 @fahad-OAI
- #59993 로컬 메시지 보드에 고정 읽기 뷰 추가 @felixxia-oai
- #59994 Guardian 검토자용 읽기 전용 증거 조회 도구 추가 @felixxia-oai
- #59995 Guardian 검토자용 구독 도구 추가 @felixxia-oai
- #59998 원자적 채널 일괄 구독 업데이트 추가 @felixxia-oai
- #59999 모델 기반 Guardian 채널 선택 추가 @felixxia-oai
- #60000 Guardian 증거 전달을 원본 순서대로 계획 @felixxia-oai
- #60001 Guardian 검토자용 제한된 원본 증거 전달 추가 @felixxia-oai
- #60002 Guardian 조회를 로컬 메시지 보드 핸들과 분리 @felixxia-oai
- #60003 실시간 연결에 런타임 인증 적용 @cooper-oai
- #60004 `account/read` 응답에 ChatGPT 사용자 ID 노출 @dand-oai
- #60006 스레드 활동·기록의 SQLite 쓰기 부담 감소 @jonluca
- #60007 로컬 GitHub 프로젝트로 클라우드 스레드 시작 @bc-openai
- #60008 TUI 클립보드와 입력창 처리 리팩터링 @bc-openai
- #60009 TUI 로그인에 사용자 지정 게이트웨이 선택 추가 @alexsong-oai
- #60010 공유 Windows Bazel 설정 액션 추가 @dkovalenko-oai
- #60011 호스팅 도구에 맞게 멀티 에이전트 모드 안내 조정 @rhan-oai
- #60014 관리형 런타임 인증 모드 준수와 테스트 범위 확대 @cooper-oai
- #60017 프롬프트 접두사 비교 테스트에서 번들 스킬 비활성화 @felixxia-oai
- #60018 턴 트리거를 사용량 분석 이벤트에 전파 @chrisdong-oai
- #60019 확장 UI 트리에 테마 인식 의미 색상 추가 @joesavona
- #60020 UI 트리 문자열에서 터미널 명령 제거 @joesavona
- #60021 스타일 리프 전반의 인라인 UI 트리 텍스트 정규화 @joesavona
- #60022 UI 트리 준비와 줄 렌더링 분리 @joesavona
- #60026 UI 트리에 여러 줄 레이아웃과 행 줄바꿈 추가 @joesavona
- #60027 설정된 상태 줄을 기본 렌더러에 유지 @joesavona
- #60028 하단 렌더링에 준비된 UI 트리 재사용 @joesavona
- #60029 UI 트리를 터미널 버퍼에 직접 렌더링 @joesavona
- #60031 확장 콘텐츠용 TUI 상태 줄 레이아웃 통합 @joesavona
- #60032 확장 상태 콘텐츠가 하단 여러 행을 쓰도록 허용 @joesavona
- #60034 생성 트레이스 로그에서 민감한 프로세스 입력 제외 @etraut-openai
- #60035 git-attribution 설정 요청 인증 수정 @cooper-oai
- #60037 캐시된 stdio 시작을 미룰 때 MCP 공유 탐색 보존 @charliemarsh-oai
- #60038 캐시된 도구 호출 준비 시 MCP 서버 시작 오류 표시 @charliemarsh-oai
- #60039 캐시된 stdio MCP 서버에 직접 켜는 지연 시작 추가 @charliemarsh-oai
- #60040 레거시 점진적 도구를 Amazon Bedrock 공급자로 제한 @akira-oai
- #60041 비대화 실행에서 명시적 프로젝트 신뢰 요구 @etraut-openai
- #60042 Windows 샌드박스 파일시스템 재정의 해석 중앙화 @viyatb-oai
- #60046 MCP 네트워크 정책 도출과 저장된 거부 보존 @viyatb-oai
- #60048 플러그인 시작 프롬프트를 512자까지 허용 @karenwong-openai
- #60049 자식 에이전트 시작 시 모델 카탈로그 보존 @evanz-oai
- #60055 WebSocket 접근 재사용 전 런타임 요청 재인증 @cooper-oai
- #60061 Cloud 이미지 메시지와 편집 가능한 초안 넘겨주기 지원 @bc-openai
- #60064 Guardian Decisions와 메모리 할당량 확인에 스레드 런타임 인증 사용 @cooper-oai
- #60067 사이드 채팅 정책이 첫 모델 요청에 반영되도록 보장 @fcoury-oai
- #60073 원격 제어 요청에 런타임 인증 사용 @cooper-oai
- #60075 비동기 호스트 서비스 티어 읽기·수락 지원 @rhan-oai
- #60080 비동기 모델 요청 예산 확인 허용 @rhan-oai
- #60082 앱 서버로 계정 보안 알림 가져오기 @cooper-oai
- #60096 터미널 런타임 인증 거부 시 재시도 중단 @cooper-oai
- #60101 Analytics 요청에 런타임 인증 사용 @cooper-oai
- #60118 롤아웃 트레이스 재생 중 페이로드 JSON 읽기 버퍼링 @tz-openai
- #60122 롤아웃 트레이스에 코드 모드 디스패치 오류 보존 @tz-openai
- #60152 로컬 작업 공간 사이드 채팅 저장과 탭 닫기 컨트롤 추가 @fcoury-oai
- #60157 점진적 코드 모드 도구 정의 지원 추가 @akira-oai
- #60163 점진적 exec 도구 업데이트를 코드 모드 세션에 연결 @akira-oai
- #60172 답변 모더레이션에서 표시 지침 보존 @psachdeva-oai
- #60173 세션·압축 변경 전반의 exec 카탈로그 보존 테스트 @akira-oai
- #60177 점진적 exec 카탈로그 업데이트 지표 추가 @akira-oai
- #60180 완성된 스킬 멘션에 입력한 구두점 붙임 @bc-openai
- #60181 사이드바 탭에 키보드·마우스 탐색 추가 @fcoury-oai
- #60186 로그인 중 사용자 지정 공급자 생성 허용 @alexsong-oai
- #60188 점진적 코드 모드 도구 메시지에 모델 재정의 허용 @akira-oai
- #60190 에이전트 트리 ID와 환경 제거 노출 @richardopenai
- #60206 Bazel 코어 단위 테스트 샤드를 8개에서 16개로 늘림 @seanh-oai
- #60270 CLI 모델이 ChatGPT 모델 목록에 없으면 경고 @etraut-openai
- #60271 돌아갈 채팅이 없으면 에이전트 개요를 열어 둠 @etraut-openai
- #60280 공유 앱 서버에 연결할 때 MCP 시작 추적 수정 @charliemarsh-oai
- #60286 커맨드 센터에서 작업 기록 검색 @etraut-openai
- #60309 선택한 프로젝트 예열 시 실행기 준비 지연 @bc-openai
- #60319 TUI에서 사이드 채팅 찾기와 탐색 개선 @fcoury-oai
- #60320 전체 대화 기록에 항목 없는 오래된 Cloud 실패 포함 @bc-openai
- #60327 스레드를 다시 연 뒤 오래된 클라우드 스트림 끊김 억제 @bc-openai
- #60335 Cloud 스레드 재개 시 어시스턴트 메시지 중복 방지 @bc-openai
- #60342 목표 지시를 신뢰하지 않는 컨텍스트로 취급 @dylan-hurd-oai
- #60389 클라우드 예열 요청에 Codex Apps 설정 포함 @bc-openai
- #60390 스레드 항목 목록에서 일반 텍스트 MCP 출력 지연 허용 @btraut-openai
- #60391 거부 후 Guardian 승인 안내 단순화 @olliem-oai
- #60414 게이트웨이 OAuth로 모델 카탈로그 탐색 활성화 @smurching-oai
- #60416 전체 화면 Markdown 대화 기록에서 들어맞는 URL을 온전히 유지 @etraut-openai
- #60418 백그라운드 터미널이 돌아도 터미널 상태가 완료로 바뀌도록 허용 @etraut-openai
- #60423 리소스 목록에 지연된 MCP 서버 노출 @charliemarsh-oai
- #60432 WAL 수정을 위해 내장 SQLite를 3.54로 업그레이드 @ioanbudea-OAI
- #60433 API 워크로드 ID 출처 재사용을 세션 클레임에 묶음 @cooper-oai
- #60434 턴 시작 시 앱 서버 턴 요약 초기화 @cooper-oai
- #60435 계정 사용량이 회복되면 모델 전환 안내 닫기 @etraut-openai
- #60436 예산 확인 후 요청 인증 소유권 재검증 @won-openai
- #60443 실시간 첨부에 취소와 기한 지원 @parabolala
- #60454 OpenSSL Rust 의존성 업데이트 @dkovalenko-oai
- #60455 macOS에서 원본 클립보드 이미지 우선 사용과 이미지 방향 준수 @dkovalenko-oai
- #60461 실행기 기능 탐색에서 권한 부여 범위 준수 @dkovalenko-oai
- #60462 TUI 질문 답변을 Cloud 메시지 수락 경로로 라우팅 @bc-openai
- #60466 진단 로그가 실패해도 스레드 저장소를 사용 가능하게 유지 @dkovalenko-oai
- #60472 기본 스레드 권한을 권한 프로필로 직렬화 @ioanbudea-OAI
- #60473 로컬 압축 중 오류 재시도 정책 준수 @charliemarsh-oai
- #60475 명시적인 잘못된 작업 공간 오류 재시도 중단 @charliemarsh-oai
- #60476 접근 프로그램 거부를 최종 오류로 처리 @charliemarsh-oai
- #60479 콘텐츠 정책 위반을 최종 오류로 처리 @charliemarsh-oai
- #60480 작업 공간 접근 거부를 최종 오류로 처리 @charliemarsh-oai
- #60481 잘못된 접근 프로그램 스트림 오류를 최종 오류로 처리 @charliemarsh-oai
- #60482 응답 전송 방식 전반에서 컨텍스트 길이 오류를 일관되게 처리 @charliemarsh-oai
- #60486 앱 서버 게이트웨이 OAuth에 기기 인증 추가 @smurching-oai
- #60487 신뢰하지 않는 컨텍스트 도구 출력을 기본 활성화 @akira-oai
- #60488 Xcode 26.4 MCP elicitation 호환 우회 코드 제거 @jameswt-oai
- #60489 앱 서버 데몬 시작 시 기능 재정의 준수 @iceweasel-oai
- #60492 로컬 전용 Claude Code 스킬 마이그레이션 추가 @aramaraju-oai
- #60496 타입이 지정된 gRPC 코드 모드 세션 수락 오류 보존 @seanh-oai
- #60498 검토자 전반의 Guardian 컨텍스트 준비 통합 @ioanbudea-OAI
- #60500 샌드박스 텔레메트리 라벨을 권한 프로필에서 직접 도출 @ioanbudea-OAI
- #60505 MCP 새로고침 원인과 플러그인 메타데이터 변경 추적 @charliemarsh-oai
- #60506 추적이 꺼져 있어도 MCP 트레이스 컨텍스트 보존 @joesavona
- #60507 Windows MSVC Bazel 빌드에 격리된 LLVM 사용 @zbarsky-openai
- #60511 추론 훅 거부를 최종 오류로 처리 @ccui-oai
- #60513 세션 권한 부여 시 MCP 새로고침 이유 기록 @charliemarsh-oai
- #60517 샌드박스 CLI 실행을 공유 샌드박스 관리자로 라우팅 @viyatb-oai
- #60519 복원된 기록에서 끝나지 않은 도구 호출 처리 @etraut-openai
- #60522 큰 Responses WebSocket 메시지를 제한된 프레임으로 분할 @charliemarsh-oai
- #60523 SOCKS용 정책 검사 TCP 업스트림 터널링 추가 @viyatb-oai
- #60524 스레드 메타데이터 생성 캡슐화 @ioanbudea-OAI
- #60525 앱 서버 모델 목록에서 1차 카탈로그 표시 순서 보존 @dpatel-oai
- #60526 선택한 모델에 접근 권한이 없으면 Daybreak 비활성화 @jamy-OAI
- #60528 마켓플레이스 업그레이드 시 설치된 Git 객체 재사용 @charliemarsh-oai
- #60542 TUI에 로컬 진단 ZIP 저장 추가 @smurching-oai
- #60554 전체 화면 대화 기록에 선택적 도구 호출 요약 추가 @etraut-openai
- #60555 출력 없는 대화 기록 요약을 더 많은 도구로 확대 @etraut-openai
- #60556 전체 화면 대화에서 연속 도구 호출 묶기 @etraut-openai
- #60557 끝난 턴 작업 과정을 대화 기록 프롬프트 아래로 접기 @etraut-openai
- #60558 사이드 채팅 생성 실패 시 시작 프롬프트 폐기 @etraut-openai
- #60559 페이지 넘김 스레드 포크에서 상속된 미리보기 보존 @etraut-openai
- #60560 유휴 Windows 파일 감시자의 주기적 깨어남 방지 @chess-oai
- #60568 `codex tcp-tunnel`에 OpenSSH ProxyCommand 모드 추가 @apanasenko-oai
- #60574 저장된 첨부 스레드 검색 허용 @btraut-openai
- #60578 RMCP 클라이언트에 공개 OAuth 메타데이터 탐색 추가 @vishnu-oai
- #60599 저장된 사이드 채팅을 여는 동안 TUI 응답성 유지 @fcoury-oai
- #60613 안전 구제 안내 문구 명확화와 신고 옵션 추가 @xiaohk
- #60617 GCP에서 점진적 도구 선언 지원 @akira-oai
- #60620 `thread/sample`로 진행 중인 턴 샘플링 허용 @keyz
- #60622 TUI에서 앱 서버 MCP 설정과 시작 이벤트 사용 @etraut-openai
- #60624 Windows 샌드박스 cmd 호출에서 스크립트 따옴표 보존 @malsamiri-oai
- #60635 클라우드 스레드 보관·복원 지원 @bc-openai
- #60637 대기 중인 키 조합을 공유 떠 있는 단축키 안내에 표시 @fcoury-oai
- #60638 자동 승인에서 읽기 전용 MCP 도구 힌트 준수 @cazhang-oai
- #60639 MCP 런타임 게이트 밖에서 Apps 도구 새로고침 @dkovalenko-oai
- #60644 호스트 서비스 티어 업데이트 중 중단 응답성 유지 @rhan-oai
- #60645 현재 대화상자에 맞게 안전 동의 테스트 업데이트 @ambrosino-oai
- #60646 관리형 정책에 신뢰된 Guardian 템플릿 사용 @won-openai
- #60647 MXC 샌드박스에서 PowerShell 작업 디렉토리 복원 @zm-oai
- #60651 Cloud 대화에서 모델·추론 강도 선택 활성화 @bc-openai
- #60655 앱 서버 설정 API에서 환경 업데이트 지원 @sayan-oai
- #60662 헤드리스 TUI 세션에서 게이트웨이 기기 코드 로그인 지원 @smurching-oai
- #60663 exec-server 샌드박스 준비를 실행 호스트로 미룸 @viyatb-oai
- #60665 코드 모드에서 MCP 블록 전달용 콘텐츠 헬퍼 추가 @cconger
- #60669 저장소 변경 확인 시 서브모듈 worktree 스캔 생략 @dhavalkapil-oai
- #60670 스레드 기록 상태에서 Guardian 증거 커서 초기화 @felixxia-oai
- #60671 서명 전용 모드 추가와 macOS 서명 검증 강화 @tarunoai
- #60673 롤아웃 트레이스에서 에이전트 메시지 전달 보존 @cassirer-openai
- #60675 사이드 채팅 전환 시 불필요한 읽기와 화면 지우기 방지 @fcoury-oai
- #60680 TUI 상태 콘텐츠를 입력창 힌트와 분리 @joesavona
- #60681 입력창 하단 행 배분 시 초안 공간 우선 @joesavona
- #60682 내장 TUI 상태 줄을 하단 행 예산 안에서 줄바꿈 @joesavona
- #60683 입력창 하단 힌트를 가용 터미널 공간에 맞춤 @joesavona
- #60695 macOS 공증용 Signer Service 백엔드 추가 @tarunoai
- #60697 MCP 제품 귀속을 설정된 REPL 기반 호출로 제한 @trpcic-openai
- #60700 중단된 턴 마무리와 관련 없는 늦은 중단 무시 @etraut-openai
- #60702 권한 설정 선택과 레거시 변환 중앙화 @ioanbudea-OAI
- #60708 Windows 샌드박스 홈 경로 정규화와 저장된 정션 경로 이전 @zm-oai
- #60721 플러그인 추천 캐시 예열을 기능 플래그로 게이트 @adaley-openai
- #60730 MCP 설정 새로고침 중 세션 앱 재정의 적용 @jameswt-oai
- #60732 모델에 보이는 ID 시퀀스를 할당된 ID부터 재개 허용 @euroelessar
- #60735 도구 출력에서 파일 기반 오디오 보존 @hung-oai
- #60746 기존 Codex 로그인용 Git 자격 증명 헬퍼 추가 @ccy-oai
- #60748 모델에 보이는 ID 복구 테스트에서 시드 인자 라벨 지정 @bc-openai
- #60749 네이티브 헬퍼용으로 저장된 Daybreak 설정 수집 @jamy-OAI
- #60753 기록·노트 도구 계약에 스냅샷 테스트 추가 @euroelessar
- #60757 스레드 저장 전반에 타입이 지정된 컨텍스트 창 ID 사용 @euroelessar
- #60759 스레드 검색의 유니코드 대소문자 무시 매칭 수정 @etraut-openai
- #60763 새 세션에서 승인된 계획을 첨부로 넘겨주기 @dylan-hurd-oai
