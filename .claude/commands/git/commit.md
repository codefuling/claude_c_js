---
description: 현재 변경 사항을 모두 commit합니다.
argument-hint: [commit 메시지]
---

# 현재 상태 commit하기

현재 상태를 commit해 줘.

commit 메시지: $ARGUMENTS

## 순서

1. `git status`와 `git diff`로 변경된 파일과 내용을 확인한다.
2. 새로 만든 파일을 포함해 변경 사항을 모두 스테이징한다.
3. 위 메시지로 현재 브랜치에 commit한다.
4. commit 해시, 메시지, 포함된 파일을 알려 준다.

## 지킬 것

- 메시지를 받았으면 고치지 말고 그대로 제목으로 쓴다.
- 메시지가 비어 있으면 변경 내용을 보고 한국어로 한 줄 메시지를 작성한다.
- 변경 사항이 없으면 빈 commit을 만들지 말고 알려 준다.
- 비밀번호, API 키, `.env`처럼 공개되면 안 되는 내용이 있으면 commit하지 말고 먼저 알려 준다.
- push는 하지 않는다. push는 `/git:push`로 따로 한다.
