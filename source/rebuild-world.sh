#!/bin/bash
# after a change in world/ outside: packs the world again, redraws the map's rivers, roads and trees, and builds the page
set -e
cd "$(dirname "$0")/world"; python3 wbuild.py ../page/cook_src.html '[]' 0 fill.js
cd ../page; python3 cook_make.py; python3 cook2.py; python3 pack.py; python3 models_make.py
cd ui; node mapdata.js; python3 woods.py
cd ../..; ./build.sh "$@"
