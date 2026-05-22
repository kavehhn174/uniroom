#!/usr/bin/env bash
set -e

# Path to the configuration file
CONFIG_FILE="$(dirname "$0")/devops/config.json"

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

# Run Docker Compose with the selected services
docker compose -f "$(dirname "$0")/devops/docker-compose.yml" up --build $SERVICE_LIST
