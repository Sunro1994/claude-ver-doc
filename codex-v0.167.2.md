# Codex CLI v0.167.2

> 배포일: 2026-11-11
> 작성일: 2026-12-03

---

# 요약본

## 신기능 (1건)
- **Vertex AI에서 도구 정보를 기본으로 나눠 보냄** — Google Cloud Vertex AI를 쓸 때 Codex는 이제 도구 정보가 바뀌면 바뀐 부분만 나눠서 보낸다. 이것이 기본 동작이다.
  - 끄려면 `config.toml`의 `[features]` 아래에 `incremental_tools_legacy_gcp = false`를 넣는다.
  - Vertex AI를 쓰지 않는 환경은 영향이 없다.

## 이번 버전의 핵심 키워드
**"Vertex AI에서 바뀐 도구 정보만 보내기"** — Google Cloud Vertex AI 사용자만 대상으로 하는 작은 패치다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.167.2 · 2026-11-11

## 신기능

- 이제 Codex는 Google Cloud Vertex AI에서 도구 업데이트를 기본으로 점진적으로(incrementally) 보낸다. 사용하지 않으려면 `config.toml`의 `[features]` 아래에 `incremental_tools_legacy_gcp = false`를 설정한다. ([#60617](https://github.com/openai/codex/pull/60617), [#60848](https://github.com/openai/codex/pull/60848))

## 변경 이력

전체 변경 이력: https://github.com/openai/codex/compare/rust-v0.167.1...rust-v0.167.2
