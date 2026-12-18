# Claude 앱 업데이트 2026-12-17

> 배포일: 2026-12-17
> 작성일: 2026-12-18

---

# 요약본

## 신기능 (6건)
- **Claude Sheets 정식 출시(GA)** — 채팅에서 트래커·예산·재무 모델을 요청하면 Claude가 탭과 수식이 들어간 스프레드시트를 만든다. 사용자, 팀, Claude가 함께 편집한다. Free를 포함한 모든 플랜에 순차 배포한다.
  - Connected sheets: 커넥터(외부 서비스 연결)에서 데이터를 받아 탭을 채운다. 다시 내보낼 필요 없이 클릭 한 번으로 새로고침한다.
  - Dynamic sheets: 슬라이더를 움직여 모델의 시나리오를 시험한다. 숫자마다 어떤 수식에서 나왔는지 따라갈 수 있다.
  - Custom visuals: 원하는 차트를 말로 설명하면 시트 위에 바로 그려진다.
  - Walkthroughs: 큰 시트를 Claude가 단계별로 안내한다.
  - Claude Data가 Claude Sheets의 데이터를 읽는다. 피벗 테이블, 필터 보기, 추가 함수가 들어오고 더 큰 시트를 다룰 수 있다.
  - Enterprise 플랜은 설정을 고르지 않은 대상 조직에 1월 6일부터 기본으로 켜진다.
- **Claude Whiteboards 정식 출시(GA)** — 11월 베타를 끝냈다. 팀이 공유 보드에서 Claude와 함께 브레인스토밍한다. Claude는 계획을 정리하고, 메모를 주제별로 묶고, 보드를 문서나 덱으로 바꾼다.
  - Free·Pro·Max·Ultra·Team·Enterprise 플랜에 배포한다. Free 플랜은 링크나 초대로 보드를 공유하지 못한다.
  - Team 플랜은 기본으로 켜져 있다. Enterprise 플랜은 설정을 고르지 않은 대상 조직에 1월 6일부터 기본으로 켜진다.
- **Claude Motion 정식 출시(GA)** — Team·Enterprise 플랜에서 베타를 끝냈다. 차트·텍스트·도형·이미지를 애니메이션으로 만든다. Claude가 애니메이션을 코드로 작성하므로 단어·숫자·타이밍을 하나하나 고칠 수 있다. Enterprise 플랜은 설정을 고르지 않은 대상 조직에 1월 6일부터 기본으로 켜진다.
- **Claude Data 인증 쿼리·라이브 공유 정식 출시(GA)** — 데이터팀이 승인한 공식 쿼리를 "인증"해 두면 새 대시보드가 그 쿼리를 다시 쓴다. 인증 쿼리로 만든 차트에는 배지가 붙는다.
  - 라이브 공유: 공유받은 사람은 원본 데이터 소스 권한이 없어도 공유자의 연결로 나온 결과를 본다. 대시보드에 필요한 쿼리만 대상이다.
  - Team 플랜은 둘 다 기본으로 켜진다. Enterprise는 대부분 조직에서 인증 쿼리가 2027년 1월 6일부터 기본으로 켜진다. 라이브 공유는 기본으로 꺼져 있고, 베타 때 켠 조직은 그대로 유지한다.
  - Team·Enterprise 플랜에서 웹·데스크톱·모바일 모두 쓸 수 있다. 데이터 웨어하우스나 CRM 같은 데이터 커넥터가 필요하다. 관리자는 **Organization settings > Artifacts**에서 Claude Data와 라이브 공유를 각각 켜고 끈다.
- **Smart Reports MCP 베타** — Enterprise 관리자가 일반 채팅에서 "우리 조직이 Claude를 어떻게 쓰는지" 묻고, CRM 같은 자체 커넥터 데이터와 비교한다.
  - Owner가 **Organization settings > Organization > Capabilities > Analytics**에서 켜고, 쓰려는 사람이 각자 **Settings > Capabilities**에서 켠다. 사용량 데이터가 보이기까지 며칠 걸릴 수 있다.
  - 대상 Enterprise 조직 한정 베타이며 기본으로 꺼져 있다. Owner·관리자·Analytics 권한이 있는 맞춤 역할이 쓸 수 있다.
- **Quick write 받아쓰기 베타** — Claude Desktop(macOS·Windows·Linux X11)에서 다른 앱에 말로 입력한다. 말한 내용이 커서 위치에 바로 입력된다. Free·Pro·Max·Ultra 플랜에 베타로 배포한다.
  - Settings > Desktop app > Quick write에서 Dictate anywhere를 켠다. macOS는 손쉬운 사용(Accessibility)·마이크 권한을 허용한다. Claude 기기 정책이 걸린 컴퓨터는 관리자가 켜기 전까지 꺼져 있다.
  - macOS는 오른쪽 Command, Windows·Linux는 오른쪽 Ctrl을 누른 채 말한다. 기본으로 말한 내용을 다듬어 주므로 말하다가 고쳐 말해도 된다. Clean up dictation을 끄면 말한 그대로 입력된다.

## 이번 업데이트의 핵심 키워드
**"협업 작업 도구의 대거 정식 출시"** — Sheets·Whiteboards·Motion·Data 기능이 베타를 끝내고 정식 제공되며, Enterprise는 1월 6일부터 기본 활성화된다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-17

### Claude Sheets 정식 출시

트래커, 예산, 재무 모델을 요청하면 Claude가 사용자, 팀, Claude가 함께 편집할 수 있는 작동하는 시트를 만든다.

Claude Sheets가 정식 출시되어 Free를 포함한 모든 플랜에 배포된다. 어떤 채팅에서든 Claude에게 트래커, 예산, 모델을 요청하면 탭과 수식이 있는 스프레드시트를 받는다. 사용자와 팀은 Claude와 함께 이를 계속 편집할 수 있다.

이제 다음 기능도 사용할 수 있다.

- **Connected sheets:** 커넥터에서 탭을 채운 뒤, 데이터를 다시 내보내는 대신 클릭 한 번으로 새로고침한다.
- **Dynamic sheets:** 슬라이더를 움직여 모델의 시나리오를 시험하고, 어떤 숫자든 그 수식까지 추적한다.
- **Custom visuals:** 차트를 설명하면 그리드 위에 바로 생성된다.
- **Walkthroughs:** 큰 시트를 Claude가 단계별로 안내한다.

Claude Data가 이제 Claude Sheets의 데이터를 읽을 수 있다.

피벗 테이블, 필터 보기, 더 많은 함수, 더 큰 시트를 위한 공간도 제공된다.

Enterprise 플랜에서는 설정을 선택하지 않은 대상 조직에 1월 6일부터 Claude Sheets가 기본으로 켜진다. Help Center에 [사용 가능한 조직](https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets)이 나와 있다.

관련 링크: [Help Center](https://support.claude.com/en/articles/18324300)

출처: https://claude.com/changelog/claude-sheets-is-generally-available

### Claude Whiteboards 정식 출시

팀이 공유 보드에서 Claude와 함께 브레인스토밍하는 Claude Whiteboards가 정식 출시되었다.

Claude Whiteboards가 11월에 시작한 베타를 끝내고 정식 출시되었다. 팀은 하나의 공유 보드에서 Claude와 함께 브레인스토밍하며, Claude는 계획을 정리하거나, 모두의 메모를 주제별로 묶거나, 보드를 문서나 덱으로 바꿀 수 있다.

Claude Whiteboards는 Free, Pro, Max, Ultra, Team, Enterprise 플랜에 배포된다. Free 플랜에서는 링크나 초대로 보드를 공유할 수 없다. Team 플랜에서는 기본으로 켜져 있다. Enterprise 플랜에서는 설정을 선택하지 않은 대상 조직에 1월 6일부터 기본으로 켜진다. 시작하려면 [Help Center](https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards)를 참고한다.

관련 링크: [베타 소개 글 읽기](https://claude.com/resources/articles/sheets-whiteboards-data)

출처: https://claude.com/changelog/claude-whiteboards-is-now-generally-available

### Claude Motion 정식 출시

Claude Motion이 Team·Enterprise 플랜에서 정식 출시되었다. 차트, 텍스트, 도형, 이미지에 애니메이션을 넣고, 어떤 단어·숫자·타이밍이든 바꿀 수 있다.

Claude Motion이 베타를 끝내고 Team·Enterprise 플랜에서 정식 출시되었다. 직접 만든 차트, 텍스트, 도형, 이미지를 Claude가 코드로 작성하는 애니메이션으로 바꿀 수 있으므로, 어떤 단어·숫자·타이밍이든 편집할 수 있다.

Enterprise 플랜에서는 설정을 선택하지 않은 대상 조직에 1월 6일부터 Claude Motion이 기본으로 켜진다.

시작하려면 [Help Center](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion)를 참고한다.

관련 링크: [Help Center](https://support.claude.com/en/articles/17454997)

출처: https://claude.com/changelog/claude-motion-is-now-generally-available

### Claude Data 인증 쿼리와 라이브 공유 정식 출시

Claude Data의 인증 쿼리와 라이브 공유가 베타를 끝냈다.

Claude Data의 [인증 쿼리](https://support.claude.com/en/articles/17454700-get-started-with-claude-data)와 라이브 공유가 정식 출시되었다. 데이터팀이 승인한 공식 쿼리를 인증하면 새 대시보드가 이를 재사용할 수 있고, 인증 쿼리로 만든 차트에는 배지가 붙는다.

Team 플랜에서는 인증 쿼리와 라이브 공유가 모두 기본으로 켜진다. 대부분의 Enterprise 조직에서는 인증 쿼리가 2027년 1월 6일부터 기본으로 켜진다. Enterprise 플랜에서 라이브 공유는 기본으로 꺼진 상태를 유지한다. 베타 기간에 라이브 공유를 켠 조직은 켠 상태를 유지한다.

라이브 공유를 쓰면, 공유한 대시보드를 여는 조직 구성원은 그 뒤의 데이터 소스에 접근 권한이 없더라도 공유자의 연결로 나온 결과를 본다. 라이브 공유는 대시보드에 필요한 쿼리만 대상으로 한다.

인증 쿼리와 라이브 공유는 Team·Enterprise 플랜의 Claude Data에서 웹, 데스크톱, 모바일로 사용할 수 있으며, 웨어하우스나 CRM 같은 데이터 커넥터가 필요하다.

관리자는 [**Organization settings > Artifacts**](https://claude.ai/admin-settings/artifacts)에서 언제든 Claude Data를 켜거나 끌 수 있으며, 같은 위치에서 라이브 공유를 따로 켜거나 끌 수 있다.

관련 링크: [Artifacts 설정 열기](https://claude.ai/admin-settings/artifacts) · [Help Center](https://support.claude.com/en/articles/17454700-get-started-with-claude-data)

출처: https://claude.com/changelog/claude-data-certified-queries-live-sharing-ga

### Smart Reports MCP 베타 출시

Smart Reports MCP를 쓰면 Claude Enterprise 관리자가 채팅에서 조직의 Claude 사용 현황을 Claude에게 물어볼 수 있다.

Claude Enterprise 관리자는 이제 일반 채팅에서 조직이 Claude를 어떻게 쓰는지 Claude에게 묻고, 그 답을 CRM 같은 자체 커넥터의 데이터와 비교할 수 있다.

시작하려면 Owner가 **Organization settings > Organization > Capabilities > Analytics**에서 **Smart Reports MCP**를 켜고, 사용하려는 각 사람이 자신의 **Settings > Capabilities**에서 켠다. 켠 뒤 조직의 사용량 데이터가 표시되기까지 며칠 걸릴 수 있다.

Smart Reports MCP는 대상 Claude Enterprise 조직에 베타로 제공되며 기본으로 꺼져 있다. Owner, 관리자, Analytics 접근 권한이 있는 맞춤 역할이 사용할 수 있다.

관련 링크: [Help Center](https://support.claude.com/en/articles/19100238)

출처: https://claude.com/changelog/smart-reports-mcp

### Quick write로 받아쓰기

현재 베타로 배포 중인 Quick write를 쓰면 macOS, Windows, Linux(X11)의 다른 앱에서 Claude로 받아쓰기를 할 수 있으며, 말한 내용이 커서 위치에 입력된다.

macOS, Windows, Linux(X11)용 Claude Desktop에서 이제 컴퓨터의 다른 앱에 Claude로 받아쓰기를 할 수 있다. Quick write는 Free, Pro, Max, Ultra 플랜에 베타로 배포된다.

시작하려면 Claude Desktop에서 Settings > Desktop app으로 이동해 Quick write 아래의 Dictate anywhere를 켠다. macOS에서는 요청 시 Accessibility(손쉬운 사용)와 Microphone(마이크) 접근을 허용한다. Claude 기기 정책이 적용된 컴퓨터에서는 관리자가 켤 때까지 Quick write가 꺼져 있다.

그다음 macOS에서는 오른쪽 Command, Windows와 Linux에서는 오른쪽 Ctrl을 누른 채로, 평소 말하듯 쓰고 싶은 내용을 말한다. Quick write는 기본으로 말한 내용을 다듬으므로 말하면서 스스로 고쳐 말할 수 있고, Clean up dictation을 끄면 말한 그대로의 단어를 받는다. 텍스트는 커서 위치에 입력되므로 긴 이메일도 초안 안에서 바로 받아쓸 수 있다.

관련 링크: [Help Center](https://support.claude.com/en/articles/18981055)

출처: https://claude.com/changelog/dictate-with-quick-write
