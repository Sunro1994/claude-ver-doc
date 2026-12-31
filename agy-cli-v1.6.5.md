# Antigravity CLI v1.6.5

> 배포일: 2026-12-29
> 작성일: 2026-12-31

---

# 요약본

## 신기능 (1건)
- **모델 quota bucket 메타데이터** — 커스텀 status line에서 쓸 수 있는 모델 quota bucket 메타데이터를 추가했다.

## 개선/수정 (3건)
- **headless 스트리밍 및 `/resume` 성능** — 히스토리가 큰 경우의 headless 스트리밍과 `/resume` 성능을 개선했다.
- **`/swarm` placeholder 멘션 완화** — `/swarm`의 placeholder 멘션 관련 제한을 완화했다.
- **여러 영역의 문제 수정** — 다음 영역의 다양한 문제를 해결했다. 원문에 개별 수정 항목은 없다.
  - Gemini API 세션
  - MCP 서버
  - 인증
  - 터미널 입력
  - headless 명령
  - remote agent 및 Remote Control 안정성

## 이번 버전의 핵심 키워드
**"더 빠른 스트리밍과 `/resume`, 폭넓은 안정화"** — 대용량 히스토리 성능을 높이고 모델 quota bucket 메타데이터를 추가했으며, 인증과 원격 기능 전반의 문제를 고친 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.6.5 · 2026-12-29

### 더 빨라진 스트리밍과 `/resume`, 모델 quota bucket 메타데이터, 폭넓은 인증 및 원격 관련 수정

Antigravity CLI 1.6.5는 커스텀 status line용 모델 quota bucket 메타데이터를 추가하고, 대용량 히스토리에서 headless 스트리밍과 `/resume` 성능을 개선하며, `/swarm` placeholder 멘션을 완화한다. 또한 Gemini API 세션, MCP 서버, 인증, 터미널 입력, headless 명령, remote agent 및 Remote Control 안정성 전반에 걸친 다양한 문제를 해결한다.

#### 개선 사항 (0)

#### 수정 사항 (0)
