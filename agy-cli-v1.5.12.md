# Antigravity CLI v1.5.12

> 배포일: 2026-11-19
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (3건)
- **Remote Control 분할 보기** — Remote Control 브라우저 화면에서 여러 대화를 나란히 띄운다.
  - 사이드바의 대화 메뉴나 제목 표시줄의 ⋮ 메뉴에서 `Split` 하위 메뉴를 열고 `Split Right` 또는 `Split Down`을 고른다.
  - 휴대폰에서는 쓸 수 없다.
- **`GEMINI_API_KEY` 연결 시 Gemini 4 Neon 사용** — API 키로 연결하면 `/model`과 `--model`에서 Gemini 4 Neon(Low·Medium·High·XHigh)을 고를 수 있다.
- **altscreen 스크롤 위치 표시** — `full screen (altscreen)` 렌더링 모드에서 위로 스크롤하면 프롬프트 바로 위 줄에 아래쪽에 남은 분량을 보여 준다. 예: `↓ 25 lines · 2 turns`.

## 개선/수정 (11건)
- **Markdown 제목 표시 개선** — 에이전트 응답과 artifact의 제목이 `##`~`######` 기호 없이 텍스트만 나온다. 굵게·기울임·밑줄로 구분한다.
- **`/fork` 속도 개선** — artifact 폴더가 커진 대화(저장소 clone, `scratch/`의 빌드 결과물 등)를 fork할 때 파일을 모두 복사하지 않는다. 원본 대화에 파일을 두고 fork된 에이전트가 그 위치를 가리키게 한다. 최대 1시간 걸리던 작업이 몇 초로 줄었다. 원본 대화를 지우면 이 파일도 함께 지워진다.
- **Remote Control 이전 메시지 불러오기 개선** — 이전 메시지를 불러오는 동안 `Loading older messages…`를 보여 준다. 실패하면 `Couldn't load older messages · Retry`로 다시 시도할 수 있다. 위로 스크롤할 때마다 말없이 재시도하던 동작은 없어졌다.
- **Auto mode 샌드박스 탈출 명령 검토 개선** — Gemini 4 Hydrogen에서 검토할 때 thinking 수준을 high에서 medium으로 낮췄다. 판단이 빨라지고, 시간 초과가 줄고, 안전한 명령에 승인을 묻는 일도 줄었다.
- **짧은 연결 문제로 턴이 멈추던 문제 수정** — 서버의 연결 초기화, 모델 응답의 중간 끊김, 잠자기 해제 직후 네트워크 미준비 같은 상황에서 CLI가 요청을 자동으로 다시 보낸다.
- **API 키 연결 시 쓸 수 없는 기능 정리** — `GEMINI_API_KEY`로 연결하면 Remote Control, `--remote-agent`, 음성 받아쓰기가 원래 동작하지 않는다.
  - `--remote-control`과 `--remote-agent`는 실행할 때 종료 코드 2로 끝난다.
  - `/remote-control`·`/voice`·`/record`는 자동완성과 `/help`에서 빠진다. 실행하면 Gemini API 키로는 쓸 수 없다고 안내한다.
- **API 키 사용 시 크레딧 표시 오류 수정** — API 키는 AI 크레딧을 쓰지 않는다. 그래서 빨간 `AI: Out of credits` 상태 표시와 `/config`의 `Use AI Credits` 설정이 더는 나오지 않는다.
- **altscreen 긴 프롬프트 복사 수정** — 마우스로 복사할 때 화면에서 줄이 접힌 자리마다 줄바꿈이 들어가던 문제를 고쳤다. 이제 입력한 그대로 복사된다.
- **한중일 문자 옆 굵은 글씨 수정** — 굵은 부분이 문장부호로 시작하거나 끝날 때 `**` 기호가 그대로 보이던 문제를 고쳤다. 예: `**注意：**这里`.
- **Remote Control `@` mention 충돌 수정** — Markdown 내보내기(Google Docs의 Copy as Markdown 등)에서 붙여 넣은 `@` mention이 있는 대화에서 화면이 멈추던 문제를 고쳤다. 이런 mention은 일반 텍스트로 붙여 넣어지고, 문제가 있던 대화도 다시 열린다.
- **Remote Control `Enter` 전송 수정** — 전송 버튼이 꺼져 있을 때(첨부 업로드 중, 대화 로딩 중) `Enter`로 메시지가 보내지던 문제를 고쳤다. 이제 보낼 수 있을 때까지 기다리고, 작성 중인 글은 입력창에 남는다.

## 이번 버전의 핵심 키워드
**"안정성과 API 키 사용자 정비"** — 네트워크 재시도, 가벼워진 `/fork`, API 키 환경 정리로 끊김과 헛동작을 줄였다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.5.12 · 2026-11-19

### Remote Control 분할 보기, Gemini 4 Neon API 키 지원, 더 빠른 대화 fork

Antigravity CLI 1.5.12는 Remote Control 브라우저 화면에 분할 보기를 넣는다. `GEMINI_API_KEY`로 연결할 때 Gemini 4 Neon을 지원하고, 큰 대화의 `/fork` 속도를 높인다. 네트워크 재시도, 렌더링, Remote Control 버그도 여러 건 고쳤다.

#### 개선 (7)
- Remote Control 브라우저 화면에 분할 보기를 추가했다. 여러 대화를 나란히 열어 둘 수 있다. 사이드바의 대화 메뉴나 제목 표시줄의 ⋮ 메뉴에서 `Split` 하위 메뉴를 열고 `Split Right` 또는 `Split Down`을 고른다(휴대폰에서는 쓸 수 없다).
- `GEMINI_API_KEY`로 연결할 때 `/model`과 `--model`에 Gemini 4 Neon(Low, Medium, High, XHigh)을 추가했다.
- `full screen (altscreen)` 렌더링 모드에 스크롤 위치 표시를 추가했다. 위로 스크롤한 동안 프롬프트 위 줄에 지금 읽는 곳 아래로 대화가 얼마나 남았는지 보여 준다. 예: `↓ 25 lines · 2 turns`.
- 에이전트 응답과 artifact의 Markdown 제목을 개선했다. 렌더링에 실패한 Markdown처럼 보이던 `##`~`######` 기호 없이 텍스트만 보여 주고, 굵게·기울임·밑줄로 구분한다.
- artifact 폴더가 커진 대화의 `/fork`를 개선했다. 에이전트가 저장소를 clone했거나 `scratch/`에 빌드 결과물을 둔 경우가 그 예다. fork는 이제 그 파일을 모두 복사하지 않는다. 파일은 원본 대화에 두고 fork된 에이전트가 그 위치를 가리키게 한다. 그래서 fork가 최대 1시간에서 몇 초로 줄었다. 원본 대화를 지우면 이 파일도 함께 지워진다.
- Remote Control 브라우저 화면에서 긴 대화를 거슬러 올라가는 스크롤을 개선했다. 이전 메시지를 불러오는 동안 `Loading older messages…`를 보여 준다. 불러오기에 실패하면 `Couldn't load older messages · Retry`로 다시 시도할 수 있다. 위로 스크롤할 때마다 화면이 말없이 재시도하던 동작은 없어졌다.
- 터미널 샌드박스를 벗어나는 명령에 대한 Auto mode의 검토를 개선했다. 판단이 빨라지고, 시간 초과가 줄고, 안전한 명령에 승인을 묻는 일도 줄었다. Gemini 4 Hydrogen에서 검토할 때 thinking 수준을 high 대신 medium으로 쓴다.

#### 수정 (7)
- 짧은 연결 문제 뒤 에이전트 턴이 오류로 멈추던 문제를 고쳤다. 서버가 연결을 초기화한 경우, 모델 응답이 중간에 끊긴 경우, 컴퓨터가 잠자기에서 깬 직후 네트워크가 아직 준비되지 않은 경우가 그 예다. 이제 CLI가 이런 요청을 자동으로 다시 보낸다.
- `GEMINI_API_KEY`로 연결할 때 Remote Control, `--remote-agent`, 음성 받아쓰기가 메뉴에 나오던 문제를 고쳤다. 이 환경에서는 끝내 연결되지 않는 Remote Control 링크처럼 실패만 할 수 있었다. 이제 `--remote-control`과 `--remote-agent`는 실행할 때 종료 코드 2로 끝난다. `/remote-control`, `/voice`, `/record`는 자동완성과 `/help`에서 빠지고, Gemini API 키로는 쓸 수 없다고 안내한다.
- `GEMINI_API_KEY`로 연결하고 설정에서 AI 크레딧을 켜 두었을 때 상태 줄에 빨간 `AI: Out of credits`가 뜨던 문제를 고쳤다. API 키는 AI 크레딧을 쓰지 않는다. 그래서 그 상태 표시와 `/config`의 `Use AI Credits` 설정이 더는 나오지 않는다.
- `full screen (altscreen)` 렌더링 모드에서 긴 프롬프트를 마우스로 복사하면 화면에서 줄이 접힌 자리마다 줄바꿈이 들어가던 문제를 고쳤다. 보낸 프롬프트와 프롬프트 입력창의 텍스트가 이제 입력한 그대로 복사된다.
- 중국어·일본어·한국어 텍스트 옆의 굵은 글씨가 문장부호로 시작하거나 끝날 때 `**` 기호가 보이던 문제를 고쳤다. 예: `**注意：**这里`.
- Markdown 내보내기(Google Docs의 Copy as Markdown 등)에서 붙여 넣은 `@` mention이 있는 대화에서 Remote Control 브라우저 화면이 멈추던 문제를 고쳤다. 이제 그런 mention은 일반 텍스트로 붙여 넣어지고, 문제가 있던 대화도 다시 정상으로 열린다.
- Remote Control 브라우저 화면에서 전송 버튼이 꺼져 있을 때 `Enter`를 누르면 메시지가 보내지던 문제를 고쳤다. 첨부 업로드가 끝나기 전이나 대화를 아직 불러오는 중일 때가 그 예다. 이제 `Enter`는 보낼 수 있을 때까지 기다리고, 작성 중인 글은 입력창에 남는다.
