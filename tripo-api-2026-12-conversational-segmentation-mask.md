# Tripo API 업데이트 2026-12 · Conversational segmentation mask

> 배포일: 2026-12
> 작성일: 2026-12-24

---

# 요약본

## 신기능 (2건)
- **대화형 분할 마스크(conversational segmentation mask)** — 이미지를 올리고 일상 언어로 여러 차례 대화하며, 부위별로 색을 칠한 분할 마스크를 다듬는다.
  - 호출 순서: `POST /v3/mesh/segment-mask/sessions`로 세션을 열고 `/messages`, `/finish`를 호출한다. 세션 조회는 `GET`을 쓴다.
  - 마스크는 PNG 파일이다. 메시지는 스트리밍(Server-Sent Events)을 지원한다.
  - 요금: 세션을 열 때 200 크레딧을 예치한다. 종료 시 마스크당 15 크레딧과 턴당 4 크레딧을 합산해 최대 200 크레딧까지 청구하고, 나머지는 돌려준다.
- **Segmentation에서 마스크 사용** — `POST /v3/mesh/segment`의 `ref_image`에 `success`로 종료된 세션의 `session_id`를 넣을 수 있다. 해당 세션에서 보관된 마스크 버전이 쓰인다.

## 이번 업데이트의 핵심 키워드
**"대화로 다듬는 분할 마스크"** — 이미지의 부위 분할 마스크를 대화로 수정하고, 그 결과를 `session_id`로 메시 분할에 바로 넘긴다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## 대화형 분할 마스크 (2026-12)

- **신규: 대화형 분할 마스크(conversational segmentation mask)**: 이미지를 업로드하고, 일상 언어로 여러 턴의 대화를 거치며 색상으로 구분된 부위 분할 마스크를 다듬는다(`POST /v3/mesh/segment-mask/sessions`, 이어서 `/messages`, `/finish`, 그리고 세션에 대한 `GET`). 마스크는 PNG 파일이며, 메시지는 스트리밍(Server-Sent Events)을 지원한다. [Conversational Segmentation Mask](https://developers.tripo3d.com/en/docs/mesh-segment-mask-session.md)를 참고한다.
- **요금**: 세션을 열면 200 크레딧이 예치된다. 세션이 끝나면 마스크당 15 크레딧에 턴당 4 크레딧을 더해 최대 200 크레딧까지 지불하고, 나머지는 반환된다.
- **Segmentation에서 마스크 사용**: `POST /v3/mesh/segment`의 `ref_image`가 이제 `success`로 종료된 세션의 `session_id`도 받는다. 보관된 마스크 버전이 사용된다.

출처: https://developers.tripo3d.com/en/docs/changelog
