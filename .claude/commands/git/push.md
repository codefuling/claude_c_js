---
description: commit된 상태를 원격 레포지토리에 push합니다.
argument-hint: [원격 이름 또는 레포지토리 주소]
---

# 원격 레포지토리에 push하기

현재 commit된 상태를 git 레포지토리에 push해 줘.

대상 레포지토리: $1

대상이 비어 있으면 `origin`을 사용한다.

## 순서

1. `git status`와 `git remote -v`로 현재 브랜치와 대상 레포지토리를 확인한다.
2. push할 commit 목록을 확인한다.
3. 현재 브랜치를 대상 레포지토리의 같은 이름 브랜치로 push한다.
4. push한 레포지토리, 브랜치, commit을 알려 준다.

## 지킬 것

- commit하지 않은 변경 사항은 자동으로 commit하지 말고, push에 포함되지 않았다고 알려 준다.
- push할 commit이 없으면 그대로 끝내고 알려 준다.
- 대상이 등록된 원격 이름도 레포지토리 주소도 아니면 push하지 말고 물어본다.
- 원격에 새 commit이 있어 거절되면 강제로 push하지 말고, `/git:pull`을 먼저 하도록 알려 준다.
- `--force`는 사용하지 않는다.
