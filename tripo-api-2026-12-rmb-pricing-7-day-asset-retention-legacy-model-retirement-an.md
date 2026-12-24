# Tripo API 업데이트 2026-12 · RMB pricing, 7-day asset retention, legacy model retirement, and two-step verification

> 배포일: 2026-12
> 작성일: 2026-12-24

---

# 요약본

## 신기능 (3건)
- **RMB 가격 표시와 API 필드 추가** — 콘솔의 가격과 잔액에 `1 credit = ¥0.07` 기준을 적용한다. 기존 크레딧 필드(`balance`, `frozen`, `credits_consumed`)는 그대로 유지한다.
  - 베이징 시간(UTC+8) 2026년 12월 1일 00:00 이전에 만든 계정은 전환 기간 동안 크레딧과 RMB를 함께 본다. 그 이후에 만든 계정과 로그아웃 상태의 페이지는 RMB만 표시한다. 팀 하위 계정은 상위 계정을 따른다.
  - `GET /v3/account/balance` 에 `currency`(`"CNY"`), `balance_amount`, `frozen_amount` 를 추가했다.
  - 작업 조회·목록, 사용량·사용 이력 API와 `task.completed` 웹훅에 `cost_amount`, `currency` 를 추가했다.
- **`task_id` 입력 지원 명시** — `POST /v3/generation/image-to-multiview` 와 `POST /v3/generation/image-to-splat` 문서에 `task_id` 입력 지원을 명시했다.
- **콘솔 2단계 인증(MFA)** — 콘솔 계정이 TOTP(일회용 코드) 방식의 2단계 인증을 지원한다.
  - 로그인 시 추가 인증, 민감한 작업에 대한 60분 추가 인증 유효 시간, 엔터프라이즈 팀 단위 강제 적용을 포함한다.
  - `Bearer` API 키 호출은 영향을 받지 않는다.

## 개선/수정 (3건)
- **생성 결과물 7일 보관 정책** — 2026년 12월 1일부터 생성 작업의 결과물에 7일 보관 기간을 적용한다.
  - 파일을 생성하는 작업이 완료되면 `files_expired` 와 `files_expire_at` 을 반환한다.
  - `files_expired` 가 `true` 가 되면 V3 작업 응답에서 `output` 이 빠지고, 해당 `task_id` 를 후속 작업에 연결하면 `400 / 2006` 을 반환한다.
  - `POST /v3/files` 로 올린 `file_token` 업로드는 영향을 받지 않는다.
- **구형 모델 종료** — 생성/텍스처 `v2.5-20250123` 과 `POST /v3/mesh/segment` 의 `v1.0-20250506` 을 종료했다. 호출하면 `400 / 2015` 를 반환한다.
  - `POST /v3/mesh/segment` 의 기본값은 이제 `v2.0-20260430` 이다.
  - `mesh/complete` `v1.0-20250506` 과 `animations/rig` `v2.5-20260210` 은 계속 지원한다.
- **잔액 부족 오류 메시지 변경** — 오류 `2010`(`HTTP 403`)이 이제 `"Insufficient balance"` 를 반환한다.

## 이번 업데이트의 핵심 키워드
**"RMB 표시 전환과 7일 보관"** — 가격 표시를 RMB로 옮기고 결과물 보관 기간과 구형 모델을 정리해, 연동 측의 결과물 저장 방식과 모델 버전 점검이 필요한 업데이트다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## RMB 가격, 7일 자산 보관, 구형 모델 종료, 2단계 인증 (2026-12)

- **RMB 가격 및 API 필드 추가**: 콘솔의 가격과 잔액은 이제 `1 credit = ¥0.07` 을 사용하며, 계정 생성 시점에 따라 단계적으로 표시한다(베이징 시간(UTC+8) 2026년 12월 1일 00:00 이전에 생성된 계정은 전환 기간 동안 크레딧과 RMB를 모두 본다. 그 시각 이후에 생성된 계정과 로그아웃 상태의 페이지는 RMB를 바로 본다. 팀 하위 계정은 상위 계정을 따른다). 기존 크레딧 필드(`balance`, `frozen`, `credits_consumed`)는 변경되지 않는다. `GET /v3/account/balance` 에는 `currency`(`"CNY"`), `balance_amount`, `frozen_amount` 가 추가되고, `GET /v3/tasks/{task_id}`, `POST /v3/tasks/list`, `GET /v3/account/usage`, `GET /v3/account/usage/history`, `task.completed` 웹훅에는 `cost_amount` 와 `currency` 가 추가된다. 오류 `2010`(`HTTP 403`)은 이제 `"Insufficient balance"` 를 반환한다.
- **7일 자산 보관 기간 및 입력 `task_id` 지원** (2026년 12월 1일 시행. [자산 보관 정책 공지](https://developers.tripo3d.com/en/blog/asset-retention-policy.md) 참조): 생성된 작업 결과물에는 7일 자산 보관 기간이 적용된다(파일을 생성하는 작업이 완료되면 `files_expired` 와 `files_expire_at` 이 반환된다. `files_expired` 가 `true` 가 되면 V3 작업 응답에서 `output` 이 생략되고, 후속 `task_id` 연결은 `400 / 2006` 을 반환한다. `POST /v3/files` 를 통한 `file_token` 업로드는 영향을 받지 않는다). `POST /v3/generation/image-to-multiview` 와 `POST /v3/generation/image-to-splat` 도 `task_id` 입력 지원을 문서에 명시한다.
- **구형 모델 종료**: 생성/텍스처 `v2.5-20250123` 과 `POST /v3/mesh/segment` `v1.0-20250506` 이 종료되었다(`400 / 2015`). `POST /v3/mesh/segment` 의 기본값은 이제 `v2.0-20260430` 이다(`mesh/complete` `v1.0-20250506` 과 `animations/rig` `v2.5-20260210` 은 계속 지원된다).
- **콘솔 2단계 인증(MFA)**: 콘솔 계정이 TOTP 2단계 인증을 지원한다(로그인 시 추가 인증, 민감한 작업에 대한 60분 추가 인증 유효 시간, 엔터프라이즈 팀 강제 적용. `Bearer` API 키 호출은 영향을 받지 않는다).

출처: https://developers.tripo3d.com/en/docs/changelog
