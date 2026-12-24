#!/bin/bash
# after a change in world/room.js or room2.js: works out the light again (about 4 minutes on two cores), packs the room and builds the page
set -e
cd "$(dirname "$0")/world"; python3 wbuild.py wroom.html '[]' 0 fillroom.js @room
gcc -O3 -march=native -ffast-math -fopenmp -o light/bake light/bake.c -lm
python3 light/room.py export; python3 light/room.py bake 16 340
cd ../page; gcc -O3 -march=native -o walk_tool walk_tool.c -lm; gcc -O3 -march=native -ffast-math -fopenmp -o room_tool room_tool.c -lm
./walk_tool ../world/light/in.bin "$(python3 -c "import json;c=json.load(open('../world/light/cnt.json'));print(c[0]+c[1])")" walk.bin ../world/light/soft.txt
python3 pack_room.py 1500
cd ..; ./build.sh "$@"
