#!/bin/sh
# Собирает git-репозиторий фикстуры: коммит base в main, затем ветка feature
# с наложенным feature/ и удалениями из feature.delete. HEAD остаётся на feature,
# как у ревьюера, которому выдали checkout исходной ветки.
# Использование: sh build_fixture.sh <каталог фикстуры> <пустой каталог назначения>
set -eu

if [ "$#" -ne 2 ]; then
  echo "usage: $0 <fixture-dir> <dest-dir>" >&2
  exit 2
fi
fixture=$1
dest=$2

[ -d "$fixture/base" ] || { echo "no base/ in $fixture" >&2; exit 2; }
if [ -e "$dest" ] && [ -n "$(ls -A "$dest" 2>/dev/null)" ]; then
  echo "destination is not empty: $dest" >&2
  exit 2
fi
mkdir -p "$dest"

export GIT_AUTHOR_NAME=fixture GIT_AUTHOR_EMAIL=fixture@example.invalid
export GIT_COMMITTER_NAME=fixture GIT_COMMITTER_EMAIL=fixture@example.invalid
export GIT_AUTHOR_DATE=2026-01-01T00:00:00Z GIT_COMMITTER_DATE=2026-01-01T00:00:00Z

cp -R "$fixture/base/." "$dest/"
git -C "$dest" init -q -b main
git -C "$dest" config commit.gpgsign false
git -C "$dest" add -A
git -C "$dest" commit -q -m "base"

git -C "$dest" switch -q -c feature
if [ -d "$fixture/feature" ]; then
  cp -R "$fixture/feature/." "$dest/"
fi
if [ -f "$fixture/feature.delete" ]; then
  while IFS= read -r path; do
    [ -n "$path" ] && git -C "$dest" rm -q -- "$path"
  done < "$fixture/feature.delete"
fi
git -C "$dest" add -A
export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z
git -C "$dest" commit -q -m "feature"
