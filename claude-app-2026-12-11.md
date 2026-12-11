# Claude 앱 업데이트 2026-12-11

> 배포일: 2026-12-11
> 작성일: 2026-12-12

---

# 요약본

## 신기능 (1건)
- **Claude 상태 페이지 가동률, 성공한 요청 비율로 측정** — [Claude 상태 페이지](https://status.claude.com)의 가동률을 장애 공지가 아니라 5분 단위로 성공한 요청의 비율로 계산한다.
  - Claude API 모델 등급별, claude.ai, Claude Code로 나눠 따로 보여 준다.
  - 서버 오류는 실패로 센다. `529`도 실패에 들어간다.
  - 클라이언트 오류(`4xx`)는 계산에서 뺀다. `429`도 빠진다.
  - 장애 공지 기준 가동률도 페이지에서 계속 볼 수 있다. [일별 범위와 월별 수치](https://assets.claude.ai/statuspage/availability.json)는 내려받을 수 있다.
  - 고객과 맺은 서비스 수준 계약(SLA)은 바뀌지 않는다.

## 개선/수정 (1건)
- **Claude Cowork의 Dispatch 종료** — 모든 사용자에게서 Dispatch가 종료됐다. 이제 Claude Cowork가 클라우드에서 돌아가므로 Dispatch 없이 웹·데스크톱·모바일에서 작업을 시작하고 확인할 수 있다.
  - Dispatch 메시지를 더 보낼 수 없다. Dispatch에서 만든 예약 작업은 내 컴퓨터에서 더 이상 실행되지 않는다.
  - 휴대폰에서 이어서 일하려면 [클라우드 Cowork](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)나 [Projects](https://support.claude.com/en/articles/9517075-what-are-projects)(베타, 대상 요금제)를 쓴다.
  - Dispatch 메모리와 채팅은 자동으로 옮겨지지 않는다. 조직이 허용하면 모든 요금제에서 메모리·채팅·작업 목록을 내려받을 수 있다. Pro·Max·Ultra 요금제는 비공개 프로젝트로 복사할 수도 있다.
  - 저장하려면 Dispatch를 쓰던 컴퓨터에서 **Settings > Desktop app**을 연다. 이 메뉴는 종료 안내가 뜬 뒤 최소 30일 동안 남아 있다.

## 이번 업데이트의 핵심 키워드
**"Dispatch는 클라우드 Cowork로, 가동률은 실제 요청 기준으로"** — 기기에 묶여 있던 작업 방식을 클라우드로 옮기고, 서비스 가동률을 실제 요청 성공률로 투명하게 보여 준다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-11

### Claude Cowork의 Dispatch가 종료됐다

Claude Cowork의 Dispatch가 종료됐다. 한정된 기간 동안 Claude Desktop 앱에서 Dispatch 데이터를 계속 저장할 수 있다.

Claude Cowork의 Dispatch는 모든 사용자에게서 종료됐다. 이제 Claude Cowork는 클라우드에서 실행할 수 있으므로 Dispatch 없이 웹, 데스크톱, 모바일에서 작업을 시작하고 확인할 수 있다. Dispatch 메시지는 더 이상 보낼 수 없고, Dispatch에서 만든 예약 작업은 더 이상 내 컴퓨터에서 실행되지 않는다.

휴대폰에서 계속 작업하려면 대상 요금제에서 [클라우드 Cowork](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)나 [Projects](https://support.claude.com/en/articles/9517075-what-are-projects)(베타)를 사용한다.

Dispatch 메모리와 채팅은 저절로 옮겨지지 않는다. 조직이 허용하는 경우, 모든 요금제에서 Dispatch 메모리, 채팅, 작업 목록을 내려받을 수 있다. Pro, Max, Ultra 요금제에서는 이를 비공개 프로젝트로 복사할 수도 있다.

데이터를 저장하려면 Dispatch를 쓰던 컴퓨터에서 **Settings > Desktop app**을 연다. 이 옵션은 종료 안내가 표시된 뒤 최소 30일 동안 유지된다.

관련 링크: [Help Center](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork)

출처: https://claude.com/changelog/dispatch-is-now-retired

### Claude 상태 페이지 가동률을 이제 성공한 요청 기준으로 측정한다

Claude 상태 페이지의 가동률은 이제 성공한 요청의 비율로 계산하며, Claude API 모델 등급별, claude.ai, Claude Code로 나눠 따로 보고한다.

[Claude 상태 페이지](https://status.claude.com)에서 가동률을 측정해 보여 주는 새 방식을 적용하기 시작했다. 가동률은 이제 공지된 장애가 아니라 5분 구간마다 성공한 요청의 비율로 계산한다.

가동률은 Claude API 모델 등급별, claude.ai, Claude Code로 나눠 따로 보고한다. 서버 오류는 `529`를 포함해 실패로 센다. 클라이언트 오류(`4xx`)는 `429`를 포함해 제외한다.

장애 기준 가동률도 페이지에서 계속 볼 수 있고, [일별 범위와 월별 수치](https://assets.claude.ai/statuspage/availability.json)를 내려받을 수 있다. 고객 서비스 수준 계약(SLA)은 바뀌지 않는다.

관련 링크: [Status page](https://status.claude.com)

출처: https://claude.com/changelog/status-page-uptime-from-requests
