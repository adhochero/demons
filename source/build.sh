#!/bin/bash
# builds the page the site shows. ./build.sh [where to]
set -e
out=$(realpath "${1:-$(dirname "$0")/../index.html}"); cd "$(dirname "$0")/page"
python3 build.py "$out"; python3 check.py "$out"
