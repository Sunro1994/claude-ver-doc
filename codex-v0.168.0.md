# Codex CLI v0.168.0

> 배포일: 2026-11-13
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (6건)
- **모델 제공자 둘러보기·기본값 선택** — Sessions → Model providers 에서 모델 제공자(모델을 공급하는 서비스) 목록을 본다. 새 채팅에 쓸 기본 제공자도 여기서 고른다.
- **TUI 옆 대화 창(workspace)** — `features.tui_workspace` 를 켜면 메인 채팅 옆에 보조 대화 창을 함께 띄운다.
  - 가운데 구분선을 끌어 창 크기를 바꾼다.
  - `leader z` 로 지금 보고 있는 창을 확대한다.
- **녹음 파일 첨부** — 오디오를 처리하는 모델을 쓸 때 녹음 파일을 붙인다. 거부가 확정된 녹음은 다음 턴부터 건너뛴다. 녹음 길이를 기준으로 맥락 예산을 잡아서 짧은 녹음을 더 많이 남긴다.
- **움직이는 GIF 생성** — `features.image_generation_animation` 을 켜면 움직이는 GIF를 만들거나 고친다. 프레임 수와 프레임 간격은 원하면 정한다.
- **tmux 안에서 이미지·펫 표시** — Ghostty·Kitty 터미널에서 tmux 를 `allow-passthrough all` 로 설정하면, 전체 화면 Codex가 tmux 창 안에서도 이미지 미리보기와 펫을 보여 준다.
- **OSC 777 터미널 알림** — `tui.notification_method = "osc777"` 로 터미널 알림을 받는다. 승인 알림은 명령을 더 길게 보여 준다. 터미널 입력 요청인지 네트워크 접근 요청인지도 구분해 표시한다.

## 개선/수정 (9건)
- **기록 목록을 계정별로 분리** — 로컬 TUI의 기록·이어하기 목록이 새로 만든 대화를 지금 로그인한 ChatGPT 계정 기준으로 거른다.
- **저장된 제공자 유지** — 새 채팅의 기본 제공자를 바꿔도, 열려 있거나 이어서 연 채팅은 원래 저장된 제공자를 그대로 쓴다.
- **끊긴 답변 렌더링 수정** — 도구 호출로 중간에 끊긴 답변을 Markdown 메시지 하나로 합쳐 보여 준다. 대화를 다시 불러올 때 추론 요약도 되살린다.
- **조종(steering) 메시지 전달 보장** — 마지막 대화 기록을 저장하는 순간이나 오래 도는 채팅으로 돌아온 뒤에 보낸 조종 메시지(실행 중인 작업에 끼워 넣는 지시)가 진행 중인 턴에 제대로 들어간다.
- **파일명 일치 우선** — 퍼지 파일 검색(대충 친 이름으로 찾기)에서 파일명 일치에 가중치를 더 준다. 상위 폴더 이름만 맞는 결과가 위를 덮는 일이 줄어든다.
- **Windows MCP I/O 막힘 해소** — Windows에서 놀고 있는 로컬 MCP 서버가 Codex의 다른 파일 읽기·쓰기를 막지 않는다.
- **app-server 문서 보강** — 모델 제공자 목록 조회, 사용자 지정 게이트웨이 생성, 게이트웨이·Bedrock·GCP 설정 변경 방법을 문서에 추가했다.
- **`features.multi_agent` 사용 중단 경고** — 이 값을 직접 설정하면 경고한다. 하위 에이전트 도구를 끄려면 `agents.enabled` 를 쓰라고 안내한다.
- **BuildBuddy 없는 로컬 CI** — 기여자가 BuildBuddy 인증 정보 없이 Bazel CI 작업을 로컬에서 돌린다.

## 이번 버전의 핵심 키워드
**"제공자를 고르고, 창을 나누고, 소리와 움직임을 담는다"** — 모델 제공자 관리, 옆 대화 창, 오디오·GIF 입출력을 넓힌 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.168.0 · 2026-11-13

## 신기능

- Sessions → Model providers 에서 모델 제공자를 둘러보고 새 채팅의 기본값을 고른다. (#59541, #59722)
- `features.tui_workspace` 를 켜면 메인 채팅 옆에 보조 대화를 띄운다. 구분선을 끌어 창 크기를 바꾸거나 `leader z` 를 눌러 포커스된 창을 확대한다. (#58992, #59527, #59595)
- 오디오를 지원하는 모델을 쓸 때 녹음을 첨부한다. Codex는 거부가 확정된 녹음을 이후 턴에서 건너뛰고, 클립 길이를 써서 짧은 녹음을 더 많이 맥락에 남긴다. (#59234, #59268)
- `features.image_generation_animation` 을 켜면 움직이는 GIF를 생성·편집한다. 프레임 수와 타이밍은 선택적으로 조절한다. (#59073)
- 전체 화면 Codex가 `allow-passthrough all` 설정의 Ghostty·Kitty 위 tmux 에서 이미지 미리보기와 펫을 표시한다. (#59579, #59580)
- 터미널 알림에 `tui.notification_method = "osc777"` 를 설정한다. 승인 알림은 명령 미리보기를 더 길게 보여 주고, 터미널 입력 요청과 네트워크 접근 요청을 구분한다. (#59256)

## 버그 수정

- 로컬 TUI의 기록·이어하기 선택기가 새로 만든 스레드를 로그인한 ChatGPT 계정으로 거른다. (#58918)
- 새 채팅의 기본값을 바꾼 뒤에도 열린 채팅과 이어서 연 채팅은 저장된 모델 제공자를 쓴다. (#59503)
- TUI가 도구 호출로 끊긴 답변을 하나의 Markdown 메시지로 렌더링하고, 대화를 재생할 때 추론 요약을 복원한다. (#59698, #59700)
- 최종 기록 저장 중에 보내거나 오래 실행 중인 채팅으로 돌아간 뒤 보낸 조종 메시지가 실행 중인 턴에 도달한다. (#58877, #58998)
- 퍼지 파일 검색이 파일명 일치에 가중치를 더 준다. 일치하는 상위 디렉터리가 파일명 일치를 밀어낼 가능성이 줄어든다. (#59709)
- Windows에서 유휴 상태의 로컬 MCP 서버가 Codex 나머지 부분의 파일시스템 I/O를 막지 않는다. (#59726)

## 문서

- app-server 레퍼런스가 모델 제공자 목록 조회, 사용자 지정 게이트웨이 생성, 게이트웨이·Bedrock·GCP 설정 변경을 다룬다. (#58845, #58876)

## 잡무

- `features.multi_agent` 를 명시적으로 설정하면 Codex가 경고하고, 하위 에이전트 도구를 끄는 방법으로 `agents.enabled` 를 안내한다. (#59479)
- 기여자가 BuildBuddy 인증 정보 없이 Bazel CI 작업을 로컬에서 실행한다. (#59055)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.167.0...rust-v0.168.0

- #58766 TUI 시작 텔레메트리에서 업데이트 인계를 구분 @etraut-openai
- #58767 composer 초안을 소비하기 전에 `/fork` 검증 @etraut-openai
- #58829 네이티브 턴 입력 전달로 에이전트 후속 메시지 수용 @won-openai
- #58845 app server에 모델 제공자 탐색 추가 @alexsong-oai
- #58876 app-server에 모델 제공자 설정 쓰기 추가 @alexsong-oai
- #58877 최종 기록 flush 중 수락된 steer 처리 @charliemarsh-oai
- #58886 스레드 페이지 나눔 시 타임스탬프 동률 보존 @jif-oai
- #58890 CLI 스레드 이어하기에 기능 플래그 기반 계정 확인 추가 @jif-oai
- #58894 플러그인 안내용 모델 카탈로그 재정의 지원 @goodman-oai
- #58899 직접 Guardian 검토에 네이티브 패치 지원 추가 @swastik-oai
- #58903 직접 Guardian 검토에서 권한 요청 지원 @swastik-oai
- #58904 에이전트 메시지 보드용 독립 HTTP MCP 서버 추가 @jif-oai
- #58908 메시지 보드 MCP 연결을 플러그인으로 패키징 @jif-oai
- #58909 메시지 보드 MCP 서버용 인메모리 런처 추가 @jif-oai
- #58918 로컬 기록 탐색 범위를 현재 ChatGPT 계정으로 한정 @jif-oai
- #58927 할당된 대화 폭에서 라이브 스트림 리플로우 수정 @fcoury-oai
- #58931 exec_command 로 호출된 패치의 직접 Guardian 검토 지원 @swastik-oai
- #58933 HTTP 종료가 반환되기 전에 메시지 보드 상태 해제 @jif-oai
- #58935 elastic 준비 단계에서 Guardian 맥락 자르기 지연 @ioanbudea-OAI
- #58936 모델 제공자 단위 테스트를 별도 파일로 분리 @ioanbudea-OAI
- #58937 다시 폴링하기 전에 대기 중인 네트워크 승인 깨우기 검증 @seanh-oai
- #58938 직접 MCP 도구 호출에 귀속 처리 생략 @victor-openai
- #58939 additional-context 바이트 히스토그램 구간 세분화 @akira-oai
- #58940 daemon_auto_start 기능 플래그 폐기 @etraut-openai
- #58945 제공자 설정 후 모델 선택 수정 @etraut-openai
- #58946 orbit ID가 있는 클라우드 전달에서 Guardian 발신자 맥락 보존 @felixxia-oai
- #58950 일시적 HTTP 대체 후 WebSocket 전송 복구 @charliemarsh-oai
- #58953 실시간 첨부에 호출자 소유 사이드밴드 채널 지원 @jiahao-oai
- #58954 호스트 정리 지원이 있는 thread-store 빌더 추가 @felixxia-oai
- #58955 스레드 영구 삭제 시 Guardian 증거 보드 삭제 @felixxia-oai
- #58956 압축 후 휘발성 World State 섹션 갱신 허용 @rhan-oai
- #58957 자동 업그레이드 중 마켓플레이스 이름 불일치 캐시 @charliemarsh-oai
- #58959 대체 rollout 사본에서 상속 기록 복구 @charliemarsh-oai
- #58960 조상 해석 시 인덱싱된 rollout 경로 우선 @charliemarsh-oai
- #58962 검토 복구 과정에서 Guardian 예산 정책 보존 @ioanbudea-OAI
- #58963 에이전트 런타임에 호스트 소유 턴 승인 추가 @rhan-oai
- #58964 클라이언트 도구 출력 보존을 안정화하고 기본 활성화 @jif-oai
- #58966 프로토콜 권한 테스트를 별도 파일로 이동 @viyatb-oai
- #58969 TUI 기록 로딩·삽입 중 불필요한 렌더링 방지 @etraut-openai
- #58970 자동 스레드 제목 저장을 TUI 이벤트 루프 밖에서 처리 @etraut-openai
- #58971 메모리 초기화 확인에서 Escape 처리 수정 @imac-oai
- #58973 인메모리 에이전트 메시지 보드용 opt-in MCP 탐색 추가 @jif-oai
- #58974 샌드박스 도구 실행 전에 최종 메시지 출력 바인딩 @viyatb-oai
- #58975 호스트 소유 에이전트 런타임에 사용량 집계 추가 @rhan-oai
- #58978 Windows CI 러너에서 segment heap 활성화 @anp-oai
- #58980 턴 크리티컬 패스 지표와 트레이스 필드 기록 @bkotsopoulos
- #58983 exec-server 세션 복구 확장 및 상한 설정 @richardopenai
- #58984 호스트가 스레드의 root 전용 기능을 제한하도록 허용 @rhan-oai
- #58986 에이전트 메시지 보드 백엔드 생성을 확장으로 이동 @jif-oai
- #58988 주입된 에이전트 메시지의 전달 경계 준수 @won-openai
- #58989 세션 나머지 동안 HTTP 대체 유지 @charliemarsh-oai
- #58990 활성 TUI 뷰에서 수정자가 붙은 Ctrl+C 키 보존 @imac-oai
- #58992 TUI에 opt-in 보조 대화 창 추가 @fcoury-oai
- #58996 출력 읽기가 대기 중일 때도 환경 훅 결정 전달 @andrewgu-oai
- #58998 오래 실행 중인 턴으로 돌아갈 때 steering 보존 @tamird
- #59000 호스팅된 자식 스레드가 root 세션 ID를 상속하도록 허용 @rhan-oai
- #59001 활성 환경 선택 기준으로 연결 이벤트 테스트 @anp-oai
- #59003 elastic 맥락 한도에서 Guardian 검토 프레이밍 보존 @ioanbudea-OAI
- #59007 새 TUI 대화에 호스트 순환과 저장된 기본값 추가 @bc-openai
- #59009 샌드박스 강제용 파일시스템 권한 해석을 중앙화 @viyatb-oai
- #59011 elastic 섹션 설정에 선택적 총 토큰 한도 추가 @ioanbudea-OAI
- #59015 동시 시작 시 SQLite 스키마 마이그레이션을 안전하게 처리 @dkovalenko-oai
- #59016 관측된 스레드 메타데이터 쓰기를 원자적·재시도 가능하게 처리 @dkovalenko-oai
- #59018 재인증 레이블이 있는 WebSocket 연결 지표 추가 @bromano-oai
- #59020 준비된 MCP 호출에서 샌드박스 맥락 보존 @sayan-oai
- #59021 설치 ID의 동시 읽기 허용 @dkovalenko-oai
- #59025 Code Mode Only에서 엄격한 서드파티 도구 지연 제거 @rishab-openai
- #59028 Guardian 검토에서 준비된 MCP 소유자 권한 사용 @sayan-oai
- #59033 웹 검색 제공자 메타데이터와 설정 추가 @yitaoh-oai
- #59034 MCP 바인딩에 모델 Search 탐색 추가 @yitaoh-oai
- #59036 모델이 고른 검색 제공자를 정책 인지 대체로 해석 @yitaoh-oai
- #59041 완료 알림에 어시스턴트 콘텐츠 토큰 수 노출 @aojiao-oai
- #59043 executor 첨부를 환경 선택 수명에 묶음 @anp-oai
- #59047 클라우드 클라이언트에서 라이브 기록 업데이트 디코딩 @bc-openai
- #59055 BuildBuddy 인증 정보 없이 Bazel CI 로컬 실행 @dkovalenko-oai
- #59057 감지된 문제에 맞춰 MCP doctor 해결 안내 조정 @etraut-openai
- #59058 TUI 텔레메트리에서 데몬 자동 시작 실패 분류 @etraut-openai
- #59066 클라우드 클라이언트에 타입이 있는 항목 수명주기 이벤트 추가 @bc-openai
- #59068 로컬 데몬을 통한 Bedrock 온보딩 활성화 @etraut-openai
- #59071 Code Mode Only에서 엄격한 서드파티 도구 지연 강제 @rishab-openai
- #59073 이미지 생성에 선택적 애니메이션 GIF 출력 추가 @Gan-Tu
- #59075 클라우드 클라이언트에 페이지 단위 기록 읽기 추가 @bc-openai
- #59076 마켓플레이스·guardian 테스트의 인자 의미 명확화 @fcoury-oai
- #59082 Windows voice-host 테스트에서 네이티브 시작 라이브러리 사용 가능하게 처리 @fcoury-oai
- #59107 Guardian 거부의 opt-in 재검토 추가 @jif-oai
- #59111 모델 카탈로그 갱신 후 저장된 채팅 설정 정규화 @dpatel-oai
- #59115 형제가 유발한 재로드에서 워커 권한 보존 @jif-oai
- #59118 재검토 시간 초과 시 Guardian 거부 유지 @jif-oai
- #59120 샌드박스 승인이 꺼져 있어도 위험 명령 검토 허용 @jif-oai
- #59124 exec policy 테스트의 중복 권한 프로필 clone 제거 @jif-oai
- #59125 Guardian 테스트 설정 실패에 맥락 추가 @jif-oai
- #59130 포커스된 보조 대화 창을 숨기는 단축키 추가 @fcoury-oai
- #59131 테스트 실패 메시지 명확화와 백엔드 등록 불변식 주석 추가 @oh-openai
- #59136 Guardian 검토 응답을 한 번만 파싱 @felixxia-oai
- #59139 메시지 보드 알림을 에이전트 메일박스로 라우팅 @jif-oai
- #59154 메시지 보드 접근용 스레드 API 노출 @jif-oai
- #59159 Guardian 단위 테스트를 소유 crate로 이동 @felixxia-oai
- #59161 테스트의 토큰 수·화면 소유 인자 명확화 @jif-oai
- #59162 에이전트 메시지 보드 호스트 통합을 app-server로 이동 @jif-oai
- #59167 에이전트 메시지 보드 정리를 app server로 이동 @jif-oai
- #59177 공유 런타임 인증을 스레드와 API 클라이언트에 연결 @cooper-oai
- #59192 저장된 Daybreak 설정을 공개된 모델 프로그램 기준으로 해석 @jamy-OAI
- #59201 클라우드 클라이언트에 메시지 제출과 턴 중단 추가 @bc-openai
- #59208 메인 composer와 보조 대화로 포커스를 옮기는 단축키 추가 @fcoury-oai
- #59217 guardian 설정 테스트에서 공개 managed-features 생성자 사용 @dylan-hurd-oai
- #59219 zstd-sys 에 Bazel의 zstd 라이브러리 사용 @cayoub-oai
- #59225 상위 권한이 바뀌면 Guardian 거부 재검증 @felixxia-oai
- #59227 설치 잠금 해제 시 설치 프로그램 stderr 보존 @etraut-openai
- #59228 `budget_reached` 를 종료성 세션 예산 오류로 처리 @yuning-oai
- #59231 Bazel 샌드박스와 Windows voice 런타임용 테스트 픽스처 수정 @dkovalenko-oai
- #59232 V8 libc++ Bazel 빌드의 macOS 경고 억제 @dkovalenko-oai
- #59233 Windows 샌드박스 정책에 해석된 파일시스템 권한 사용 @viyatb-oai
- #59234 지속적인 거부 복구와 함께 업로드 오디오 활성화 @hung-oai
- #59237 원격 압축 중 보존된 파일 오디오의 예산 산정 @hung-oai
- #59238 Guardian additional-context 기능 플래그 등록 @akira-oai
- #59239 도구 출력에 Guardian의 additional-context 설정 준수 @akira-oai
- #59240 Windows MXC 런처가 만든 deny-path 상위 디렉터리 표시 @iceweasel-oai
- #59242 Bazel 캐시의 가비지 컬렉션 기간을 7일로 설정 @anp-oai
- #59245 턴별 크리티컬 패스 수집 확장과 추론 시간 분리 @taohong339
- #59250 ripgrep 호출 없이 Windows deny-read glob 전개 @iceweasel-oai
- #59251 크리티컬 패스 시간에 자동 검토 오버헤드 반영 @taohong339
- #59253 HTTP 429 스트림 오류의 TUI 재연결 상태 명확화 @etraut-openai
- #59254 exec-server 등록에 stdin bearer 인증 추가 @apanasenko-oai
- #59255 재사용 백엔드 클라이언트를 런타임 인증에 바인딩 @cooper-oai
- #59256 OSC 777 알림 추가와 승인 알림 문구 개선 @etraut-openai
- #59257 터미널 색상을 쓸 수 없을 때 프롬프트 대비 유지 @etraut-openai
- #59258 샌드박스 요청 준비를 백엔드별로 리팩터링 @viyatb-oai
- #59260 턴 크리티컬 패스 분석에 자동 검토 오버헤드 보고 @taohong339
- #59263 safety recourse 스냅샷 테스트의 로딩 글머리표 정규화 @dkovalenko-oai
- #59268 측정된 길이로 업로드 오디오 예산 산정 @hung-oai
- #59272 정책 재정의 시 요청된 승인 검토자 보존 @ioanbudea-OAI
- #59275 API 워크로드 ID 인증 지원 @cooper-oai
- #59278 저장소 스킬을 읽을 때 현재 파일시스템 권한 강제 @dkovalenko-oai
- #59279 스킬 로드 시 파일시스템 권한 보존 @dkovalenko-oai
- #59280 저장소 스킬 탐색 시 파일시스템 권한 준수 @dkovalenko-oai
- #59282 통합 이미지 예산 산정을 기본 활성화 @dkovalenko-oai
- #59287 workspace 모드에 방향별 대화 포커스 단축키 추가 @fcoury-oai
- #59291 executor 스킬 탐색 시 턴 파일시스템 권한 준수 @dkovalenko-oai
- #59295 스킬 읽기와 설치 목록 조회의 결과 지표 추가 @TAFOYA-OAI
- #59299 rusty_v8 을 openai-oss-forks 저장소로 전환 @seanh-oai
- #59312 응답 항목 ID를 공유 생성기로 라우팅 @euroelessar
- #59319 표시 중인 스레드의 라이브 상태에서 백그라운드 터미널 복원 @etraut-openai
- #59328 전용 context window ID 타입 도입 @euroelessar
- #59330 OS 세션이 잠기면 TUI 음성 통화 중지 @bc-openai
- #59343 해석된 설정으로 클라우드 스레드 활성화 추가 @bc-openai
- #59351 클라우드 클라이언트에 관리형 스레드 사전 준비 추가 @bc-openai
- #59354 에이전트 런타임에서 context window ID 할당 공유 @euroelessar
- #59369 크로스 플랫폼 테스트와 디렉터리 변경 fork 권한 안정화 @dkovalenko-oai
- #59401 elastic Guardian 맥락 예산 산정에서 섹션 한도 준수 @ioanbudea-OAI
- #59403 보존 지시 테스트의 누락된 항목 ID 생성기 수정 @jif-oai
- #59404 압축 과정에서 대기 중인 에이전트 메시지 보존 @jif-oai
- #59444 동기 Guardian 검토에 opt-in elastic 예산 산정 추가 @ioanbudea-OAI
- #59445 프로젝트 지시가 설정된 바이트 예산을 넘으면 경고 @etraut-openai
- #59447 데몬 자동 시작 기능 플래그 복원 @etraut-openai
- #59448 `rules_rs` 에서 Linux zlib 다운로드에 Launchpad 우선 사용 @jif-oai
- #59455 사용자 메시지 완료 콜백에 입력별 확장 데이터 전달 @wemmanuel-oai
- #59458 포커스 전환 전에 대기 중인 보조 대화 이벤트 처리 @etraut-openai
- #59468 준비된 fork가 원본 재검증을 쓰도록 허용 @owenlin0
- #59472 화살표 키로 창 전환 시 기록 상호작용 보존 @fcoury-oai
- #59473 에이전트 메시지 보드 호스팅을 전용 crate로 분리 @seanh-oai
- #59474 MCP 도구 인자 파싱과 승인 준비 리팩터링 @swastik-oai
- #59476 하위 우선순위 레거시 opt-out보다 프로젝트 에이전트 opt-in 우선 @jif-oai
- #59478 저장된 multi-agent opt-out을 세션 텔레메트리에 기록 @jif-oai
- #59479 `multi_agent` 기능 플래그 사용 중단 @jif-oai
- #59480 턴별 프롬프트 캐시 TTL 옵션 추가 @rm-openai
- #59481 직접 전용 도구 네임스페이스의 턴별 재정의 허용 @hlevy-openai
- #59489 Guardian 검토와 점수 재사용에 MCP 소유자 권한 사용 @sayan-oai
- #59491 일시적 제공자 장애에도 외부 인증 보존 @cooper-oai
- #59493 app-server 클라이언트에 네이티브 클라우드 백엔드 추가 @bc-openai
- #59495 게이트웨이 테스트 픽스처에서 설정된 자격 증명 저장소 준수 @jif-oai
- #59496 레거시 기능 플래그가 켜져 있어도 프로젝트 에이전트 opt-in 보존 @jif-oai
- #59497 스레드 항목 페이지 나눔 디버그 타이밍 추가 @yiqian-oai
- #59501 workspace 정책 테스트의 인증 로딩 호출 수정 @bc-openai
- #59503 기본값이 바뀌어도 스레드는 저장된 모델 제공자 유지 @abhinav-oai
- #59505 인자 주석 lint를 Dylint 6.3.0 으로 업그레이드 @seanh-oai
- #59507 메모리 통합 권한을 메모리 루트에 바인딩 @ioanbudea-OAI
- #59509 MCP 리소스 읽기에 호출자 메타데이터 전달 @joesavona
- #59510 연결할 때마다 새 TUI 세션에 서버 모델 기본값 사용 @etraut-openai
- #59512 Python SDK 빌드 백엔드를 `uv_build` 0.13 으로 올림 @ww-oai
- #59514 클라우드 클라이언트에 페이지 단위 클라우드 스레드 탐색 추가 @bc-openai
- #59517 TUI의 대기 중 대화형 요청 추적 단순화 @dkovalenko-oai
- #59518 디코딩 시점에 UI 트리 검증과 표시 요소 단순화 @joesavona
- #59520 저장 성공 후 로컬 시크릿 캐시 채우기 @celia-oai
- #59524 클라우드 메시지 항목 수명주기 알림 전달 @bc-openai
- #59527 보조 대화 창을 크기 조절·상호작용 가능하게 변경 @fcoury-oai
- #59530 샌드박스 실행 경계에서 workspace 권한 해석 @viyatb-oai
- #59531 환경 맥락에 호스트 소유 V2 하위 에이전트 명단 렌더링 @rhan-oai
- #59535 exec policy 규칙에 opt-in 유니코드 정규 일치 추가 @dylan-hurd-oai
- #59540 토큰 효율적인 모델용 ID 생성기 추가 @anp-oai
- #59541 TUI 설정 패널에 모델 제공자 둘러보기 추가 @alexsong-oai
- #59544 Noise relay 복구 테스트 전체에 일시정지 시간 사용 @dylan-hurd-oai
- #59564 런타임 인증을 계정·플러그인·파일 요청으로 확장 @cooper-oai
- #59569 exec-server에 ChatGPT 토큰 stdin 인증 추가 @aagrawal-oai
- #59572 백엔드 요청 경로 전반에 런타임 인증 사용 @cooper-oai
- #59579 tmux 에서 창 단위 이미지 미리보기 활성화 @etraut-openai
- #59580 Kitty passthrough 로 전체 화면 tmux 창에서 펫 활성화 @etraut-openai
- #59590 공유 code-mode 호스트 용량을 안전하게 늘림 @pash-openai
- #59595 TUI 창 크기 조절·확대 키보드 조작 추가 @fcoury-oai
- #59598 백그라운드 압축에 root 전용 옵션 추가 @oliverye-oai
- #59601 스레드 항목 목록에 실험적 명령 출력 지연 추가 @btraut-openai
- #59632 레거시 Seatbelt 네트워크 정책 래퍼 제거 @ioanbudea-OAI
- #59633 증분 world state에 보존된 명령 세션 노출 @jif-oai
- #59638 의존성 감사에서 관리 중단된 pin-utils 권고 무시 @jif-oai
- #59642 Guardian 점수 산정과 승인에서 턴 설정 보존 @ioanbudea-OAI
- #59659 원래 요청으로 Guardian 거부 재샘플링 @jif-oai
- #59669 Guardian V3용 원본 기록 증거 스냅샷 추가 @felixxia-oai
- #59670 명시적 확인과 함께 Guardian 증거를 증분 수집 @felixxia-oai
- #59671 Guardian v3 증거 정리 작업 추가 @felixxia-oai
- #59677 레거시 샌드박스 정책 요약 헬퍼 제거 @ioanbudea-OAI
- #59688 채널 알림 서식을 `PostPreview` 로 분리 @jif-oai
- #59691 MCP direct 모드 노출 커버리지를 별도 테스트 케이스로 분리 @jif-oai
- #59693 app-server 클라이언트에서 Cloud 대화 요청 지원 @bc-openai
- #59698 TUI의 추론 요약 복원 수정 @etraut-openai
- #59700 도구 실행으로 끊긴 TUI 어시스턴트 메시지 수정 @etraut-openai
- #59709 퍼지 파일 검색에서 파일명 일치 우선 @omers-oai
- #59711 Linux 샌드박스 deny glob 을 프로세스 내에서 전개 @iceweasel-oai
- #59713 메시지 보드 알림 전달 문서 명확화 @jif-oai
- #59714 클라우드 스레드 항목의 `output_deferred` 를 false로 설정 @jif-oai
- #59722 TUI에서 새 채팅의 기본 제공자 선택 허용 @alexsong-oai
- #59725 터미널 에이전트 턴 결과의 호스트 보고 추가 @rhan-oai
- #59726 유휴 Windows MCP 파이프가 무관한 I/O를 막지 않도록 방지 @majapw-oai
- #59728 musl 빌드의 기본 libcap 소스로 Codex 릴리스 사용 @anp-oai
- #59732 네이티브 도구가 꺼져 있으면 네이티브 multi-agent 안내 생략 @won-openai
- #59735 기록된 MCP 호출의 직접 Guardian 검토 지원 @swastik-oai
- #59736 읽을 수 없는 glob 순회 오류 테스트 안정화 @maxwell-oai[bot]
- #59737 Guardian 네이티브 multi-agent 기록을 OpenAI 제공자로 제한 @jif-oai
