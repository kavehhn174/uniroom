#!/bin/bash
set -e

PROFILES=$(node -e "const cfg=require('./config.json');const list=Object.entries(cfg.services||{}).filter(([,v])=>v).map(([k])=>k);console.log(list.join(' '));")
ARGS=""
for profile in $PROFILES; do
  ARGS="$ARGS --profile $profile"
done

docker compose $ARGS up --build
