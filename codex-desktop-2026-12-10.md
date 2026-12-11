# Codex 데스크톱 앱 업데이트 2026-12-10

> 배포일: 2026-12-10
> 작성일: 2026-12-12

---

# 요약본

## 신기능 (4건)
- **프로젝트 전체 접기** — 사이드바 Projects 메뉴에서 Collapse all projects를 고르면 프로젝트마다 딸린 채팅이 숨고 프로젝트 이름만 남는다.
- **Code Review 최근 항목** — Sidebar display options에서 Recents를 켜면 전에 열었던 pull request로 다시 갈 수 있다.
- **테스트 파일 변경 바로 보기** — Collapse test files by default를 끄면 테스트 파일의 diff(바뀐 부분)를 하나씩 펼치지 않아도 보인다.
  - 설정 위치: pull request의 diff 옵션, 또는 Settings > Code Review.
- **ChatGPT 초안에서 링크 만들기** — 초안에서 텍스트를 선택한 뒤 URL을 붙여넣으면 선택한 글자가 링크로 바뀐다.

## 개선/수정 (6건)
- **PR 댓글 초안 보존** — Summary > Activity에서 쓰다 만 새 댓글이 남는다. 같은 계정으로 그 pull request에 돌아오면 초안이 다시 보인다.
- **앱 안 브라우저의 페이지 이탈 확인** — 저장하지 않은 변경이 있다고 사이트가 알리면, 브라우저가 페이지를 정말 떠날지 묻는다.
- **키릴 자판 단축키 수정** — Windows·Linux에서 키릴 문자 자판을 쓸 때 내장 터미널의 복사·붙여넣기 단축키가 동작하지 않던 문제를 고쳤다.
- **steering 메시지 복구** — 작업 중에 방향을 바꾸려고 보낸 메시지(steering message)가 전송에 실패하거나 멈추면 메시지 대기열에 다시 들어간다.
- **worktree 체크아웃 경고** — worktree(같은 저장소를 다른 폴더에 따로 꺼낸 작업 사본)가 덜 꺼내졌을 수 있으면 Codex가 경고한다. 마지막으로 정상이던 스냅샷은 그대로 지킨다.
- **Windows sandbox 설정 완료 시점 수정** — Windows에서 앱이 Codex 재시작을 기다린 뒤에 sandbox(격리 실행 환경) 설정 완료를 알린다.

## 이번 업데이트의 핵심 키워드
**"정리된 화면, 잃지 않는 작업"** — 사이드바와 Code Review 화면을 정리하기 쉬워졌고, 쓰다 만 댓글·메시지·worktree 상태를 잃지 않게 됐다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Codex app 26.1209 · 2026-12-10

#### 신기능
- 사이드바의 Projects 메뉴에서 Collapse all projects를 고르면 각 프로젝트 아래의 채팅이 숨겨지고 프로젝트 이름은 보이는 상태로 남는다.
- Code Review에서 Sidebar display options를 열고 Recents를 켜면 전에 열었던 pull request를 다시 볼 수 있다.
- 각 diff를 펼치지 않고 테스트 파일 변경을 보려면, pull request의 diff 옵션이나 Settings > Code Review에서 Collapse test files by default를 끈다.
- ChatGPT 초안에서 텍스트를 선택하고 URL을 붙여넣으면 선택한 부분이 링크로 바뀐다.

#### 성능 개선 및 버그 수정
- Summary > Activity에서 새 댓글을 끝내지 않고 두면, 같은 계정으로 그 pull request에 돌아왔을 때 초안이 다시 나타난다.
- 앱에서 사이트를 둘러보는 중에 사이트가 저장하지 않은 변경이 있다고 알리면, 브라우저가 페이지를 떠날지 묻는다.
- Windows와 Linux에서 키릴 문자 자판 배열을 쓸 때 내장 터미널의 복사·붙여넣기 단축키를 고쳤다.
- steering 메시지가 전송에 실패하거나 멈추면 메시지 대기열에 다시 나타난다.
- worktree 체크아웃이 불완전할 수 있으면 Codex가 경고하고, 마지막으로 정상이던 스냅샷을 유지한다.
- Windows에서 앱은 Codex가 재시작할 때까지 기다린 뒤에 sandbox 설정 완료를 알린다.
