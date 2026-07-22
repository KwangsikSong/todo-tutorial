---
name: commit
description: 변경사항을 Conventional Commits 형식으로 커밋합니다. "커밋해줘", "변경사항 정리해줘", "커밋 메시지 만들어줘", "지금까지 작업 커밋" 같은 요청이나 코드 수정을 마친 뒤 저장을 요청받으면 반드시 이 스킬을 사용하세요. git add/commit을 그냥 직접 실행하지 말고 이 스킬의 절차를 따르세요. 단, 특정 git 명령어의 사용법을 묻는 질문("git rebase가 뭐야?" 등)에는 사용하지 않습니다.
---

# Commit Skill

이 저장소의 실제 커밋 이력은 Conventional Commits의 `type: description` 형식을 쓰지만, description은 영어가 아니라 한국어이고 scope는 거의 붙이지 않습니다. 표준 관례보다 이 저장소의 실제 이력을 우선합니다.

## 절차

1. `git status`와 `git diff --staged`로 현재 상태를 확인합니다.
2. 스테이징된 변경이 없으면 `git diff`와 `git status`로 수정/추가/삭제/untracked 파일을 확인합니다.
3. 변경 파일이 여러 목적(예: 기능 추가 + 무관한 설정 변경)으로 섞여 있으면, 하나의 커밋에 억지로 몰아넣지 말고 논리적 단위로 나눠서 커밋할지 사용자에게 확인합니다.
4. 관련 파일을 `git add`로 스테이징합니다.
5. 변경 내용을 분석해 커밋 메시지를 작성하고 커밋합니다.

## 커밋 메시지 규칙

- 형식: `type: description` (scope는 기본적으로 붙이지 않습니다)
- type: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `style` 중 변경의 성격에 맞는 것을 고릅니다
  - `feat`: 사용자에게 보이는 기능 추가/변경
  - `fix`: 버그 수정
  - `refactor`: 동작은 그대로, 구조만 변경
  - `test`: 테스트 코드 추가/수정
  - `docs`: 문서(README, CLAUDE.md 등) 변경
  - `chore`: 빌드/설정/의존성 등 그 외 잡무성 변경
  - `style`: 포맷팅, 문구 톤 등 로직에 영향 없는 변경
- description: 한국어, 명사형으로 간결하게, 무엇을 했는지 요약 (예: "~추가", "~수정", "~제거")
- 하나의 커밋은 하나의 논리적 변경만 담습니다. scope는 특정 파일/영역을 짚어줄 필요가 있을 때만 `type(scope): description` 형태로 예외적으로 붙입니다.

## 예시

- `feat: 카테고리별 Todo 필터 추가`
- `fix: 체크박스 토글이 저장되지 않는 문제 수정`
- `refactor: Todo 상태 관리를 컨텍스트로 이전`
- `docs: README에 개발 서버 실행 명령어 추가`
- `chore: 사용하지 않는 의존성 제거`
