# Claude 앱 업데이트 2026-12-07

> 배포일: 2026-12-07
> 작성일: 2026-12-08

---

# 요약본

## 신기능 (1건)
- **Claude Tag GitHub 읽기 전용 권한** — Team·Enterprise 플랜 관리자가 Claude Tag에 GitHub 저장소 읽기 전용 권한을 줄 수 있다. Slack 사용자는 Claude에게 저장소를 물어볼 수 있고, Claude는 저장소를 바꾸지 못한다.
  - 설정 위치: **Organization settings > Claude Tag > Claude's access** 에서 저장소별로 **Read-only** 를 고른다.
  - 예를 들어 지원·영업 채널 사용자가 코드 동작 방식을 물어볼 수 있다.
  - 다른 권한이 따로 허용하지 않는 한 Claude는 변경 사항을 push 하거나 pull request 를 열 수 없다.
  - Team·Enterprise 플랜에서 쓸 수 있다.

## 이번 업데이트의 핵심 키워드
**"Slack에서 GitHub 저장소를 묻되, 바꾸지는 못한다"** — 관리자가 Claude Tag의 GitHub 권한을 읽기 전용으로 좁혀 코드 질의만 허용할 수 있게 됐다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-07

### Claude Tag, GitHub 읽기 전용 권한 지원

Team·Enterprise 플랜 관리자는 이제 Slack 사용자가 GitHub 저장소에 대해 Claude에게 물어볼 수 있게 하면서, Claude가 그 저장소를 바꾸지는 못하게 할 수 있다.

관리자는 이제 Claude Tag에 GitHub 저장소 읽기 전용 권한을 줄 수 있다. 설정하려면 [**Organization settings > Claude Tag > Claude's access**](https://claude.ai/admin-settings/claude-tag) 에서 해당 저장소에 **Read-only** 를 고른다. 예를 들어 지원·영업 채널 사용자는 Claude에게 코드 동작 방식을 물어볼 수 있다. 다른 권한이 따로 허용하지 않는 한 Claude는 변경 사항을 push 하거나 pull request 를 열 수 없다.

Team·Enterprise 플랜에서 쓸 수 있다. 자세한 내용은 [문서](https://claude.com/docs/claude-tag/admins/configure-github#grant-a-repository-read-only)를 참고한다.

관련 링크: [Docs](https://claude.com/docs/claude-tag/admins/configure-github#grant-a-repository-read-only)

출처: https://claude.com/changelog/claude-tag-read-only-github-access
