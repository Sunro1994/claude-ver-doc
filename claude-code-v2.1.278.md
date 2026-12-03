# Claude Code v2.1.278

> 배포일: 2026-09-19
> 작성일: 2026-09-21

---

# 요약본

## 신기능 (1건)
- **`/status` 에 `Auto mode server` 행 추가** — 현재 세션의 auto mode 분류기(classifier)가 서버에서 도는지 내 쪽에서 도는지 한눈에 보인다. 분류기 과금 여부를 세션 단위로 바로 확인할 수 있다.

## 개선/수정 (1건)
- **auto mode 분류기 기본값이 서버 사이드로 전환** — Claude API·Enterprise 사용자, 그리고 Bedrock·Vertex·Foundry·게이트웨이 환경에서 auto mode 분류기가 기본으로 서버에서 실행된다. 서버 분류기는 분류 오버헤드에 과금하지 않는다.
  - Bedrock·Vertex·Foundry·게이트웨이는 `CLAUDE_CODE_AUTO_MODE_SERVER=0` 으로 opt-out 가능.
  - 과금되는 fallback 으로 떨어지면 경고를 띄운다.
  - 문서: https://code.claude.com/docs/en/auto-mode-classifier-billing

## 이번 버전의 핵심 키워드
**"auto mode 분류기를 서버로 옮겨 공짜로 만들고, `/status` 로 그 상태를 보여준다"** — 숨어 있던 auto mode 부가 비용을 없애고, 어디서 도는지 투명하게 드러낸 버전.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- Claude API 및 Enterprise 사용자, 그리고 Bedrock·Vertex·Foundry·게이트웨이 환경의 auto mode 를 서버 사이드 분류기(classifier) 기본값으로 변경. 서버 사이드 분류기는 분류기 오버헤드에 과금하지 않는다 (Bedrock·Vertex·Foundry·게이트웨이에서는 `CLAUDE_CODE_AUTO_MODE_SERVER=0` 으로 opt-out). 과금되는 fallback 발생 시 경고한다. https://code.claude.com/docs/en/auto-mode-classifier-billing 참조
- 이번 세션의 auto mode 분류기가 서버에서 실행되는지 보여주는 `Auto mode server` 행을 `/status` 에 추가
