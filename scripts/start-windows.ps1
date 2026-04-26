$ErrorActionPreference = "Stop"
$ContainerName = "prelegal"
$ImageName = "prelegal"
$ProjectDir = Split-Path -Parent $PSScriptRoot

$running = docker ps -q -f "name=^${ContainerName}$"
if ($running) {
    Write-Host "prelegal is already running at http://localhost:8000"
    exit 0
}

Write-Host "Building prelegal..."
docker build -t $ImageName $ProjectDir

$bytes = [byte[]]::new(32)
[System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
$secret = ($bytes | ForEach-Object { $_.ToString("x2") }) -join ''

Write-Host "Starting prelegal..."
docker run -d `
    --name $ContainerName `
    -p 8000:8000 `
    -e "SECRET_KEY=$secret" `
    $ImageName

Write-Host "prelegal is running at http://localhost:8000"
