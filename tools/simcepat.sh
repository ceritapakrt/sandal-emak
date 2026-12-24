#!/bin/sh
cd "$(dirname "$0")/.."; for b in awam biasa jago; do node tools/sim.mjs ${1:-12} ${2:-711} $b > /tmp/sim-$b.txt & done; wait; cat /tmp/sim-awam.txt /tmp/sim-biasa.txt /tmp/sim-jago.txt
