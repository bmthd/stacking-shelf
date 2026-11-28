#!/bin/sh
# public/index.html = head + 本文（Artifact と共通の src/body.html）
set -eu
cd "$(dirname "$0")"
{ cat src/head.html; cat src/body.html; printf '</body>\n</html>\n'; } > public/index.html
