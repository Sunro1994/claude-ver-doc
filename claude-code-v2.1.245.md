# Claude Code v2.1.245

> 배포일: 2026-08-25
> 작성일: 2026-08-28

---

# 요약본

## 개선/수정 (1건)
- **Linux 시작 크래시 수정** — glibc 2.44를 탑재한 리눅스 배포판에서 Claude Code 실행 즉시 죽던 문제를 고쳤다. 해당 배포판은 Arch Linux, CachyOS, Fedora Rawhide다. 최신 glibc를 쓰는 롤링 릴리스 계열이 주 대상이었다.

## 이번 버전의 핵심 키워드
**"최신 glibc 리눅스 실행 불가 해소"** — 기능 추가 없이 Arch·CachyOS·Fedora Rawhide의 시작 크래시만 잡은 핫픽스 릴리스.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- glibc 2.44를 제공하는 리눅스 배포판(예: Arch Linux, CachyOS, Fedora Rawhide)에서 시작 시 발생하던 크래시를 수정했다.
