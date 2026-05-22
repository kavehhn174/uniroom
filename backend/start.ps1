$config = Get-Content -Path "config.json" | ConvertFrom-Json
$profiles = $config.services.PSObject.Properties | Where-Object { $_.Value -eq $true } | ForEach-Object { $_.Name }
$args = @()
foreach ($profile in $profiles) {
  $args += "--profile"
  $args += $profile
}

docker compose $args up --build
