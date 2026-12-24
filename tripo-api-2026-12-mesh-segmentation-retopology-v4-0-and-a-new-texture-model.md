# Tripo API 업데이트 2026-12 · Mesh segmentation, Retopology v4.0, and a new texture model

> 배포일: 2026-12
> 작성일: 2026-12-24

---

# 요약본

## 신기능 (4건)
- **Tripo H3.5 정식 출시** — `v3.5-20261108`이 H 시리즈의 권장 플래그십 모델이 됐다.
  - 적용 대상은 `POST /v3/generation/text-to-model`, `image-to-model`, `multiview-to-model`이다.
  - 삼각형 면은 `standard` 모드에서 최대 2,000,000개, `geometry_quality: "detailed"`에서 최대 5,000,000개다.
  - 입력 옵션 `upscale: true`를 추가 비용 없이 쓴다.
- **메시 분할 방식 선택** — `POST /v3/mesh/segment`가 `segmentation_mode`와 `prompt`를 지원한다.
  - 기본값 `part`는 부품 단위로 나눈다.
  - `color`는 색상 영역 단위로 나눈다. 프롬프트가 필수이며 `ref_image`와 함께 쓸 수 없다.
  - 프롬프트는 최대 1,024자다. 가격은 그대로다.
- **Retopology v4.0** — `POST /v3/mesh/decimate`가 `model: "v4.0"`과 `smart_uv`를 지원한다.
  - 삼각형 면 500~20,000개는 35크레딧, 사각형 면 500~25,000개는 40크레딧이다.
  - 기본 버전은 바뀌지 않는다. v4.0을 쓰려면 직접 지정한다.
- **새 텍스처 모델 `S-v1.0-20261209`** — 텍스처 엔드포인트에서는 `model`로, 텍스트·이미지·멀티뷰 생성 엔드포인트에서는 `texture_version`으로 선택한다.
  - `standard`만 지원하며 표준 가격이 적용된다.
  - PBR 출력에는 베이스 컬러, 메탈릭-러프니스, 노멀 맵이 포함된다.
  - 참조 이미지의 조명 제거가 기본으로 켜져 있다. 끄려면 `delight: false`로 설정한다.
  - 기본 텍스처 모델은 바뀌지 않는다.

## 이번 업데이트의 핵심 키워드
**"3D 제작 단계별 모델과 선택지 확대"** — 생성, 분할, 리토폴로지, 텍스처 전 단계에 새 모델과 옵션을 더하되, 리토폴로지와 텍스처의 기본 모델은 그대로 유지한 업데이트다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## 메시 분할, Retopology v4.0, 새 텍스처 모델 (2026-12)

- **Tripo H3.5 정식 출시:** `v3.5-20261108`이 이제 `POST /v3/generation/text-to-model`, `image-to-model`, `multiview-to-model`에서 권장하는 플래그십 H 시리즈 모델이다(`standard` 모드에서 최대 2,000,000개, `geometry_quality: "detailed"` 사용 시 최대 5,000,000개의 삼각형 면을 지원하며, 입력 `upscale: true`를 추가 비용 없이 제공한다).
- **메시 분할:** `POST /v3/mesh/segment`가 `segmentation_mode`와 `prompt`를 지원한다. 기본값인 `part`는 부품별로 나눈다. 색상 영역별로 나누려면 `color`를 선택한다. 이 모드는 프롬프트가 필요하며 `ref_image`와 함께 사용할 수 없다. 프롬프트는 최대 1,024자까지 가능하다. 가격은 변동 없다.
- **Retopology v4.0:** `POST /v3/mesh/decimate`가 `model: "v4.0"`과 `smart_uv`를 지원한다. 목표치는 삼각형 면 500~20,000개(35크레딧) 또는 사각형 면 500~25,000개(40크레딧) 중에서 선택한다. 기본 버전은 변동 없다.
- **새 텍스처 모델:** 텍스처 엔드포인트에서는 `model`로, 텍스트·이미지·멀티뷰 생성 엔드포인트에서는 `texture_version`으로 `S-v1.0-20261209`를 선택한다. `standard`만 지원하며 표준 가격이 적용된다. PBR 출력에는 베이스 컬러, 메탈릭-러프니스, 노멀 맵이 포함된다. 이 모델에서는 참조 이미지 조명 제거(de-lighting)가 기본으로 켜져 있으며, 끄려면 `delight: false`로 설정한다. 기본 텍스처 모델은 변동 없다.

출처: https://developers.tripo3d.com/en/docs/changelog
