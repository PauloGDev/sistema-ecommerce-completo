$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $projectRoot ".local-pids.json"

if (-not (Test-Path -LiteralPath $pidFile)) {
    Write-Host "Nenhum processo local registrado."
    exit 0
}

$processIds = Get-Content -LiteralPath $pidFile -Raw | ConvertFrom-Json
@($processIds.backend, $processIds.frontend) | ForEach-Object {
    $process = Get-Process -Id $_ -ErrorAction SilentlyContinue
    if ($process) {
        & taskkill.exe /PID $process.Id /T /F | Out-Null
    }
}

Remove-Item -LiteralPath $pidFile -Force
Write-Host "Servidores locais encerrados."
