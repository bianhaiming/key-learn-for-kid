#!/usr/bin/env bash
# 把当前（或指定）git 标签导出成可直接双击打开的版本快照。
#
#   tools/snapshot.sh            # 导出最新标签
#   tools/snapshot.sh v0.2.0     # 导出指定标签
#
# 导出结果在 versions/<标签>/，直接打开 index.html 就能玩这一版。
# versions/ 不进 git（见 .gitignore），避免和 git 历史重复占空间。
set -euo pipefail

cd "$(dirname "$0")/.."

tag="${1:-$(git describe --tags --abbrev=0)}"
target="versions/$tag"

if ! git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
    echo "找不到标签：$tag" >&2
    exit 1
fi

rm -rf "$target"
mkdir -p "$target"
git archive "$tag" | tar -x -C "$target"

echo "已导出 $tag → $target"
echo "打开方式：$target/index.html"
