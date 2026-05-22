#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
CONFIG_FILE="$ROOT_DIR/devops/config.json"
COMPOSE_FILE="$ROOT_DIR/docker-compose.yml"

# Ensure jq is installed
if ! command -v jq >/dev/null 2>&1; then
  echo "jq is required but not installed. Please install jq and retry."
  exit 1
fi

# Read enabled services from the config (keys with true values)
ENABLED_SERVICES=$(jq -r '.services | to_entries[] | select(.value == true) | .key' "$CONFIG_FILE")

# Convert newline‑separated list to space‑separated
SERVICE_LIST=""
while IFS= read -r line; do
  SERVICE_LIST+=" $line"
done <<< "$ENABLED_SERVICES"

if [ -z "${SERVICE_LIST// }" ]; then
  echo "No services are enabled in devops/config.json."
  exit 1
fi

docker compose -f "$COMPOSE_FILE" up --build $SERVICE_LIST
