#!/usr/bin/env bash
# Compiles the add-on for this computer and the TypeScript to dist/; with the
# argument "native" only the add-on, which does not need Node.js, and with
# "darwin-arm64" only the add-on for Apple chips, on any Mac.
# Needs ../astroeph and ../astroeph-c beside this folder.
set -euo pipefail
cd "$(dirname "$0")/.."
source ../astroeph-c/tools/env.sh
if [ "${1:-}" = darwin-arm64 ]; then
  (cd native && cargo build --release --target aarch64-apple-darwin)
  mkdir -p prebuilds/darwin-arm64
  cp native/target/aarch64-apple-darwin/release/libastroeph_node.dylib prebuilds/darwin-arm64/astroeph.node
  exit
fi
(cd native && cargo build --release)
# The names that Node.js uses.
case $(uname -s) in
  Darwin) os=darwin file=libastroeph_node.dylib ;;
  Linux) os=linux file=libastroeph_node.so ;;
  *) os=win32 file=astroeph_node.dll ;;
esac
case $(uname -m) in arm64 | aarch64) arch=arm64 ;; *) arch=x64 ;; esac
system=$os-$arch
mkdir -p "prebuilds/$system"
cp "native/target/release/$file" "prebuilds/$system/astroeph.node"
ls -l "prebuilds/$system"
if [ "${1:-}" != native ]; then
  rm -rf dist
  ${TSC:-npx tsc} -p .
fi
