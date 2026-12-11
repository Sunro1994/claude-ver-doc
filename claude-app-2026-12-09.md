# Claude 앱 업데이트 2026-12-09

> 배포일: 2026-12-09
> 작성일: 2026-12-11

---

# 요약본

## 신기능 (5건)
- **IP Allowlist API 베타** — Claude Enterprise와 Claude Console 조직은 이제 Admin API로 조직의 IP 허용 목록을 조회하고 교체할 수 있다.
  - 현재 목록은 `GET /v1/organizations/ip_allowlist`에 베타 헤더 `admin-ip-allowlist-2026-10-22`를 붙여 조회한다.
  - 베타 기간에는 사양이 바뀔 수 있다.
- **Explore 베타** — 동료가 공유한 아티팩트(대시보드, 계산기 등)를 찾아 쓰는 페이지다. 웹과 데스크톱에서 쓸 수 있다.
  - **Make your own**을 누르면 Claude로 고칠 수 있는 개인 사본이 만들어진다.
  - 아티팩트를 Explore에 올리려면 회사에 공유하고 **Show on Explore**를 켜 둔다. 동료가 만든 사본에는 원본의 파일과, 그 동료가 볼 수 있는 저장 데이터가 함께 담길 수 있다.
  - Team 플랜은 기본으로 켜져 있다. Enterprise 플랜은 소유자가 **Organization settings**에서 켜기 전까지 꺼져 있다.
  - 로그인 없이 볼 수 있는 공개 Explore 페이지도 있다. 다만 EU와 영국에서는 쓸 수 없다.
- **커넥터 요청 관리 API 베타** — Enterprise 관리자는 Admin API로 조직의 커넥터와 커넥터 요청을 조회할 수 있다. 누가 요청했는지도 나온다.
  - 요청을 승인하거나 거부할 수 있다. 거부할 때 해당 커넥터를 함께 차단할지 고를 수 있다. 차단을 걸거나 풀 수도 있다.
  - 조회에는 `read:connectors`, `read:org_audit`, `read:compliance_org_data` 중 하나의 권한 범위(scope)가 필요하다. 변경에는 `write:connector_requests`가 필요하다.
  - API로 바꾼 내용은 모두 컴플라이언스 활동 피드에 기록된다. HIPAA 조직은 쓸 수 없다.
- **Security Center 정식 출시** — Claude Enterprise 조직의 채팅, Cowork, Claude Code 보안 설정 상태를 한 페이지에서 확인한다.
  - 항목마다 현재 값을 보여 준다. 더 나은 설정이 분명한 항목에는 권장 값도 함께 보여 준다. 기준을 통과하지 못한 항목은 왜 중요한지와 어디서 바꾸는지를 알려 준다.
  - Anthropic의 설정 모범 사례를 바탕으로 한 안내다. 인증이나 법·표준 준수를 보장하지 않는다. HIPAA 대응 조직에서는 기본으로 꺼져 있다.
  - Owner, Primary Owner, 커스텀 역할에 **Security posture** 권한이 있는 구성원이 웹의 **Organization settings > Security posture**에서 연다.
- **Compliance API에서 Microsoft Purview 민감도 레이블 제공(베타)** — 구성원이 채팅이나 프로젝트에 올린 Word, Excel, PowerPoint, PDF 파일의 Purview 민감도 레이블을 Compliance API로 받을 수 있다.
  - 레이블은 업로드된 파일에서 직접 읽는다. 그래서 따로 켜거나 Purview에서 설정할 것이 없다.
  - Activity Feed의 업로드 이벤트에 레이블 ID가 담길 수 있다. 파일 메타데이터 엔드포인트와 채팅 메시지 엔드포인트도 채팅 속 파일의 레이블을 돌려줄 수 있다.

## 개선/수정 (2건)
- **Unified Claude에서 고객 관리형 암호화 키(CMEK) 지원** — 조직이 직접 관리하는 암호화 키(CMEK)를 설정한 대상 조직에서 Unified Claude를 쓸 수 있다. CMEK를 쓰면 꺼지거나 동작이 달라지는 기능은 CMEK 적용 범위 문서에 정리돼 있다.
- **Microsoft 365 커넥터 쓰기 도구가 기본으로 켜짐** — 12월 9일부터 단계적으로 적용된다. 대상은 11월 9일 이전에 Microsoft 365 커넥터를 처음 추가한 Team·Enterprise 조직이다. 기본으로 꺼져 있고 관리자가 차단하지 않은 쓰기 도구가 Always ask 상태로 켜진다.
  - 저장된 설정은 유지된다. 차단된 도구나 커넥터는 계속 Blocked 상태로 남는다.
  - Always allow로 설정된 도구는 Claude가 묻지 않고 쓸 수 있다. "Automatically approve" 모드와 일부 예약 작업에서도 마찬가지다.
  - Connectors 화면에서 설정을 저장하면 바로 적용된다. 차단이 풀린 도구가 켜지고, 구성원이 예전에 고른 Always allow가 적용될 수 있다.

## 이번 업데이트의 핵심 키워드
**"Enterprise 관리·보안 통제 강화"** — 보안 상태 점검, IP 허용 목록·커넥터·민감도 레이블을 API로 다루는 기능이 들어왔고, 사내 아티팩트를 공유하는 Explore가 시작됐다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-09

### 이제 Unified Claude를 자체 암호화 키로 사용할 수 있습니다

Unified Claude가 이제 고객 관리형 암호화 키(CMEK)와 함께 작동합니다.

고객 관리형 암호화 키(CMEK)를 설정한 대상 조직이 쓸 수 있습니다. 꺼지거나 바뀌는 기능은 [What CMEK covers on Claude Enterprise](https://platform.claude.com/docs/en/manage-claude/cmek-coverage-claude-enterprise)에 나와 있습니다.

관련 링크: [See what CMEK covers](https://platform.claude.com/docs/en/manage-claude/cmek-coverage-claude-enterprise)

출처: https://claude.com/changelog/unified-claude-works-with-cmek

### IP Allowlist API 베타 제공

Claude Enterprise와 Claude Console 조직은 이제 Admin API로 IP 허용 목록을 관리할 수 있습니다(베타).

이제 [Admin API](https://platform.claude.com/docs/en/manage-claude/admin-api)로 조직의 [IP 허용 목록](https://platform.claude.com/docs/en/manage-claude/ip-allowlist)을 조회하고 교체할 수 있습니다. [IP Allowlist API 문서](https://platform.claude.com/docs/en/manage-claude/ip-allowlist-api)에 나온 대로 `GET /v1/organizations/ip_allowlist`에 `admin-ip-allowlist-2026-10-22` 베타 헤더를 붙여 현재 목록부터 조회해 보세요.

IP Allowlist API는 대상 Claude Enterprise·Claude Console 조직에 베타로 제공됩니다. 베타 기간에는 바뀔 수 있습니다.

관련 링크: [Read the docs](https://platform.claude.com/docs/en/manage-claude/ip-allowlist-api)

출처: https://claude.com/changelog/ip-allowlist-api-beta

### Explore 베타 제공

새 Explore 페이지에서 동료가 공유한 아티팩트를 찾아 활용하세요. 웹과 데스크톱에서 베타로 제공됩니다.

이제 [Explore](https://claude.ai/explore)에서 동료가 공유한 대시보드, 계산기 같은 아티팩트를 찾을 수 있습니다. 그대로 쓰거나 **Make your own**을 눌러 Claude로 고칠 수 있는 개인 사본을 만드세요.

아티팩트를 Explore에 올리려면 회사에 공유하고 **Show on Explore**를 켜 둔 상태로 두세요. 동료가 내 아티팩트로 자기 버전을 만들면, 그 버전에 내 아티팩트의 파일과 그 동료가 볼 수 있는 저장 데이터가 포함될 수 있습니다.

Explore는 [대상 Team·Enterprise 플랜](https://support.claude.com/en/articles/18944548)에 베타로 제공됩니다. Team은 기본으로 켜져 있습니다. Enterprise는 소유자가 **Organization settings**에서 Explore를 켜기 전까지 꺼져 있습니다.

공개 Explore 페이지도 있습니다. 누구나 로그인 없이 볼 수 있지만 EU와 영국에서는 쓸 수 없습니다.

자세한 내용은 [블로그](https://claude.com/resources/articles/explore-artifacts)를 참고하세요.

관련 링크: [Open Explore](https://claude.ai/explore) · [Blog](https://claude.com/resources/articles/explore-artifacts) · [Help Center](https://support.claude.com/en/articles/18944548)

출처: https://claude.com/changelog/explore-is-now-in-beta

### API로 커넥터 요청 관리

Enterprise 플랜 관리자는 이제 Admin API로 커넥터 요청을 관리하고 조직의 커넥터 목록을 조회할 수 있습니다(베타).

이제 Admin API로 조직의 커넥터와 커넥터 요청 목록을 조회할 수 있습니다. 각 요청을 누가 했는지도 나옵니다. 요청을 승인하거나 거부할 수 있고, 거부할 때 커넥터를 함께 차단할지 고를 수 있습니다. 조회에는 `read:connectors`, `read:org_audit`, `read:compliance_org_data` scope 중 하나를 쓸 수 있고, 변경에는 `write:connector_requests`가 필요합니다.

차단을 걸거나 풀 수도 있습니다. API로 바꾼 내용은 모두 컴플라이언스 활동 피드에 기록됩니다.

커넥터 엔드포인트는 Enterprise 플랜에 베타로 제공됩니다. HIPAA 조직은 포함되지 않습니다.

관련 링크: [Blog](https://claude.com/resources/articles/microsoft-purview-sensitivity-labels) · [Docs](https://platform.claude.com/docs/en/api/beta/organization/connector_requests)

출처: https://claude.com/changelog/admins-can-now-audit-connectors

### Security Center 정식 출시

Security Center가 정식 출시되었습니다. Claude Enterprise Owner와 이들이 지정한 구성원이 채팅, Cowork, Claude Code 보안 설정을 점검할 수 있습니다.

Security Center가 Claude Enterprise에 정식 출시되었습니다. 조직의 보안 설정이 어떤 상태인지 한 페이지에서 볼 수 있습니다.

각 항목은 현재 값을 보여 줍니다. 어느 한 설정이 분명히 더 나은 경우에는 권장 값도 보여 줍니다. 기준을 통과하지 못한 항목은 왜 중요한지와 어디서 바꾸는지를 확인할 수 있습니다.

Security Center는 Anthropic의 설정 모범 사례를 바탕으로 한 안내입니다. 인증이 아니며, 어떤 법이나 표준을 준수한다고 보장하지 않습니다. HIPAA 대응 조직에서는 기본으로 꺼져 있습니다.

Owner, Primary Owner, 커스텀 역할에 **Security posture** 권한이 있는 구성원이 웹의 **Organization settings > Security posture**에서 열 수 있습니다.

관련 링크: [Open the security center](https://claude.ai/admin-settings/security-center) · [Help Center](https://support.claude.com/en/articles/18246629)

출처: https://claude.com/changelog/security-center-is-generally-available

### Compliance API에서 Microsoft Purview 민감도 레이블 제공(베타)

대상 Claude Enterprise 조직은 이제 업로드된 파일의 Microsoft Purview 민감도 레이블을 Compliance API로 받을 수 있습니다(베타).

Compliance API가 이제 구성원이 채팅이나 프로젝트에 올린 Word, Excel, PowerPoint, PDF 파일의 Microsoft Purview 민감도 레이블을 보여 줍니다. 따로 켤 것이 없습니다. 레이블은 업로드된 각 파일에서 직접 가져오므로 Purview에서 설정할 것도 없습니다.

예를 들어 누군가 Confidential 레이블이 붙은 스프레드시트를 프로젝트에 추가하면, [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed)의 해당 업로드 이벤트에 그 레이블 ID가 담길 수 있습니다. 파일 메타데이터 엔드포인트와 채팅 메시지 엔드포인트도 채팅 속 파일의 레이블을 돌려줄 수 있습니다.

관련 링크: [Read the labels docs](https://platform.claude.com/docs/en/manage-claude/compliance-content-data#sensitivity-labels) · [Blog](https://claude.com/resources/articles/microsoft-purview-sensitivity-labels)

출처: https://claude.com/changelog/compliance-api-sensitivity-labels-beta

### Microsoft 365 커넥터 쓰기 도구가 기본으로 켜짐

12월 9일부터, 11월 9일 이전에 커넥터를 처음 추가한 조직에서 기본으로 꺼져 있던 Microsoft 365 쓰기 도구가 Always ask 상태로 단계적으로 켜집니다.

12월 9일부터, 11월 9일 이전에 Microsoft 365 커넥터를 처음 추가한 대상 Team·Enterprise 조직에서는 기본으로 꺼져 있고 관리자가 차단하지 않은 [쓰기 도구](https://claude.com/changelog/microsoft-365-connector-write-tools)가 Always ask 상태로 단계적으로 켜집니다.

저장된 설정은 유지됩니다. 따라서 차단된 도구나 커넥터는 Blocked 상태로 남습니다. 도구가 Always allow로 설정돼 있으면 Claude가 누구에게도 먼저 묻지 않고 그 도구를 쓸 수 있습니다. "Automatically approve" 모드와 일부 예약 작업에서도 마찬가지입니다.

[Connectors](https://claude.ai/admin-settings/connectors)에서 쓰기 도구를 검토하고 끄고 싶은 도구를 차단할 수 있습니다. 저장하면 바로 적용됩니다. 차단이 풀린 도구가 켜지고, 구성원이 예전에 고른 Always allow가 적용될 수 있어 Claude가 더는 묻지 않을 수 있습니다. 자세한 내용은 [Help Center](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)를 참고하세요.

관련 링크: [Connector setup guide](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)

출처: https://claude.com/changelog/microsoft-365-write-tools-turning-on
