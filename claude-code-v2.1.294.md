# Claude Code v2.1.294

> 배포일: 2026-10-08
> 작성일: 2026-10-09

---

# 요약본

## 개선/수정 (2건)
- **지시문형 `prompt`·`agent` hook의 차단 실패 수정** — "Block commands that..."처럼 지시문으로 쓴 `prompt`·`agent` hook이 막아야 할 동작을 통과시키던 버그를 고쳤다. 이제 지시문형 hook도 의도대로 차단한다.
  - 기존에 지시문형 hook을 써 왔다면 그동안 차단이 실제로 안 됐을 수 있다. 이번 버전에서 다시 동작을 확인해야 한다.
- **Stop·SubagentStop의 지시문형 `prompt` hook 판정 개선** — "Carry on if the build is broken"처럼 지시문으로 쓴 `prompt` hook을 더 정확하게 판정한다. Claude가 일을 덜 끝낸 채 멈추는 경우가 줄어든다.

## 이번 버전의 핵심 키워드
**"지시문형 hook이 이제 제대로 동작한다"** — 자연어로 쓴 `prompt`·`agent` hook의 차단과 계속 진행 판정이 믿을 만해졌다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- 지시문 형태("Block commands that..." 등)로 작성된 `prompt` 및 `agent` hook이 차단해야 할 동작을 허용하던 문제를 수정했다
- Stop 및 SubagentStop에 지시문 형태("Carry on if the build is broken" 등)로 작성된 `prompt` hook의 판정 방식을 개선해, Claude가 일찍 멈출 가능성을 줄였다
