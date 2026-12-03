# Claude Code v2.1.185

> 배포일: 2026-06-21
> 작성일: 2026-06-21

---

# 요약본

## 개선/수정 (1건)
- **스트림 정체(stream-stall) 힌트 문구·타이밍 변경** — API 응답 지연 시 표시되는 안내가 `"No response from API · Retrying in …"`에서 `"Waiting for API response · will retry in …"`로 바뀌었다. 표현이 "응답 없음(재시도)"에서 "응답 대기 중(재시도 예정)"으로 완화됐다. 또한 표시 트리거가 무응답 10초에서 20초로 늦춰져, 짧은 지연에는 힌트가 뜨지 않는다.

## 이번 버전의 핵심 키워드
**"응답 지연 안내, 덜 놀라게 더 늦게"** — 스트림 정체 힌트의 문구를 완화하고 노출 시점을 10초에서 20초로 미뤘다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- 스트림 정체 힌트가 이제 `"No response from API · Retrying in …"` 대신 `"Waiting for API response · will retry in …"`로 표시되며, 침묵 10초 후가 아니라 20초 후에 트리거된다.
