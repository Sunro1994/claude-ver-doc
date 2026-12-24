# Tripo API 업데이트 2026-10 · Rigging v3.0 and retargeting upgrade

> 배포일: 2026-10
> 작성일: 2026-12-24

---

# 요약본

## 신기능 (3건)
- **Rigging v3.0** — `POST /v3/animations/rig` 가 `model=v3.0-20260909` 를 받는다. 휴머노이드 리깅이 더 빠르고 품질이 높다.
  - 휴머노이드가 아닌 리그 타입은 v2.5 의 품질과 속도를 유지한다.
  - 기본 모델은 바뀌지 않는다. v3.0 은 명시적으로 요청해야 한다.
  - 크레딧은 그대로다.
- **입력 포맷 확대** — rig-check(`POST /v3/animations/rig-check`)가 GLB, FBX, OBJ, STL 을 받는다. 이전에는 GLB 만 받았다.
  - 자동 리깅의 파일·URL 입력도 같은 네 가지 포맷을 쓴다. GLTF 는 목록에서 빠졌다.
- **v3.0 전용 새 옵션** — 이름이 지정된 토폴로지 중 어느 것에도 맞지 않는 스켈레톤을 위한 `rig_type=others` 가 추가됐다. `spec` 에는 `actorcore`, `unity`, `unreal`, `vrm` 이 추가됐다.

## 개선/수정 (1건)
- **리타기팅** — `POST /v3/animations/retarget` 가 새 알고리즘으로 동작한다. 휴머노이드 품질과 속도가 크게 좋아졌다. 새 버전 번호는 없고 요청 형식도 바뀌지 않는다.

## 이번 업데이트의 핵심 키워드
**"휴머노이드 리깅·리타기팅의 품질과 속도 향상"** — 리깅은 `model=v3.0-20260909` 를 명시해야 적용되고, 리타기팅은 요청 변경 없이 적용된다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Rigging v3.0 및 리타기팅 업그레이드 (2026-10)

- **Rigging v3.0**: `POST /v3/animations/rig` 가 `model=v3.0-20260909` 를 받는다. 휴머노이드 리깅이 더 빠르고 품질이 높으며, 다른 리그 타입은 v2.5 의 품질과 속도를 유지한다. 기본 모델은 바뀌지 않으며, v3.0 은 명시적으로 요청해야 한다. 크레딧은 바뀌지 않는다.
- **입력 포맷**: rig-check(`POST /v3/animations/rig-check`)가 이제 GLB, FBX, OBJ, STL 을 받는다(이전에는 GLB 만 가능). 자동 리깅의 파일 및 URL 입력도 같은 네 가지 포맷을 사용하며, GLTF 는 더 이상 목록에 없다.
- **v3.0 의 새 옵션**: 이름이 지정된 토폴로지 중 어느 것과도 일치하지 않는 스켈레톤을 위한 `rig_type=others` 가 추가되고, `spec` 에 `actorcore`, `unity`, `unreal`, `vrm` 이 추가된다.
- **리타기팅**: `POST /v3/animations/retarget` 가 이제 새 알고리즘으로 실행되며, 휴머노이드 품질과 속도가 훨씬 좋아졌다. 새 버전 번호는 없으며 요청 변경도 없다.

출처: https://developers.tripo3d.com/en/docs/changelog
