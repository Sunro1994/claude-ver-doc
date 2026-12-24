# Tripo API 업데이트 2026-12 · Export size for Format Convert

> 배포일: 2026-12
> 작성일: 2026-12-24

---

# 요약본

## 신기능 (1건)
- **Format Convert 내보내기 크기 지정** — `POST /v3/models/convert` 에 선택 파라미터 `scale_mode` 와 `scale_value` 가 추가됐다. 변환할 때 모델의 배율이나 실제 크기를 지정할 수 있다.
  - `scale_mode` 값은 `factor`(배율), `height`(목표 높이), `longest_side`(가장 긴 변의 목표 길이) 세 가지다.
  - `scale_value` 는 `factor` 일 때 배율, 목표 크기일 때 미터 단위 값이다. 100 mm 는 `0.1` 로 보낸다.
  - 목표 크기 범위는 `STL`·`3MF` 가 0.001–10 m, 그 외 포맷이 0.001–1000 m 다.
  - `OBJ` 는 `factor` 만 지원한다. `FBX` 에서 목표 크기를 쓰려면 `fbx_preset` 이 `blender` 이거나 `bake_scale` 이 필요하다.
  - `STL` 은 밀리미터 값으로 기록하고 `3MF` 는 단위를 밀리미터로 선언한다. 그 외 포맷은 미터를 쓴다.
  - 두 파라미터는 반드시 함께 보내야 하며 `scale_factor` 와 같이 쓸 수 없다.
  - 실제로 크기가 바뀌면 Advanced Convert(10 크레딧)로 과금된다. `factor` = 1 은 제외다.

## 개선/수정 (2건)
- **Format Convert 의 `parameters` 필드 거부** — `POST /v3/models/convert` 에 비어 있지 않은 `parameters` 를 보내면 `400 / 1004` 를 반환한다. 문서화된 최상위 파라미터를 써야 한다. 문서에 없는 최상위 필드는 무시된다.
- **타입 오류 메시지 명확화** — v3 엔드포인트에서 필드 타입이 틀리면 `field '<name>' must be <type>` 형식으로 어떤 필드가 잘못됐는지 알려준다. HTTP 상태와 오류 코드(`400 / 1004`)는 그대로다.

## 이번 업데이트의 핵심 키워드
**"변환 단계에서 실제 크기 지정"** — Format Convert 가 배율과 목표 크기 지정을 지원하고, 입력 검증과 오류 메시지가 더 명확해졌다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Format Convert 의 내보내기 크기 (2026-12)

- **Format Convert 에서 내보내기 크기 설정**: `POST /v3/models/convert` 에 선택 파라미터 두 개가 추가된다. `scale_mode`(`factor` 배율, `height` 목표 높이, `longest_side` 가장 긴 변의 목표 길이)와 `scale_value`(`factor` 일 때는 배율, 목표 크기일 때는 미터 단위이므로 100 mm 는 `0.1` 로 보낸다)이다. 목표 크기 범위: `STL` 과 `3MF` 는 0.001–10 m, 그 외 포맷은 0.001–1000 m. `OBJ` 는 `factor` 만 지원한다. `FBX` 에서 목표 크기를 쓰려면 `fbx_preset` `blender` 또는 `bake_scale` 이 필요하다. `STL` 은 밀리미터 값을 기록하고 `3MF` 는 밀리미터를 선언하며, 그 외 포맷은 미터를 사용한다. 두 파라미터는 함께 보내야 하며 `scale_factor` 와 함께 쓸 수 없다. 실제 크기 변경은 모두(`factor` = 1 제외) Advanced Convert(10 크레딧)로 과금되며, 이는 1이 아닌 `scale_factor` 와 동일하다.
- **Format Convert 는 더 이상 `parameters` 를 받지 않음**: `POST /v3/models/convert` 에 비어 있지 않은 `parameters` 필드를 보내면 `400 / 1004` 를 반환한다. 문서화된 최상위 파라미터를 사용한다. 문서화되지 않은 최상위 필드는 무시된다.
- **더 명확한 타입 오류**: v3 엔드포인트의 필드 타입이 잘못된 경우(예: 숫자 자리에 문자열), 메시지가 이제 `field '<name>' must be <type>` 형식이다. 예: `field 'face_limit' must be a number`. HTTP 상태와 오류 코드(`400 / 1004`)는 변경되지 않는다.

출처: https://developers.tripo3d.com/en/docs/changelog
