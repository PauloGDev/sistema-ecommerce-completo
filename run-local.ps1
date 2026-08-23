$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $projectRoot "backend"
$frontendDir = Join-Path $projectRoot "public_html"
$logDir = Join-Path $projectRoot ".local-logs"
$pidFile = Join-Path $projectRoot ".local-pids.json"

if (Test-Path -LiteralPath $pidFile) {
    throw "A aplicacao parece estar em execucao. Use .\stop-local.ps1 antes de iniciar novamente."
}

if (-not (Get-Command java -ErrorAction SilentlyContinue)) { throw "Java nao encontrado no PATH." }
if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) { throw "npm nao encontrado no PATH." }

New-Item -ItemType Directory -Path $logDir -Force | Out-Null

if (-not (Test-Path -LiteralPath (Join-Path $frontendDir "node_modules"))) {
    Push-Location $frontendDir
    try { npm.cmd install --ignore-scripts } finally { Pop-Location }
}

$backendProcess = Start-Process -FilePath "cmd.exe" -ArgumentList "/c", "gradlew.bat bootRun" -WorkingDirectory $backendDir -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logDir "backend.log") -RedirectStandardError (Join-Path $logDir "backend-error.log") -PassThru
$frontendProcess = Start-Process -FilePath "npm.cmd" -ArgumentList "run", "dev", "--", "--host", "127.0.0.1" -WorkingDirectory $frontendDir -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logDir "frontend.log") -RedirectStandardError (Join-Path $logDir "frontend-error.log") -PassThru

@{ backend = $backendProcess.Id; frontend = $frontendProcess.Id } | ConvertTo-Json | Set-Content -LiteralPath $pidFile -Encoding UTF8

Write-Host "Iniciando a aplicacao Sublime..."
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend:  http://localhost:8080/api/produtos?size=100"
Write-Host "Logs:     $logDir"
Write-Host "Para encerrar: .\stop-local.ps1"
