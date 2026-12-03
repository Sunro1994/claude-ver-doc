# Claude Code v2.1.252

> 배포일: 2026-09-01
> 작성일: 2026-09-02

---

# 요약본

## 개선/수정 (4건)
- **Bash 명령 실패 수정** — 일부 Mac에서 Bash 명령이 `"task output swap refused (tasks dir moved or linked)"` 오류로 실패하던 문제를 고쳤다. tasks 디렉터리가 이동됐거나 심볼릭 링크일 때 발생했다.
- **"always allow" 저장 실패 수정** — `.claude/settings.local.json` 파일이 아직 없는 프로젝트에서 "always allow"(항상 허용) 선택이 저장되지 않던 문제를 고쳤다. 이제 파일이 없으면 새로 만들어 저장한다.
- **Remote Control 세션 지연 수정** — Claude Desktop 또는 VS Code가 호스트인 Remote Control 세션에서, claude.ai 연결 상태가 나쁠 때 도구 실행이 끝난 뒤에도 수 분간 멈춰 있던 문제를 고쳤다.
- **대용량 실패 출력으로 인한 API 요청 크기 초과 수정** — 백그라운드 작업 알림의 실패 출력이 아주 클 때(예: 디스크가 꽉 찬 상태의 git 오류) 대화가 API 요청 크기 제한을 넘던 문제를 고쳤다.

## 이번 버전의 핵심 키워드
**"전부 버그 수정 — Bash 실행, 권한 저장, Remote Control 응답성, 대용량 출력 처리"** — 신기능 없이 실사용 중 걸리던 4개 결함만 정리한 안정화 릴리스.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- 일부 Mac에서 Bash 명령이 `"task output swap refused (tasks dir moved or linked)"` 오류로 실패하던 문제 수정
- `.claude/settings.local.json` 이 아직 없는 프로젝트에서 "always allow"가 저장되지 않던 문제 수정
- claude.ai 연결이 불안정할 때, Claude Desktop 또는 VS Code가 호스트인 Remote Control 세션이 도구 실행 완료 후 수 분간 멈추던 문제 수정
- 백그라운드 작업 알림의 실패 출력이 매우 클 때(예: 디스크가 가득 찬 상태의 git 오류) 대화가 API 요청 크기 제한을 초과하던 문제 수정
