#!/bin/sh
# Renders every diagram spec in diagrams/specs to an editable .excalidraw scene and a PNG.
#   sh scripts/diagrams.sh
set -e
for spec in diagrams/specs/*.json; do
  name=$(basename "$spec" .json)
  excalidraw diagram "$spec" --out "diagrams/$name.excalidraw" > /dev/null
  excalidraw render "diagrams/$name.excalidraw" --out "diagrams/$name.png" --scale 2 > /dev/null
  echo "diagrams/$name.png"
done
