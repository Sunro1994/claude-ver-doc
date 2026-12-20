# Claude 앱 업데이트 2026-12-19

> 배포일: 2026-12-19
> 작성일: 2026-12-21

---

# 요약본

## 신기능 (11건)
- **전체 화면 모드에서 텍스트 선택·링크 열기** — Claude Code 전체 화면 모드에서 키보드로 텍스트를 고르고 링크를 연다.
  - 프롬프트가 비어 있을 때 `Shift+Left` 를 누르면 커서가 나타나고, 그 커서로 텍스트를 선택한다.
  - `Ctrl+]` 를 누르면 커서 아래 링크를 연다.
- **권한 확인 창에 메모 추가** — Claude Code 화면 낭독기 모드에서 권한 확인 창에 답할 때 메모를 붙인다. 선택지를 고른 뒤 `Tab` 을 누른다.
- **세션을 Claude Desktop으로 복사** — API 키나 Console 계정으로 로그인한 Claude Code에서 `/desktop` 을 입력하면 세션을 Claude Desktop으로 복사한다. 복사 전에 확인을 받는다.
- **VS Code에서 이전 메시지 다시 보기** — Claude Code for VS Code에서 **Show older messages** 로 이전 메시지를 다시 불러온다. 압축(compact)된 세션을 다시 열거나 아주 긴 세션에서 작업할 때 쓴다.
- **Claude Desktop에서 사라진 세션 찾기** — 전체 Code 세션 목록 페이지의 **Find missing sessions** 로 이 컴퓨터에 있는데 목록에서 사라진 세션을 되살린다.
- **SSH·WSL 세션 폴더 이동** — Claude Desktop에서 worktree가 없는 SSH·WSL(Windows Subsystem for Linux) 세션을 **Change folder…** 나 `/cd` 로 다른 폴더로 옮긴다.
- **브랜치와 그 아래 쌓인 브랜치를 한 번에 리뷰** — `/code-review --stack` 으로 브랜치와 그 브랜치가 기반으로 삼는 브랜치들을 한 번에 리뷰한다.
  - 지적 사항은 브랜치별로 묶여 나온다.
  - `--comment` 를 함께 쓰면 각 지적 사항이 해당 브랜치의 pull request에 따로 달린다.
- **Slack 스레드에서 작업 강도 지정** — Slack의 Claude Tag에서 Claude를 멘션할 때 `!effort` 와 단계(예: `!effort xhigh`)를 붙여, 그 스레드에서 Claude가 얼마나 공들여 작업할지 정한다.
- **회사 인증 시스템(IdP)으로 로그인** — 자체 LLM 게이트웨이로 Claude Code를 운영하는 조직은 기기 관리(device management)로 회사 로그인을 설정한다. 사용자는 `apiKeyHelper` 스크립트 없이 회사 인증 시스템으로 로그인한다.
- **새 세션을 공유 클라우드 환경으로 제한** — Team·Enterprise 플랜의 Owner는 웹용 Claude Code에서 개인 클라우드 환경을 끈다. 끄면 멤버는 조직이 공유한 환경에서만 새 세션을 시작한다.
- **검증된 플러그인 사본으로 전환** — 관리 설정 `pluginRedirects` 로 사용자를 기존 플러그인에서 조직이 관리하는 마켓플레이스의 검증된 사본으로 옮긴다. 사용 여부 상태와 비밀이 아닌 옵션은 그대로 유지된다.

## 개선/수정 (2건)
- **`/diff` 저장소별 탭** — `/diff` 가 세션의 저장소마다 탭을 따로 보여 준다. `/add-dir` 로 추가한 저장소도 포함된다. 여러 저장소가 들어 있는 폴더에서 시작한 세션에서도 동작한다.
- **로그인을 브라우저에서 이어서 진행** — 서드파티(3P) Claude Desktop에서 운영체제 계정 브로커를 통해 Microsoft Entra ID로 LLM 게이트웨이나 Amazon Bedrock 프록시에 로그인할 때, 브로커가 없거나 실패하면 브라우저에서 로그인을 이어 가도록 설정한다.

## 이번 업데이트의 핵심 키워드
**"세션 이동과 기업 관리 강화"** — 세션을 기기·폴더·화면 사이에서 더 자유롭게 옮기고, 관리자는 로그인·환경·플러그인을 회사 기준으로 통제한다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-19

### 이번 주 함께 출시된 기능: 12월 14–18일

개발자는 이제 Claude Code 전체 화면 모드에서 키보드로 텍스트를 선택하고 링크를 열 수 있고, VS Code에서 이전 메시지를 다시 불러올 수 있다. 관리자는 LLM 게이트웨이를 통해 Claude Code용 회사 로그인을 설정할 수 있다.

**개발자용**

- **전체 화면 모드에서 텍스트 선택·링크 열기.** Claude Code 전체 화면 모드에서 빈 프롬프트에서 `Shift+Left` 를 누르면 텍스트를 선택할 수 있는 커서가 생기고, `Ctrl+]` 를 누르면 커서 아래 링크를 연다.
- **권한 확인 창에 메모 추가.** Claude Code 화면 낭독기 모드에서 이제 권한 확인 창에 답할 때 메모를 추가할 수 있다. 선택지를 고른 뒤 `Tab` 을 누른다.
- **세션을 Claude Desktop으로 복사.** API 키나 Console 계정으로 Claude Code에 로그인했다면 이제 `/desktop` 을 입력해 세션을 Claude Desktop으로 복사할 수 있다. 복사하기 전에 먼저 묻는다.
- **VS Code에서 이전 메시지 다시 불러오기.** Claude Code for VS Code에서 압축된 세션을 다시 열거나 매우 긴 세션에서 작업할 때, 이제 **Show older messages** 로 이전 메시지를 다시 불러올 수 있다.
- **Claude Desktop에서 사라진 세션 찾기.** Claude Desktop의 전체 Code 세션 목록 페이지에서 이제 **Find missing sessions** 를 사용해, 이 컴퓨터에 있지만 목록에서 사라진 세션을 되살릴 수 있다.
- **SSH·WSL 세션을 다른 폴더로 이동.** Claude Desktop에서 이제 worktree가 없는 SSH 또는 WSL(Windows Subsystem for Linux) 세션을 **Change folder…** 나 `/cd` 로 다른 폴더로 옮길 수 있다.
- **브랜치와 그 스택을 한 번에 리뷰.** Claude Code에서 이제 `/code-review --stack` 을 실행해 브랜치와 그 브랜치가 쌓여 있는 하위 브랜치들을 한 번에 리뷰할 수 있다. 지적 사항은 브랜치별로 묶이며, `--comment` 를 쓰면 각 지적 사항이 해당 브랜치의 pull request에 달린다.
- **저장소마다 탭으로 보기.** Claude Code에서 `/diff` 는 이제 `/add-dir` 로 추가한 저장소 등 세션의 저장소마다 탭을 하나씩 보여 주며, 여러 저장소가 들어 있는 폴더에서 시작한 세션에서도 동작한다.
- **Slack 스레드에서 작업 강도 지정.** Slack의 Claude Tag에서 이제 `!effort` 와 단계(예: `!effort xhigh`)로 Claude를 멘션해, 그 스레드에서 Claude가 얼마나 공들여 작업할지 정할 수 있다.

**관리자용**

- **회사 인증 시스템으로 로그인하게 하기.** 조직이 자체 LLM 게이트웨이를 통해 Claude Code를 운영한다면, 이제 기기 관리로 회사 로그인을 설정할 수 있고, 사용자는 `apiKeyHelper` 스크립트 없이 회사 인증 시스템(identity provider)으로 로그인한다.
- **새 세션을 공유 클라우드 환경에 두기.** Team·Enterprise 플랜에서 Owner는 이제 웹용 Claude Code의 개인 클라우드 환경을 끌 수 있다. 그러면 멤버는 조직과 공유된 환경에서만 새 세션을 시작할 수 있다.
- **검증된 플러그인 사본으로 옮기기.** Claude Code의 관리 설정 `pluginRedirects` 로 이제 사용자를 기존 플러그인에서 조직이 관리하는 마켓플레이스의 검증된 사본으로 옮길 수 있으며, 사용 여부 상태와 비밀이 아닌 옵션은 유지된다.

조직이 [서드파티(3P) Claude Desktop](https://claude.com/docs/third-party/claude-desktop/overview)(Amazon Bedrock 등 직접 고른 제공자를 통해 Claude를 실행)을 쓴다면 다음도 할 수 있다.

- **로그인을 브라우저에서 이어 가기.** 사용자가 운영체제의 계정 브로커를 통해 Microsoft Entra ID로 LLM 게이트웨이나 Amazon Bedrock용 프록시에 로그인할 때, 이제 그 브로커가 없거나 실패하면 브라우저에서 로그인을 이어 가도록 할 수 있다.

출처: https://claude.com/changelog/also-shipped-december-14-2026
