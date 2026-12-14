# Claude 앱 업데이트 2026-12-14

> 배포일: 2026-12-14
> 작성일: 2026-12-15

---

# 요약본

## 신기능 (1건)
- **모델 라우터 Auto 베타 출시** — 자격이 있는 Claude Enterprise 조직의 관리자는 통합 Claude 환경에서 Auto를 켤 수 있다. Auto는 새 채팅마다 모델과 effort 수준을 자동으로 고르는 기능이다.
  - 설정 위치: **Organization settings > Models**.
  - 모델 선택기에서 Auto를 고르면 새 채팅의 첫 메시지를 보고 Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5 중 하나와 effort 수준을 정한다.
  - 멤버는 언제든 모델을 직접 바꿀 수 있다.
  - Auto를 켜면 조직 전체나 지정한 커스텀 역할의 기본값이 된다. 또 통합 Claude 환경에서 Haiku 5.5, Sonnet 5.5, Opus 5.5에 걸어 둔 모델·effort 제한보다 우선한다.
  - 과금은 채팅마다 Auto가 고른 모델의 표준 요금으로 한다. 비용이 늘지 줄지는 조직마다 다르다.
  - 모든 조직이 쓸 수 있는 것은 아니다.

## 이번 업데이트의 핵심 키워드
**"모델 선택을 자동으로"** — Enterprise 관리자가 켜면 채팅마다 알맞은 모델과 effort 수준을 자동으로 정해 준다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-14

### 모델 라우터 베타 출시

자격이 있는 Claude Enterprise 조직의 관리자는 이제 Auto를 켤 수 있다. Auto는 베타 단계의 모델 라우터로, 통합 Claude 환경에서 새 채팅마다 사용할 모델과 effort 수준을 고른다.

Claude Enterprise 관리자는 이제 [**Organization settings > Models**](https://claude.ai/admin-settings/models)에서 통합 Claude 환경용 [모델 라우터](https://claude.com/resources/articles/auto-model-router)를 켤 수 있다. 모델 선택기에서 Auto를 고르면 라우터가 새 채팅의 첫 메시지를 보고 Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5 중 하나와 effort 수준을 정한다. 멤버는 언제든 모델을 바꿀 수 있다.

Auto를 켜면 조직 전체나 지정한 커스텀 역할의 기본값이 된다. 또 통합 Claude 환경에서 Haiku 5.5, Sonnet 5.5, Opus 5.5에 걸어 둔 모델·effort 제한보다 우선한다. 각 채팅은 Auto가 고른 모델의 표준 요금으로 과금되므로 비용에 미치는 영향은 조직마다 다르다.

모든 조직이 대상은 아니다. 자세한 내용은 [Help Center](https://support.claude.com/en/articles/18415222)에서 확인한다.

관련 링크: [Help Center](https://support.claude.com/en/articles/18415222-model-router-in-unified-claude-private-beta)

출처: https://claude.com/changelog/auto-model-router-beta
