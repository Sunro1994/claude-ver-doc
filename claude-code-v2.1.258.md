# Claude Code v2.1.258

> 배포일: 2026-09-02
> 작성일: 2026-09-02

---

# 요약본

## 개선/수정 (2건)
- **macOS 12 (Monterey) 실행 실패 수정** — 2.1.255에서 유입된 회귀로 Monterey에서 Claude Code가 아예 실행되지 않았다. 이번 버전에서 정상 실행된다.
- **원격·예약 세션의 빈 메시지 오류 수정** — 재전송된 권한 승인이 적용되지 못하면 세션이 `"user messages must have non-empty content"` 오류로 실패했다. 이제 실패하지 않는다.

## 이번 버전의 핵심 키워드
**"회귀 두 건 정리"** — 신기능 없이 Monterey 실행 불가와 원격·예약 세션 중단만 바로잡은 안정화 릴리스.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- macOS 12 (Monterey)에서 Claude Code가 실행되지 않던 문제 수정. 2.1.255에서 유입된 회귀.
- 재전송된 권한 승인이 적용되지 못한 뒤 원격·예약 세션이 `"user messages must have non-empty content"` 오류로 실패하던 문제 수정.
