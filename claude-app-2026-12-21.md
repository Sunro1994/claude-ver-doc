# Claude 앱 업데이트 2026-12-21

> 배포일: 2026-12-21
> 작성일: 2026-12-22

---

# 요약본

## 신기능 (1건)
- **Admin API로 Claude Academy 수강 기록 조회** — 대상 Claude Enterprise 조직은 Admin API로 현재 구성원의 Claude Academy 수강 기록을 읽을 수 있다. 조회 대상은 조직 실적에 포함되는 과정이다.
  - 읽기 전용 엔드포인트 `GET /v1/organizations/academy/enrollments` 가 추가됐다. 수강 여부, 진행 상태, 수료일을 돌려준다.
  - 조회 범위는 Claude Academy의 Org reports 페이지와 거의 같다. 지금은 분석 권한이 있는 사람만 이 페이지를 보고 내려받을 수 있다.
  - 사용하려면 조직의 primary owner가 `read:academy` 권한이 들어간 Admin API 키를 만들어야 한다.
  - 이 키는 만료되지 않고 특정 사람에게 묶이지 않는다. 그래서 아무도 로그인하지 않은 상태에서도 사내 시스템이 기록을 읽을 수 있다.
  - 기록마다 마지막 변경 시각이 들어 있다. 이 값으로 수강 시작 시점이나 철회 시점을 알 수 있다.
  - Enterprise 플랜에 정식 출시(GA)됐다.

## 이번 업데이트의 핵심 키워드
**"Academy 수강 기록을 API로 자동 수집"** — Enterprise 조직은 사람이 보고서를 내려받지 않아도 사내 시스템이 구성원의 교육 이수 현황을 직접 가져올 수 있다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-21

### Admin API가 Claude Academy 수강 기록을 반환한다

대상 Claude Enterprise 조직은 이제 Admin API로 현재 구성원의 Claude Academy 수강 기록, 상태, 수료일을 읽을 수 있다. 조회 대상은 조직 실적에 포함되는 과정이다.

Admin API에 읽기 전용 엔드포인트 `GET /v1/organizations/academy/enrollments` 가 추가됐다. 이 엔드포인트로 조직의 자체 소프트웨어가 수강 기록을 읽을 수 있다. 이 기록은 분석 권한이 있는 사람이 Claude Academy의 Org reports 페이지에서 이미 보고 내려받을 수 있는 기록과 거의 같다. 시작하려면 조직의 primary owner가 새 `read:academy` 권한이 들어간 Admin API 키를 만든다.

Enterprise 플랜에 정식 출시(GA)됐다. 이 키는 만료되지 않으며 특정 사람에게 묶이지 않는다. 그래서 아무도 로그인하지 않은 상태에서도 시스템이 이 기록을 읽을 수 있다. 각 기록에는 마지막 변경 시각도 표시된다. 이 값으로 누군가 과정을 시작했거나 철회한 시점을 알 수 있다.

관련 링크: [Admin API docs](https://platform.claude.com/docs/en/manage-claude/admin-api) · [Docs](https://platform.claude.com/docs/en/manage-claude/academy-enrollments)

출처: https://claude.com/changelog/academy-enrollments-in-the-admin-api
