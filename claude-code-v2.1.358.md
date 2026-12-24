# Claude Code v2.1.358

> 배포일: 2026-12-24
> 작성일: 2026-12-25

---

# 요약본

## 개선/수정 (1건)
- **Windows auto mode의 `rm` 검사 개선** — Git Bash에서 `cd out && rm -rf *`처럼 삭제 대상이 명시되지 않은 `rm` 명령을 auto mode가 직접 검사한다. 이전에는 사용자에게 묻거나 실행을 거부했다.

## 이번 버전의 핵심 키워드
**"Windows auto mode의 `rm` 판단 개선"** — 대상이 명시되지 않은 Git Bash `rm` 명령을 묻거나 거부하는 대신 검사하도록 바꾼 단일 항목 버전이다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- Windows: Git Bash에서 `cd out && rm -rf *`처럼 대상이 명시되지 않은 `rm`을 auto mode가 묻거나 거부하는 대신 검사하도록 개선
