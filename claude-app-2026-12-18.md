# Claude 앱 업데이트 2026-12-18

> 배포일: 2026-12-18
> 작성일: 2026-12-20

---

# 요약본

## 신기능 (4건)
- **Personal Finance 개인정보 보호 모드** — 베타인 Personal Finance에서 잔액을 숨기는 기능이다. 주변 사람에게 잔액을 보이지 않고 화면을 열 수 있다. 채팅 내용은 숨기지 않는다.
  - 켜는 위치: 웹·데스크톱은 **Personal Finance > 점 3개 메뉴 > Turn on privacy mode**, iPhone·Android는 **Personal Finance > Settings > Privacy mode**.
  - 모드가 켜진 상태에서 잔액을 다시 보려면 iPhone은 Face ID나 암호, Android는 지문이나 암호로 잠금을 푼다.
  - 대상: 미국 Pro·Max·Ultra 요금제. 웹, 데스크톱, Android 13 이상, 최신 앱을 설치한 iPhone에서 동작한다.
- **커넥터로 파일 주고받기(정식 출시)** — 연결된 앱으로 파일을 보내거나 그 앱의 파일을 저장하라고 Claude에게 요청할 수 있다. 예를 들어 Claude가 만든 발표 자료를 클라우드 저장소에 넣는다.
  - 개발자가 파일 기능을 추가한 디렉터리 커넥터에서만 동작한다. 앱마다 첫 파일을 보내기 전에 Claude가 사용자에게 묻는다.
  - 지원 환경: 웹, Claude Desktop, iOS, Android, Claude Code. 웹용 Claude Code는 제외한다.
  - Pro·Max·Ultra는 켜져 있다. Free는 채팅에서만 동작하고 아직 배포 중이다. Team·Enterprise는 소유자가 켜기 전까지 꺼져 있다.
- **브라우저 작업용 로그인 저장** — 로그인 정보를 한 번 저장하면 다음 방문 때 Claude의 클라우드 브라우저가 대신 로그인한다. 비밀번호는 브라우저가 입력하고, 비밀번호 칸은 Claude에게 보이지 않는다.
  - 브라우저 작업 중 로그인할 때 **Save for next time** 을 고르면 시작된다.
  - 기본값: 저장한 비밀번호는 패스키로 잠기고, 로그인할 때마다 사용자가 승인한다.
  - **Always allow** 로 두면 대부분의 경우 묻지 않고 로그인한다. 이때는 Anthropic이 암호화 키를 갖고 있어 비밀번호를 열 수 있다.
  - 많은 은행과 통합 로그인(SSO) 서비스 등 일부 로그인은 저장할 수 없다.
  - 베타. 미국 Pro·Max·Ultra에 차례로 배포한다. 웹·Mac·iOS의 클라우드 브라우저(베타)에서 동작하며 Claude와 Claude Duet 모두 해당한다.
- **PIN·API 키 보안 입력 양식** — 브라우저 작업 중 PIN이나 API 키를 채팅에 붙여넣지 않고 보안 양식에 입력한다. 입력한 값은 브라우저가 페이지에 채운다.
  - 대상 브라우저: Claude Cowork의 내장 브라우저, Claude in Chrome, 클라우드 브라우저.
  - Pro·Max·Ultra와 조건을 갖춘 Team·Enterprise에 배포 중이다. Team·Enterprise에는 클라우드 브라우저가 없다.

## 개선/수정 (3건)
- **Team 요금제에서 2단계 인증 코드 자동 찾기(정식 출시)** — 브라우저 작업 중 사이트가 2단계 인증 코드를 요구하면, Claude가 이메일 같은 연결된 앱에서 코드를 찾아 사용자 승인 후 채운다. 기존 Pro·Max·Ultra에 이어 Team에도 정식 제공한다.
  - Claude는 찾은 코드를 볼 수 있다. 원하면 사용자가 직접 입력해도 된다.
  - 기본으로 켜져 있고 관리자가 Organization settings에서 끌 수 있다.
  - Enterprise는 2027-01-19에 기본으로 켜진다.
- **Project tags 정식 출시** — 조건을 갖춘 Claude Enterprise 조직은 프로젝트·채팅·세션에 조직이 이미 쓰는 코드(비용 코드, 고객·사건 번호 등)를 태그로 붙이고, 지출 대부분을 태그별로 볼 수 있다. 조직 설정이나 API로 확인한다.
  - 자동으로 켜지지만, 소유자가 **Organization settings > Organization > Tags** 에서 **Create tag** 를 누르기 전까지는 달라지는 것이 없다.
  - 소유자는 프로젝트 밖의 채팅·세션에도 태그를 붙이도록 허용할 수 있다. 태그 이름과 값은 조직 전원이 볼 수 있다.
- **MCP 서버가 주는 Skills 정식 출시** — MCP 서버를 연결하면 도구와 함께 Skills(작업을 잘 해내는 방법을 담은 지침)를 Claude에게 준다. 베타를 벗어났다.
  - Pro·Max·Ultra는 설정할 필요 없이 켜져 있다.
  - Team·Enterprise는 기본으로 꺼져 있고 조직이 켤 수 있다. 2027-01-21부터 조건을 갖춘 구성원에게 기본으로 켜진다. 계속 끄려면 그 전에 관리자가 설정 2개를 바꾼다.

## 이번 업데이트의 핵심 키워드
**"민감 정보는 감추고, 브라우저 작업은 맡긴다"** — 잔액 숨기기, 로그인 저장, PIN·인증 코드 처리로 Claude가 민감한 정보를 다루는 브라우저 작업을 더 안전하게 대신한다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-18

### Personal Finance 개인정보 보호 모드 제공

이제 베타인 Personal Finance를 열 때 주변 사람 모두에게 잔액을 보이지 않아도 된다.

개인정보 보호 모드는 [Personal Finance](https://claude.com/resources/articles/introducing-personal-finance-in-claude)의 잔액을 숨긴다. 단, 채팅은 숨기지 않는다.

웹이나 데스크톱에서는 **Personal Finance > 점 3개 메뉴 > Turn on privacy mode** 로 이동한다. iPhone이나 Android에서는 **Personal Finance > Settings > Privacy mode** 에서 켠다. 켜져 있는 동안에도 잠금을 풀면 잔액을 다시 볼 수 있다. iPhone은 Face ID나 암호, Android는 지문이나 암호를 쓴다.

개인정보 보호 모드는 Personal Finance의 일부다. Personal Finance는 미국 Pro·Max·Ultra 요금제에서 베타로 제공한다. 개인정보 보호 모드는 웹, 데스크톱, Android 13 이상, 최신 버전 앱을 쓰는 iPhone에서 동작한다.

관련 링크: [Blog](https://claude.com/resources/articles/introducing-personal-finance-in-claude) · [Help Center](https://support.claude.com/en/articles/18185620)

출처: https://claude.com/changelog/personal-finance-privacy-mode

### 커넥터로 파일 주고받기

이제 정식 출시됐다. 지원하는 연결된 앱으로 파일을 보내고, 그 앱의 파일을 저장하라고 Claude에게 요청할 수 있다.

연결된 앱으로 파일을 보내거나, 앱이 제공하는 파일을 저장하라고 Claude에게 요청할 수 있다. 예를 들어 Claude가 만든 발표 자료를 클라우드 저장소에 넣는다. 개발자가 파일 기능을 추가한 디렉터리 커넥터에서 동작하며, Claude는 앱마다 첫 파일을 보내기 전에 사용자에게 묻는다.

파일 전송은 웹, Claude Desktop, iOS, Android, Claude Code에서 정식 제공한다. 웹용 Claude Code는 제외한다. Pro·Max·Ultra 요금제에서는 켜져 있다. Free 요금제에서는 채팅에서만 동작하며 아직 배포 중이다. Team·Enterprise 요금제에서는 소유자가 켜기 전까지 꺼져 있다.

관련 링크: [Help Center](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them)

출처: https://claude.com/changelog/files-now-work-with-connectors

### Claude 브라우저 작업용 로그인 저장

이제 로그인을 한 번 저장하면, 다음 방문 때 Claude의 클라우드 브라우저가 그 사이트에 대신 로그인한다.

로그인을 저장해 두면 다음번에 Claude가 대신 로그인한다. 비밀번호는 브라우저가 입력하며, 비밀번호 칸은 Claude에게 숨겨진다.

시작하려면 브라우저 작업 중 사이트에 로그인할 때 **Save for next time** 을 고른다.

기본적으로 저장한 비밀번호는 패스키로 잠기고, 로그인할 때마다 사용자가 승인한다. 로그인을 **Always allow** 로 설정하면 대부분의 경우 Claude가 묻지 않고 로그인한다. 이런 로그인은 Anthropic이 암호화 키를 갖고 있어 비밀번호를 열 수 있다. 많은 은행과 통합 로그인(SSO) 제공자 등 일부 로그인은 저장할 수 없다.

로그인 저장은 베타이며, 미국 Pro·Max·Ultra 요금제에 차례로 배포 중이다. 웹·Mac·iOS의 클라우드 브라우저(베타)에서 동작하며, Claude와 Claude Duet에서 쓸 수 있다. [Help Center에서 자세히 보기](https://support.claude.com/en/articles/19073289).

관련 링크: [Help Center](https://support.claude.com/en/articles/19073289)

출처: https://claude.com/changelog/saved-logins-for-browser-tasks

### PIN과 API 키를 보안 양식에 입력

브라우저 작업 중 PIN과 API 키를 채팅 대신 보안 양식에 입력할 수 있다.

Claude Cowork의 [내장 브라우저](https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork), Claude in Chrome, 클라우드 브라우저를 쓸 때, PIN과 API 키를 채팅에 붙여넣지 않고 보안 양식에 입력할 수 있다. 양식에 입력하면 브라우저가 페이지에 값을 채운다.

보안 양식으로 PIN과 API 키를 입력하는 기능은 Pro·Max·Ultra 요금제와 조건을 갖춘 Team·Enterprise 요금제에 배포 중이다. Team·Enterprise 요금제에는 클라우드 브라우저가 포함되지 않는다.

관련 링크: [Help Center](https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork) · [Docs](https://claude.com/docs/cowork/built-in-browser#pins-security-answers-api-keys-and-passcodes)

출처: https://claude.com/changelog/secure-form-pins-and-api-keys

### Team 요금제에서 Claude가 인증 코드 찾기

Team 요금제에서 Claude가 브라우저 작업 중 2단계 인증 코드를 찾아, 사용자가 승인하면 채운다.

[Claude Cowork의 내장 브라우저](https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork), Claude in Chrome, 클라우드 브라우저에서 작업 도중 사이트가 2단계 인증 코드를 요구하면, Claude가 이메일 같은 연결된 앱에서 코드를 찾아 사용자 승인 후 채우게 할 수 있다. Claude는 찾은 코드를 볼 수 있으므로, 원할 때는 언제든 직접 입력해도 된다.

Claude가 코드를 찾는 기능은 이제 Team 요금제에서 정식 제공하며, Pro·Max·Ultra 요금제에서는 이미 제공 중이다. 기본으로 켜져 있고 관리자가 Organization settings에서 끌 수 있다. Enterprise 요금제에서는 2027년 1월 19일에 기본으로 켜진다. Team·Enterprise 요금제에는 클라우드 브라우저가 포함되지 않는다.

관련 링크: [Help Center](https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork) · [Docs](https://claude.com/docs/cowork/built-in-browser#sign-in-codes)

출처: https://claude.com/changelog/claude-finds-verification-codes

### Project tags 정식 출시

Project tags가 조건을 갖춘 Claude Enterprise 조직에 정식 출시됐다. 조직이 이미 쓰는 코드로 프로젝트·채팅·세션에 태그를 붙이고, 지출 대부분을 태그별로 볼 수 있다.

Project tags가 정식 출시됐다. 비용 코드나 고객·사건 번호처럼 조직이 이미 쓰는 코드로 프로젝트·채팅·세션에 태그를 붙이고, 지출 대부분을 조직 설정이나 API에서 태그별로 볼 수 있다. Project tags는 [조건을 갖춘 Claude Enterprise 조직](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags)용이다.

조건을 갖춘 조직에서는 Project tags가 자동으로 켜지지만, Owner가 [**Organization settings > Organization > Tags**](https://claude.ai/admin-settings/tags)에서 **Create tag** 를 고르기 전까지는 달라지는 것이 없다. Owner는 프로젝트 밖의 채팅과 세션에도 태그를 붙이도록 허용할 수 있다. 태그 이름과 값은 조직 전원이 볼 수 있다.

관련 링크: [Project tags article](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)

출처: https://claude.com/changelog/project-tags-is-now-generally-available

### MCP 서버가 주는 Skills 정식 출시

MCP 서버가 도구와 함께 전달하는 Skills가 정식 출시됐다. Pro·Max·Ultra 요금제에서 기본으로 켜져 있다.

[Skills over MCP](https://claude.com/changelog/mcp-servers-now-deliver-skills)가 베타를 벗어났다. MCP 서버를 연결하면, 서버가 도구와 함께 Skills(작업을 잘 해내기 위한 지침)를 Claude에게 줄 수 있다. 이 기능은 Pro·Max·Ultra 요금제에서 따로 설정할 스위치 없이 켜져 있다.

Team·Enterprise 요금제에서는 기본으로 꺼져 있으며, 조직이 켤 수 있다. 2027년 1월 21일에 조건을 갖춘 Team·Enterprise 구성원에게 기본으로 켜진다. 관리자는 그 전에 [설정 2개를 바꿔](https://code.claude.com/docs/en/mcp#mcp-skills-default-change) 계속 꺼 둘 수 있다.

관련 링크: [Docs](https://code.claude.com/docs/en/mcp#use-skills-from-mcp-servers)

출처: https://claude.com/changelog/skills-from-mcp-servers-are-generally-available
