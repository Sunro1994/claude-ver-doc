# Claude Code v2.1.322

> 배포일: 2026-11-10
> 작성일: 2026-11-11

---

# 요약본

## 신기능 (1건)
- **Vertex에서 fast mode 지원** — Google Cloud Vertex AI로 Claude를 쓸 때도 fast mode를 쓸 수 있다.
  - 지원 리전은 `global`, `us`, `eu` 세 곳이다.
  - Vertex가 fast mode 요청을 받아주지 않으면 작업이 실패하지 않고 표준 속도로 바꿔서 계속 처리한다.

## 이번 버전의 핵심 키워드
**"Vertex에서도 fast mode"** — Vertex 사용자도 fast mode를 쓸 수 있고, 거절되면 표준 속도로 자동 전환된다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- Vertex의 `global`, `us`, `eu` 리전에서 fast mode를 추가했다. Vertex가 fast mode를 거부하면 표준 속도로 대체한다.
