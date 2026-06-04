# Codex CMS — start production Docker stack (Windows helper)
$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

$EnvFile = ".env.production"
$ComposeFile = "docker-compose.prod.yml"

if (-not (Test-Path $EnvFile)) {
    Write-Error "Missing $EnvFile. Copy from .env.production.example and configure."
}

docker compose -f $ComposeFile --env-file $EnvFile up -d --build
docker compose -f $ComposeFile --env-file $EnvFile ps
