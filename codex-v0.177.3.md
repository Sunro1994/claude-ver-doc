# Codex CLI v0.177.3

> 배포일: 2026-12-11
> 작성일: 2026-12-14

---

# 요약본

## 신기능 (1건)
- **GPT-6.3 Astra 기본 모델 지정** — 번들 카탈로그의 기본 모델이 GPT-6.3 Astra로 바뀐다. Amazon Bedrock과 Google Vertex AI에서도 쓸 수 있다.

## 개선/수정 (1건)
- **지원하지 않는 옵션 숨김** — Bedrock과 Vertex AI에서는 지원하지 않는 Persistent reasoning 옵션을 더 이상 보여주지 않는다. Vertex AI에서는 Fast mode도 숨긴다.

## 이번 버전의 핵심 키워드
**"GPT-6.3 Astra 기본화와 클라우드 제공자 지원 정리"** — 기본 모델을 GPT-6.3 Astra로 바꾸고 Bedrock·Vertex AI에서 쓸 수 없는 옵션을 숨긴 패치다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex v0.177.3 · 2026-12-11

## 신기능

- 번들 카탈로그의 기본 모델이 GPT-6.3 Astra로 바뀌었다. Amazon Bedrock과 Google Vertex AI에서도 사용할 수 있다. (#67276)

## 버그 수정

- Bedrock과 Vertex AI에서 지원하지 않는 Persistent reasoning 옵션을 숨기고, Vertex AI에서는 Fast mode도 숨긴다. (#67276)

## 변경 내역

전체 변경 내역: https://github.com/openai/codex/compare/rust-v0.177.1...rust-v0.177.3
