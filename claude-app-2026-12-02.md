# Claude 앱 업데이트 2026-12-02

> 배포일: 2026-12-02
> 작성일: 2026-12-04

---

# 요약본

## 신기능 (3건)
- **조직의 모바일 앱 접근 제어** — Team·Enterprise 플랜 Owner가 멤버의 Claude 모바일 앱 접근을 제한하거나 막을 수 있다.
  - 옵션은 3가지다. **No restriction**(제한 없음), **Block unmanaged apps**(관리되지 않는 앱 차단, Claude for Intune만 허용), **Block all mobile apps**(모든 모바일 앱 차단).
  - Claude for Intune은 Intune(회사가 직원 기기 앱을 관리하는 Microsoft 도구)으로 관리되는 Claude 앱이다. iOS 전용이고, 이를 설정한 Enterprise 플랜에서만 쓸 수 있다.
  - Enterprise는 사용자 지정 역할(custom role)마다 따로 설정할 수 있다.
  - 기본값은 **No restriction**이다. 12월 2일 이후 HIPAA를 처음 켠 조직만 **Block all mobile apps**로 시작한다. HIPAA는 미국 의료정보 보호 규정이다.
  - 웹(휴대폰 브라우저 포함)과 Claude Desktop에는 적용되지 않는다. 푸시 알림은 계속 올 수 있다.
- **민감도 레이블 기반 파일·이메일 차단 정식 출시(GA)** — Enterprise 플랜에서 정식 제공한다. 조직이 고른 Microsoft Purview 민감도 레이블이 붙은 파일·이메일은 Claude가 읽지 않는다. Microsoft Purview는 문서에 '대외비' 같은 보안 등급 표시를 붙이는 Microsoft 도구다.
  - 적용 범위는 Microsoft 365 커넥터, 그리고 Claude for Word·Excel·PowerPoint·Outlook이다. Office 앱은 멤버가 Claude 조직 계정으로 로그인했을 때만 해당한다.
  - 최선 노력(best-effort) 방식의 필터다. Microsoft가 알려주는 레이블에 의존하고, 모든 파일과 화면을 다루지는 않는다. 조직 자체의 접근 제어를 대신하지 않는다.
  - 기본값은 꺼짐이다. Owner가 **Organization settings > Data and privacy > Blocked sensitivity labels**에서 켠다.
  - 켜면 해당 Microsoft 테넌트 계정으로 커넥터를 쓰는 모든 사람에게 적용된다. Claude 조직 밖의 사람도 포함된다. 테넌트는 회사 단위의 Microsoft 계정 공간이다.
  - HIPAA를 켠 조직 등 일부 조직은 쓸 수 없다.
- **Claude Science 접근이 Claude 안으로 이동** — Claude Science(베타)를 웹과 Claude 데스크톱 앱에서 쓸 수 있게 된다. Claude Science 플러그인을 추가하면 된다. 단독 Claude Science 앱 접근은 종료한다.
  - 배포는 Pro·Max·Ultra 플랜이 먼저이고 Team·Enterprise 플랜이 뒤따른다.
  - 단독 앱에서 한 작업(채팅·프로젝트·아티팩트)은 쓰던 기기에 남는다. Claude로 자동으로 옮겨지지 않는다. 사용자가 무엇을 복사할지 고르며, 관리자가 이 기능을 켜야 할 수 있다. 원본은 그대로 남는다.
  - 기존 단독 앱은 설치된 곳에서 2026년 12월 16일까지 쓸 수 있다. Enterprise 플랜은 2027년 1월 8일까지다.

## 이번 업데이트의 핵심 키워드
**"조직 관리자 통제 강화와 Claude Science 통합"** — 모바일 접근과 민감 문서 읽기를 관리자가 막을 수 있게 됐고, Claude Science가 Claude 본체로 들어온다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude apps · 2026-12-02

### 조직의 모바일 앱 접근 제어

Team·Enterprise 플랜의 Owner는 Claude 모바일 앱에서 조직에 접근하는 것을 제한하거나 차단할 수 있다.

이제 Team·Enterprise 플랜의 Owner는 멤버가 Claude 모바일 앱에서 조직에 접근할 수 있는지 제어할 수 있다. 옵션은 3가지다. **No restriction**, **Block unmanaged apps**(Claude for Intune만 허용. iOS 전용이며, 이를 설정한 Enterprise 플랜에 한함), **Block all mobile apps**. Enterprise에서는 사용자 지정 역할(custom role)마다 따로 설정할 수도 있다.

조직은 **No restriction**에서 시작한다. 단 12월 2일부터 HIPAA를 처음 켜는 조직은 **Block all mobile apps**에서 시작한다. 이 설정은 웹의 Claude(휴대폰 브라우저 포함)와 Claude Desktop에는 영향을 주지 않는다. 푸시 알림은 계속 도착할 수 있다.

관련 링크: [Help Center](https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps)

출처: https://claude.com/changelog/control-claude-mobile-access

### 민감도 레이블로 파일·이메일 차단, 정식 출시

민감도 레이블 차단이 정식 출시됐다. 조직이 차단한 Microsoft Purview 레이블이 붙은 콘텐츠는 Microsoft 365 커넥터나 Claude for Word·Excel·PowerPoint·Outlook에서 Claude가 읽지 않는다. 최선 노력(best-effort) 방식이다.

민감도 레이블 차단이 Enterprise 플랜에서 정식 출시됐다. 조직이 차단할 Microsoft Purview 민감도 레이블을 고르면, Claude는 그 레이블이 붙은 파일과 이메일을 읽지 않는다. 적용 범위는 Microsoft 365 커넥터, 그리고 멤버가 Claude 조직 계정으로 로그인했을 때의 Claude for Word·Excel·PowerPoint·Outlook이다.

레이블 차단은 Microsoft가 보고하는 레이블에 의존하는 최선 노력 방식의 필터다. 모든 파일이나 화면을 다루지는 않는다. 따라서 이 설정이 조직 자체의 접근 제어를 대신해서는 안 된다.

기본값은 꺼짐이다. Owner가 [**Organization settings > Data and privacy > Blocked sensitivity labels**](https://claude.ai/admin-settings/sensitivity-labels)에서 켠다. 켜면 해당 Microsoft 테넌트 계정으로 커넥터를 쓰는 모든 사람에게 적용된다. Claude 조직 밖의 사람도 포함된다. HIPAA를 켠 조직 등 일부 조직은 쓸 수 없다. 설정 방법, 검사하지 않는 대상, 쓸 수 없는 대상은 [Help Center 문서](https://support.claude.com/en/articles/18549037-block-files-and-email-from-claude-by-sensitivity-label)에서 다룬다.

관련 링크: [Help Center](https://support.claude.com/en/articles/18549037-block-files-and-email-from-claude-by-sensitivity-label) · [Docs](https://claude.com/docs/office-agents/sensitivity-labels)

출처: https://claude.com/changelog/sensitivity-label-blocking-generally-available

### Claude Science 접근이 Claude 안으로 이동

Claude Science(베타) 접근이 웹과 Claude 데스크톱 앱의 Claude 안으로 배포되고 있다. 단독 Claude Science 앱을 통한 접근은 종료된다.

[Claude Science 플러그인을 추가](https://claude.ai/science)하면 웹과 데스크톱 앱의 Claude에서 Claude Science를 쓸 수 있다. 이 변경은 Pro·Max·Ultra 플랜에 먼저 배포되고, Team·Enterprise 플랜이 뒤따른다.

단독 Claude Science 앱에서 한 이전 작업은 앱을 쓰던 컴퓨터나 기기에 남는다. 단독 앱의 채팅·프로젝트·아티팩트는 Claude로 자동으로 옮겨지지 않는다. 무엇을 Claude로 복사할지는 사용자가 고른다(관리자가 이 기능을 켜야 할 수 있다). 원본은 그대로 남는다. [자세히 보기](https://claude.com/docs/claude-science/migration-faq).

단독 앱의 기존 사용자는 설치된 곳에서 2026년 12월 16일까지 계속 쓸 수 있다. Enterprise 플랜은 2027년 1월 8일까지다. 그 이후에는 Claude에서 Claude Science를 쓸 수 있게 되면 그곳에서 사용한다.

관련 링크: [Docs](https://claude.com/docs/claude-science-in-claude/overview) · [Migration guide](https://claude.com/docs/claude-science/migration-faq)

출처: https://claude.com/changelog/claude-science-moving-into-claude
