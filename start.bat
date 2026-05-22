@echo off
setlocal enabledelayedexpansion

set "ROOT_DIR=%~dp0"
set "CONFIG_FILE=%ROOT_DIR%devops\config.json"
set "COMPOSE_FILE=%ROOT_DIR%docker-compose.yml"

rem Check for jq (requires jq.exe in PATH)
where jq >nul 2>&1
if errorlevel 1 (
  echo jq is required but not found. Please install jq and add it to PATH.
  exit /b 1
)

rem Read enabled services (keys with true values) using jq
for /f "delims=" %%S in ('jq -r ".services | to_entries[] | select(.value == true) | .key" "!CONFIG_FILE!"') do (
  set "SERVICE_LIST=!SERVICE_LIST! %%S"
)

rem Run Docker Compose with the selected services
if not defined SERVICE_LIST (
  echo No services are enabled in devops\config.json.
  exit /b 1
)

docker compose -f "%COMPOSE_FILE%" up --build !SERVICE_LIST!
