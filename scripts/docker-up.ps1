# Start Codex CMS Docker development stack
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $Root

$Docker = $null
foreach ($candidate in @(
    "docker",
    "C:\Program Files\Docker\Docker\resources\bin\docker.exe"
)) {
    if (Get-Command $candidate -ErrorAction SilentlyContinue) {
        $Docker = $candidate
        break
    }
}

if (-not $Docker) {
    Write-Host "Docker not found. Install Docker Desktop:" -ForegroundColor Red
    Write-Host "  https://www.docker.com/products/docker-desktop/" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path ".env")) {
    Write-Host "Creating .env from .env.docker.example"
    Copy-Item ".env.docker.example" ".env"
}

Write-Host "Building and starting containers..." -ForegroundColor Cyan
& $Docker compose up --build -d

Start-Sleep -Seconds 5
& $Docker compose ps

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host " Codex CMS is starting" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host " Website:    http://localhost:3000"
Write-Host " API:        http://localhost:8000/api"
Write-Host " Admin:      http://localhost:8000/admin"
Write-Host " Mailpit:    http://localhost:8025"
Write-Host ""
Write-Host " Admin login: admin@codexdevteam.com / password"
Write-Host ""
Write-Host " Logs: docker compose logs -f"
Write-Host " Stop: docker compose down"
Write-Host "============================================" -ForegroundColor Green
