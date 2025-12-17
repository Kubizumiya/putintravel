# PowerShell скрипт для запуска backend и frontend одновременно
Write-Host "🚀 Запуск ПутинТревел..." -ForegroundColor Green

# Проверка установленных зависимостей
if (-not (Test-Path "backend/node_modules")) {
    Write-Host "📦 Установка зависимостей backend..." -ForegroundColor Yellow
    Set-Location backend
    npm install --legacy-peer-deps
    Set-Location ..
}

if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "📦 Установка зависимостей frontend..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

# Проверка .env файла
if (-not (Test-Path "backend/.env")) {
    Write-Host "⚠️  Файл backend/.env не найден!" -ForegroundColor Red
    Write-Host "Создайте файл backend/.env на основе backend/env.example" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n✅ Запуск backend на http://localhost:4000" -ForegroundColor Cyan
Write-Host "✅ Запуск frontend на http://localhost:5173" -ForegroundColor Cyan
Write-Host "`nДля остановки нажмите Ctrl+C`n" -ForegroundColor Gray

# Запуск обоих серверов
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "✅ Оба сервера запущены в отдельных окнах PowerShell" -ForegroundColor Green

