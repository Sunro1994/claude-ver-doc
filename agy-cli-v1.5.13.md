# Antigravity CLI v1.5.13

> 배포일: 2026-11-19
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (1건)
- **Gemini 4 Neon 지원 확대** — `/model`과 `--model`에서 Gemini 4 Neon(Low, Medium, High, XHigh)을 고를 수 있다.
  - 조건: Application Default Credentials(`AGY_ADC_AUTH`)로 로그인한 경우.
  - 기업용 모델 게이트웨이(enterprise model gateway)를 거쳐서도 쓸 수 있다.

## 개선/수정 (16건)
- **Markdown 표 마우스 선택 개선** — `full screen (altscreen)` 렌더링 모드와 아티팩트 뷰어에서 바뀌었다. 표 안에서 드래그를 시작하면 열을 따라 선택한다. 한 열 안에서 드래그하면 그 열의 텍스트만 복사한다. 여러 열에 걸쳐 드래그하면 셀 전체를 탭으로 나눠 복사한다. 테두리와 옆 열 텍스트는 더 이상 딸려오지 않는다.
- **여러 단계 작업 속도 개선** — 서로 관계없는 검색·파일 읽기·편집을 한 단계에서 함께 실행한다. 관련 있는 셸 명령은 하나의 명령으로 이어 붙인다. 그만큼 턴 수가 줄어든다.
- **커스텀 모델 `modelFeatures` 무시 수정** — `settings.json`에서 `supportsThinking`, `supportsToolCalls` 같은 플래그를 `false`로 둬도 무시되던 문제를 고쳤다. 이제 지원하지 않는다고 표시한 기능은 요청하지 않는다.
- **에이전트의 swarm 자동 실행 차단** — `/swarm`을 입력하지 않았는데 에이전트가 스스로 swarm을 시작하던 문제를 고쳤다. swarm은 할당량을 크게 쓴다. 이제 swarm 스킬을 에이전트에 제공하지 않는다. `/swarm`은 기존대로 동작한다.
- **QWERTY가 아닌 자판의 단축키 수정** — Neo2, Dvorak, AZERTY, 독일어 QWERTZ 자판에서 `Ctrl`·`Alt` 단축키(`Ctrl+C`, `Ctrl+D` 등)가 다른 키로 인식되던 문제를 고쳤다. Ghostty 같은 터미널에서 발생했다. 이제 단축키가 자판 배열을 따른다.
- **Vim 모드의 `!` 셸 모드 `Enter` 수정** — `Enter`가 명령을 실행하지 않고 줄을 바꾸던 문제를 고쳤다.
- **Termux의 `agy update` 수정** — Android에서 `directory /apex/com.android.runtime/bin is not fully accessible` 오류로 실패하던 문제를 고쳤다.
- **`/config`의 `Send Immediately` 안내 문구 수정** — `Queued Messages`의 `Send Immediately` 안내가 "에이전트를 중단한다"고 잘못 적혀 있었다. 이제 "메시지가 현재 턴에 합류하고, 에이전트가 현재 단계를 마친 뒤 읽는다"고 안내한다.
- **JSON 출력의 `status` 수정** — 모델 요청을 재시도해 결국 성공한 실행이 `--output-format json`·`stream-json`에서 `ERROR`와 실패한 시도의 오류를 보고하던 문제를 고쳤다. 이제 `SUCCESS`로 보고한다.
- **`agy acp` 작업 디렉터리 수정** — 셸 명령이 프로젝트 폴더가 아니라 에디터가 실행된 위치(예: 홈 디렉터리)에서 돌던 문제를 고쳤다.
- **`agy acp` 첨부 파일 내용 반영** — 에디터가 프롬프트에 붙인 파일 내용을 무시하던 문제를 고쳤다. 이제 Zed에서 저장하지 않은 변경처럼 에디터에 있는 내용을 본다. 디스크에 마지막으로 저장된 내용을 보지 않는다.
- **`agy acp` 모델 선택 목록 정리** — 기업용 모델 게이트웨이를 쓸 때 Zed, JetBrains AI Chat 등에 내부 ID `MODEL_PLACEHOLDER_...`와 같은 이름의 행이 여러 개 나오던 문제를 고쳤다. 이제 모델마다 모델 ID로 한 번씩만 나온다. 이름이 같은 모델은 이름 옆에 ID를 붙인다.
- **`agy acp` 재시도 오류 메시지 숨김** — 재시도가 성공해도 `API error (attempt N)` 메시지가 매번 채팅에 뜨던 문제를 고쳤다. 이제 터미널처럼 재시도는 조용히 처리한다. 모든 재시도가 실패할 때만 오류를 보여 준다.
- **`/antigravity-guide` 스킬 수정** — 문서나 변경 이력을 조회할 때 실제 페이지 대신 리디렉션 안내를 읽던 문제를 고쳤다.
- **Remote Control 화면 튐 수정** — 권한 요청에 답할 때 브라우저 화면이 아래로 밀리던 문제를 고쳤다. 이제 읽던 위치를 유지한다.
- **Remote Control 권한 요청 초기화 수정** — 연결이 잠깐 끊기면 권한 요청이 처음 상태로 돌아가던 문제를 고쳤다. 고른 선택지, 명령·경로 수정 내용, `No`에 입력한 내용이 더 이상 사라지지 않는다.

## 이번 버전의 핵심 키워드
**"빠르게 묶어 실행하고, 편집기 연동은 정확하게"** — 독립 작업을 한 단계로 묶어 처리 속도를 높이고, `agy acp`·Remote Control·커스텀 모델 설정의 어긋남을 바로잡았다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.5.13 · 2026-11-19

### Gemini 4 Neon 지원, 열 단위 표 선택, 더 빠른 여러 단계 작업, ACP 수정.

Antigravity CLI 1.5.13은 ADC와 기업용 모델 게이트웨이를 통한 Gemini 4 Neon 지원을 추가한다. Markdown 표에서 열 단위로 마우스 선택을 할 수 있다. 서로 독립된 작업을 묶어 실행해 여러 단계 에이전트 작업을 빠르게 한다. 커스텀 모델 설정, QWERTY가 아닌 자판의 단축키, ACP 에디터 연동, Remote Control 브라우저 화면의 여러 문제도 해결했다.

#### 개선 (3)
- Application Default Credentials(`AGY_ADC_AUTH`)로 로그인하면 `/model`과 `--model`에 Gemini 4 Neon(Low, Medium, High, XHigh)이 추가된다. 기업용 모델 게이트웨이를 통한 Gemini 4 Neon 지원도 추가했다.
- `full screen (altscreen)` 렌더링 모드와 아티팩트 뷰어에서 Markdown 표의 마우스 선택을 개선했다. 표 안에서 시작한 드래그는 이제 열을 따라간다. 한 열 안에서 드래그하면 그 열의 텍스트만 복사한다. 여러 열에 걸쳐 드래그하면 셀 전체를 탭으로 나눠 복사한다. 테두리와 옆 열 텍스트는 더 이상 복사되지 않는다.
- 에이전트가 여러 단계 작업을 처리하는 방식을 개선했다. 서로 독립된 검색, 파일 읽기, 편집을 한 단계에서 함께 실행한다. 관련 있는 셸 명령은 하나의 명령으로 이어 붙인다. 그래서 작업에 드는 턴 수가 줄어든다.

#### 수정 (14)
- `settings.json`의 커스텀 모델이 `false`로 설정된 `modelFeatures` 플래그(`supportsThinking`, `supportsToolCalls` 등)를 무시하던 문제를 수정했다. 이제 CLI는 지원하지 않는다고 표시한 모델에 thinking이나 도구 호출을 요청하지 않는다.
- `/swarm`을 입력하지 않았는데 에이전트가 스스로 swarm을 시작하던 문제를 수정했다. swarm은 에이전트 하나보다 할당량을 훨씬 많이 쓸 수 있다. 이제 swarm 스킬을 에이전트에 제공하지 않으며, `/swarm`은 기존대로 동작한다.
- Ghostty 같은 터미널에서 Neo2, Dvorak, AZERTY, 독일어 QWERTZ처럼 QWERTY가 아닌 자판을 쓸 때 `Ctrl`·`Alt` 단축키(`Ctrl+C`, `Ctrl+D` 등)가 다른 키로 동작하던 문제를 수정했다. 이제 단축키가 자판 배열을 따른다.
- Vim 모드가 켜져 있을 때 `!` 셸 모드에서 `Enter`가 명령을 실행하지 않고 새 줄을 넣던 문제를 수정했다.
- Android(Termux)에서 `agy update`가 `directory /apex/com.android.runtime/bin is not fully accessible` 오류로 실패하던 문제를 수정했다.
- `Queued Messages`의 `Send Immediately` 옵션에 대한 `/config` 안내가 "에이전트를 중단한다"고 적혀 있던 문제를 수정했다. 이제 "메시지가 현재 턴에 합류하고, 에이전트는 현재 단계를 마친 뒤 그 메시지를 읽는다"고 안내한다.
- CLI가 모델 요청을 재시도해 결국 성공한 실행에서 `--output-format json`·`stream-json` 결과의 `status`가 `ERROR`로 표시되고 실패한 시도의 오류가 담기던 문제를 수정했다. 이제 `SUCCESS`로 보고한다.
- `agy acp`가 에이전트의 셸 명령을 세션의 프로젝트 폴더가 아니라 에디터가 실행된 디렉터리(예: 홈 디렉터리)에서 실행하던 문제를 수정했다.
- `agy acp`가 에디터가 프롬프트에 첨부한 파일 내용(예: Zed에서 저장하지 않은 변경이 있는 파일)을 무시하던 문제를 수정했다. 이제 에이전트는 디스크에 마지막으로 저장된 버전 대신 에디터에 있는 내용을 본다.
- 기업용 모델 게이트웨이를 쓸 때 `agy acp`로 연결한 에디터(Zed, JetBrains AI Chat 등)의 모델 선택 목록에 내부 ID `MODEL_PLACEHOLDER_...`와 같은 이름의 행이 여러 개 나오던 문제를 수정했다. 이제 각 모델은 모델 ID로 한 번만 나오며, 이름이 같은 모델은 이름 옆에 ID를 함께 보여 준다.
- CLI가 모델 요청을 재시도할 때마다 `agy acp`가 에디터 채팅에 `API error (attempt N)` 메시지를 띄우던 문제를 수정했다. 재시도가 성공해도 떴다. 이제 터미널처럼 재시도는 조용히 처리하고, 모든 재시도가 실패할 때만 채팅에 오류를 보여 준다.
- 사용자 질문(예: 최신 릴리스에 무엇이 새로 나왔는지)에 답하려고 에이전트가 Antigravity 문서나 변경 이력을 조회할 때, 내장 `/antigravity-guide` 스킬이 페이지 대신 리디렉션 안내를 읽던 문제를 수정했다.
- 권한 요청에 답할 때 Remote Control 브라우저 화면이 튀던 문제를 수정했다. 이제 요청 창이 닫혀도 화면이 아래로 밀리지 않고 읽던 위치에 머문다.
- 연결이 잠깐 끊기면 Remote Control 브라우저 화면의 권한 요청이 초기화되던 문제를 수정했다. 그동안 고른 선택지, 명령이나 경로를 고친 내용, `No` 옵션에 입력한 내용이 사라졌다.
