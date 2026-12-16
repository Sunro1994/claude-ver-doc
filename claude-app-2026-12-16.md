# Claude 앱 업데이트 2026-12-16

> 배포일: 2026-12-16
> 작성일: 2026-12-17

---

# 요약본

## 신기능 (3건)
- **MCP 터널 정식 출시 (Claude Enterprise)** — 사내 사설망 안에 있는 MCP 서버에 Claude를 연결한다. 바깥에서 들어오는 방화벽 포트를 열 필요가 없다.
  - 사용하려면 Anthropic 계정 담당 팀에 연락한다.
  - 인프라 팀이 사내망에서 터널 소프트웨어를 운영하고, 구성원은 그 서버를 사용자 지정 커넥터로 쓴다.
  - HIPAA 대응 조직은 쓸 수 없다. 리서치 프리뷰 때 만든 터널은 계속 동작하지만 정식 버전으로 자동 이전되지 않는다.
- **Claude for Word 수정 내역 한곳 모아보기** — 상대방이 표시한 수정 사항을 Claude에게 검토시킬 수 있다. 변경 내용 추적 모드에서 Claude가 고친 내용은 하나하나 추적된 변경으로 남고 한곳에 모여 표시된다. 사용자가 항목마다 수락하거나 거부한다.
  - Pro, Max, Team, Enterprise 플랜의 Claude for Word 추가 기능에서 쓸 수 있다.
- **관리형 MCP 서버와 파일 주고받기 (Claude Desktop 3P)** — `managedMcpServers` 에 등록된 `http` 서버로 세션 파일을 보내고, 서버가 돌려준 파일을 저장한다. SSH, WSL 세션에서는 쓸 수 없다.
  - 보내기와 저장은 둘 다 기본으로 꺼져 있다. 보내기는 `mcpFileUploadsEnabled`, 저장은 `mcpFileDownloadsEnabled` 로 켠다.
  - 설정 하나가 해당 서버 전체에 한꺼번에 적용된다. 관리자가 모든 서버를 신뢰할 때만 켠다.
  - Claude Desktop 19.28495.1 이상에서 쓸 수 있다.

## 개선/수정 (1건)
- **보안 센터에 Claude for Microsoft 365 추가** — Claude Enterprise 보안 센터에서 Excel, Word, PowerPoint, Outlook용 Claude의 보안 설정도 확인한다. 조직의 다른 Claude 설정과 함께 보고, Anthropic 권장 구성과 비교한다.
  - 위치: **Organization settings > Security posture**
  - 확인 항목: Claude for Microsoft 365 접근 권한, Office 앱을 넘나드는 작업 허용 여부, 코드 실행, Microsoft Purview 민감도 레이블.

## 이번 업데이트의 핵심 키워드
**"기업 환경 연결과 통제 강화"** — 사설망 MCP 연결, 관리형 서버 파일 교환, Microsoft 365 보안 점검을 더해 기업이 Claude를 사내 시스템에 안전하게 붙이도록 했다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-16

### 보안 센터가 이제 Claude for Microsoft 365도 다룬다

Claude Enterprise 관리자는 이제 보안 센터에서 Excel, Word, PowerPoint, Outlook용 Claude의 보안 설정을 검토할 수 있다.

Claude Enterprise의 [보안 센터](https://support.claude.com/en/articles/18246629)는 이제 Excel, Word, PowerPoint, Outlook용 Claude의 보안 설정을 보여준다. 따라서 Claude for Microsoft 365 설정을 조직의 다른 Claude 설정과 함께 검토할 수 있다. 보안 센터는 조직의 Claude 설정을 Anthropic 권장 구성과 비교한다.

Claude for Microsoft 365 설정을 보려면 **Organization settings > Security posture** 로 이동한다. 이 설정은 Claude for Microsoft 365 접근 권한, Claude가 여러 Office 앱을 넘나들며 작업할 수 있는지 여부, 코드 실행, Microsoft Purview 민감도 레이블을 다룬다.

관련 링크: [보안 센터 열기](https://claude.ai/admin-settings/security-center) · [고객센터](https://support.claude.com/en/articles/18246629)

출처: https://claude.com/changelog/security-center-covers-microsoft-365

### Claude Enterprise에서 MCP 터널 정식 출시

MCP 터널로 사설망 안의 MCP 서버에 Claude를 연결한다. 이제 Claude Enterprise에서 정식으로 쓸 수 있다.

MCP 터널이 Claude Enterprise에서 정식 출시됐다. 들어오는 방향의 방화벽 포트를 열지 않고도 사설망 안의 MCP 서버에 Claude를 연결할 수 있다.

사용하려면 Anthropic 계정 담당 팀에 연락한다.

인프라 팀이 사내망 안에서 터널 소프트웨어를 운영한다. 구성원은 그 서버를 사용자 지정 커넥터로 쓴다.

HIPAA 대응 조직에서는 터널을 쓸 수 없다. 리서치 프리뷰 터널은 계속 동작하지만 자동으로 옮겨지지 않는다.

시작하려면 [MCP 터널 문서](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/overview)를 읽는다.

관련 링크: [문서](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/overview)

출처: https://claude.com/changelog/mcp-tunnels-is-generally-available

### Claude for Word가 수정 내역을 한곳에 모아 보여준다

Claude for Word는 이제 상대방이 표시한 수정 사항에 대해 자신이 한 수정을 추적된 변경으로 한곳에 모아 보여준다. 사용자는 하나씩 수락하거나 거부한다.

이제 Claude for Word에 상대방이 표시한 수정 사항을 검토하도록 요청할 수 있다. 변경 내용 추적 모드에서는 Claude가 한 수정 하나하나가 추적된 변경으로 돌아온다. 변경 사항은 한곳에 모여 표시되고, 사용자가 직접 검토해 하나씩 수락하거나 거부한다.

새 편집·수정 표시 기능은 Pro, Max, Team, Enterprise 플랜의 Claude for Word 추가 기능에서 쓸 수 있다.

관련 링크: [Claude for Word 사용하기](https://claude.com/docs/office-agents/word)

출처: https://claude.com/changelog/claude-for-word-redlining

### 이제 관리형 MCP 서버와 파일을 주고받고 저장할 수 있다

서드파티(3P) 환경의 Claude Desktop에서 이제 관리형 Model Context Protocol(MCP) 서버 중 HTTP 서버로 파일을 보내고, 서버가 돌려준 파일을 저장할 수 있다.

[서드파티(3P) 환경의 Claude Desktop](https://claude.com/docs/third-party/claude-desktop/overview)에서 이제 Claude가 세션 파일을 `managedMcpServers` 의 `http` 서버로 보내고, 그 서버가 돌려준 파일을 저장하게 할 수 있다. 단 SSH, WSL 세션은 제외한다.

파일 보내기와 저장은 각각 기본으로 꺼져 있다. `mcpFileUploadsEnabled` 는 보내기를, `mcpFileDownloadsEnabled` 는 저장을 켠다. 각 설정은 해당 서버 전체에 한꺼번에 적용된다. 따라서 둘 중 하나라도 켜는 것은 관리자가 그 서버 하나하나를 모두 신뢰하는 환경에서만 한다.

관리형 MCP 서버와의 파일 전송은 [Claude Desktop 19.28495.1 버전](https://claude.com/docs/cowork/changelog#v19-28495-1) 이상에서 쓸 수 있다.

관련 링크: [문서](https://claude.com/docs/third-party/claude-desktop/managed-mcp-servers#exchange-files-with-managed-servers)

출처: https://claude.com/changelog/desktop-3p-mcp-file-transfers
