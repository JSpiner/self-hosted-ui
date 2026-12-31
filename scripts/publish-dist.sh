#!/usr/bin/env bash
# Releases the built package by pushing it to the distribution repository and tagging it.
# Projects install from there: `npm install github:JSpiner/self-hosted-ui-dist#v1.2.3`.
# Does nothing when the current version is already tagged, so it is safe to run on every push to main.
set -euo pipefail

DIST_REPO="${DIST_REPO:-git@github.com:JSpiner/self-hosted-ui-dist.git}"

root="$(cd "$(dirname "$0")/.." && pwd)"
pkg="$root/packages/ui"
version="$(node -p "require('$pkg/package.json').version")"
tag="v$version"

if git ls-remote --exit-code --tags "$DIST_REPO" "refs/tags/$tag" >/dev/null 2>&1; then
  echo "$tag is already released. Nothing to do."
  exit 0
fi

echo "Releasing $tag to $DIST_REPO"
(cd "$root" && npm run build)

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# `npm pack` decides what ships, exactly as a registry publish would.
(cd "$pkg" && npm pack --pack-destination "$work" >/dev/null)

git clone --quiet "$DIST_REPO" "$work/repo"
cd "$work/repo"
git checkout --quiet -B main
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
tar -xzf "$work"/*.tgz -C . --strip-components=1

# Build-time fields mean nothing to an installed copy, and a `prepare` script
# would make package managers try to build on install.
node -e '
  const fs = require("node:fs");
  const manifest = JSON.parse(fs.readFileSync("package.json", "utf8"));
  for (const key of ["scripts", "devDependencies", "publishConfig"]) delete manifest[key];
  fs.writeFileSync("package.json", `${JSON.stringify(manifest, null, 2)}\n`);
'

git add -A
git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit --quiet -m "$tag"
git tag "$tag"
git push --quiet origin main "$tag"
echo "Released $tag"

# Mark the same version on the source, so a release can be traced back to its commit.
if [ "${GITHUB_ACTIONS:-}" = "true" ]; then
  cd "$root"
  if ! git ls-remote --exit-code --tags origin "refs/tags/$tag" >/dev/null 2>&1; then
    git tag "$tag"
    git push --quiet origin "$tag"
  fi
fi
