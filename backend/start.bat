@echo off
setlocal

for /f "delims=" %%p in ('powershell -NoProfile -Command "(Get-Content config.json | ConvertFrom-Json).services.PSObject.Properties | Where-Object { $_.Value -eq $true } | ForEach-Object { $_.Name } -join '' ''"') do set PROFILES=%%p

set ARGS=
for %%p in (%PROFILES%) do set ARGS=%ARGS% --profile %%p

docker compose %ARGS% up --build
endlocal
