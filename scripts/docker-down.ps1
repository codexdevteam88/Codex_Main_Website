# Stop Codex CMS Docker stack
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
    Write-Host "Docker not found." -ForegroundColor Red
    exit 1
}

& $Docker compose down
Write-Host "Codex CMS containers stopped." -ForegroundColor Green
