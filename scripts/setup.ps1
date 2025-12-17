# Скрипт автоматической настройки проекта ПутинТревел
Write-Host "🚀 Настройка проекта ПутинТревел..." -ForegroundColor Green

# Проверяем наличие .env в backend
$backendEnv = "backend\.env"
if (-not (Test-Path $backendEnv)) {
    Write-Host "📝 Создаю backend/.env файл..." -ForegroundColor Yellow
    Copy-Item "backend\env.example" $backendEnv
    Write-Host "✅ Файл создан. Отредактируйте его, указав правильные настройки SQL Server!" -ForegroundColor Green
} else {
    Write-Host "✅ backend/.env уже существует" -ForegroundColor Green
}

# Проверяем наличие node_modules
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "📦 Устанавливаю зависимости backend..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "📦 Устанавливаю зависимости frontend..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

# Устанавливаем зависимости корневого package.json
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Устанавливаю утилиты для запуска..." -ForegroundColor Yellow
    npm install
}

Write-Host ""
Write-Host "✅ Настройка завершена!" -ForegroundColor Green
Write-Host ""
Write-Host "Следующие шаги:" -ForegroundColor Cyan
Write-Host "1. Настройте SQL Server (выполните backend/database/schema.sql)" -ForegroundColor White
Write-Host "2. Отредактируйте backend/.env с правильными настройками БД" -ForegroundColor White
Write-Host "3. Обновите seed.sql: cd backend && npm run update-seed" -ForegroundColor White
Write-Host "4. Заполните БД: выполните backend/database/seed.sql в SSMS" -ForegroundColor White
Write-Host "5. Запустите проект: npm run dev" -ForegroundColor White

