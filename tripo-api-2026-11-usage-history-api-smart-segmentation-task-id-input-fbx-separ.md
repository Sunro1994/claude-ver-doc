# Tripo API 업데이트 2026-11 · Usage history API, smart segmentation task_id input, FBX separate textures, import normalization values

> 배포일: 2026-11
> 작성일: 2026-12-24

---

# 요약본

## 신기능 (4건)
- **사용 내역 조회 API** — `GET /v3/account/usage/history` 가 새로 생겼다. API 키 하나의 성공한 작업 목록과 작업별 소모 크레딧을 조회한다. 크레딧 정산 자동화에 쓴다.
  - 조회 기간은 최대 31일이다.
  - 커서 방식으로 페이지를 넘기며, 페이지당 최대 100건이다.
  - 결과물과 링크는 포함하지 않는다.
- **스마트 분할의 `task_id` 입력** — `POST /v3/mesh/smartsegment` 의 `input` 이 같은 API 키로 만든 성공한 작업의 `task_id` 도 받는다.
  - `seg_type=image` 는 해당 작업의 출력 이미지를 쓴다.
  - `seg_type=model` 은 해당 작업의 GLB 모델을 쓴다.
- **FBX 텍스처 분리 저장** — `POST /v3/models/convert` 에 `texture_packaging` 이 추가됐다. FBX 전용이다.
  - `zip` 은 `.fbx` 와 개별 텍스처 이미지를 담은 `.zip` 을 반환한다.
  - 기본값 `embedded` 는 기존 동작을 유지한다.
- **임포트 정규화 값 반환** — 모델 임포트가 성공하면 `output.normalize_scale` 과 `output.normalize_translation` 을 반환한다. 이 값으로 정규화 전 모델의 크기와 위치를 복원한다.
  - 계산식은 `normalized = original × normalize_scale + normalize_translation` 이다.
  - 모델 입력이 `file_token` 또는 URL 이면 리깅, 텍스처링, 리토폴로지 등 후처리 작업도 두 값을 반환한다. 별도 임포트 호출이 필요 없다.
  - 입력이 `task_id` 인 작업은 반환하지 않는다. 스마트 분할은 예외다.

## 이번 업데이트의 핵심 키워드
**"정산 자동화와 모델 원본 복원"** — 크레딧 사용 내역을 API 로 조회하고, 정규화 전 모델의 크기와 위치를 되돌릴 수 있게 한 업데이트다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## 사용 내역 API, 스마트 분할 `task_id` 입력, FBX 텍스처 분리, 임포트 정규화 값 (2026-11)

- **사용 내역**: 새로 추가된 `GET /v3/account/usage/history` 는 지정한 기간(최대 31일) 안에 성공한 API 키의 작업 목록을 작업별 소모 크레딧과 함께 반환한다. 커서 페이징을 쓰고, 페이지당 최대 100건이며, 결과물과 링크는 포함하지 않는다. 자동 정산용이다.
- **스마트 분할**: `POST /v3/mesh/smartsegment` 의 `input` 이 이제 같은 API 키로 생성한 성공한 작업의 `task_id` 도 받는다(`seg_type=image` 는 그 작업의 출력 이미지를, `seg_type=model` 은 GLB 모델을 사용한다).
- **포맷 변환**: `POST /v3/models/convert` 에 `texture_packaging` 이 추가됐다(FBX 전용). `zip` 은 `.fbx` 와 개별 텍스처 이미지가 담긴 `.zip` 을 반환한다. 기본값 `embedded` 는 현재 동작을 유지한다.
- **임포트 정규화 값**: `normalize_scale` / `normalize_translation`
  - **새 출력 필드**: 모델 임포트(`POST /v3/models/import`)가 성공하면 `output.normalize_scale`(균일 스케일 계수)과 `output.normalize_translation`(이동 벡터 `[tx, ty, tz]`)을 반환한다. 이를 이용해 정규화 이전 모델의 크기와 위치를 복원할 수 있다: `normalized = original × normalize_scale + normalize_translation`.
  - **모델 후처리 작업에도 적용**: 리깅, 리깅 검사, 텍스처링, 리토폴로지, Smart UV, 메시 분할, 스마트 분할(`seg_type=model`), 포맷 변환은 모델 입력이 `file_token` 또는 URL 일 때 두 값을 모두 반환한다. 플랫폼이 먼저 내부에서 모델을 임포트하고 그 값을 해당 작업의 출력에 전달하므로, 별도의 임포트 호출이 필요 없다.
  - **반환하지 않는 경우**: 작업이 성공하지 않았을 때, 임포트가 값을 제공하지 않았을 때, 이 필드가 출시되기 전에 생성된 작업일 때, 입력이 `task_id` 인 작업일 때(새로 임포트하지 않고 기존 모델을 재사용한다. 스마트 분할은 파이프라인이 항상 모델을 임포트하므로 예외다).

출처: https://developers.tripo3d.com/en/docs/changelog
