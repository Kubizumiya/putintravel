# Скрипт для обновления .env файла с правильными настройками подключения

$envPath = Join-Path $PSScriptRoot "..\.env"

if (-not (Test-Path $envPath)) {
    Write-Host "❌ Файл .env не найден! Создаю из env.example..." -ForegroundColor Red
    Copy-Item (Join-Path $PSScriptRoot "..\env.example") $envPath
}

Write-Host "📝 Обновляю .env файл..." -ForegroundColor Yellow

$content = Get-Content $envPath -Raw

# Обновляем SQL_USER и SQL_PASSWORD
$content = $content -replace 'SQL_USER=.*', 'SQL_USER=putintravel_app'
$content = $content -replace 'SQL_PASSWORD=.*', 'SQL_PASSWORD=PutinTravel2024!'

Set-Content -Path $envPath -Value $content -NoNewline

Write-Host "✅ .env файл обновлён!" -ForegroundColor Green
Write-Host ""
Write-Host "Проверьте содержимое:" -ForegroundColor Cyan
Get-Content $envPath | Select-String 'SQL_'

