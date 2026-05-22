@echo off
setlocal enabledelayedexpansion

rem Path to the configuration file
set "CONFIG_FILE=%~dp0devops\config.json"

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
docker compose -f "%~dp0devops\docker-compose.yml" up --build !SERVICE_LIST!
