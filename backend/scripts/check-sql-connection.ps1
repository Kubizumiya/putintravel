# Скрипт для проверки подключения к SQL Server
Write-Host "🔍 Проверка подключения к SQL Server..." -ForegroundColor Cyan
Write-Host ""

# Проверяем запущенные экземпляры SQL Server
Write-Host "📊 Найденные экземпляры SQL Server:" -ForegroundColor Yellow
$sqlServices = Get-Service | Where-Object {$_.Name -like "MSSQL*" -and $_.Status -eq "Running"}
foreach ($service in $sqlServices) {
    Write-Host "  ✅ $($service.DisplayName) (Status: $($service.Status))" -ForegroundColor Green
}

Write-Host ""
Write-Host "💡 Рекомендации:" -ForegroundColor Cyan
Write-Host ""

# Проверяем .env
$envPath = Join-Path $PSScriptRoot "..\.env"
if (Test-Path $envPath) {
    $envContent = Get-Content $envPath -Raw
    Write-Host "📝 Текущие настройки в .env:" -ForegroundColor Yellow
    
    if ($envContent -match "SQL_SERVER=(.+)") {
        $currentServer = $matches[1].Trim()
        Write-Host "  SQL_SERVER=$currentServer" -ForegroundColor White
    }
    
    if ($envContent -match "SQL_USER=(.+)") {
        $currentUser = $matches[1].Trim()
        if ($currentUser -eq "") {
            Write-Host "  SQL_USER=(пусто - используется Windows Authentication)" -ForegroundColor Green
        } else {
            Write-Host "  SQL_USER=$currentUser" -ForegroundColor White
        }
    }
    
    Write-Host ""
    Write-Host "Варианты решения:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Вариант 1: Windows Authentication (рекомендуется)" -ForegroundColor Green
    Write-Host "  SQL_SERVER=localhost" -ForegroundColor Gray
    Write-Host "  SQL_USER=(оставить пустым)" -ForegroundColor Gray
    Write-Host "  SQL_PASSWORD=(оставить пустым)" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Вариант 2: Указать конкретный экземпляр" -ForegroundColor Green
    Write-Host "  SQL_SERVER=localhost\JOPA" -ForegroundColor Gray
    Write-Host "  или localhost\LOCALHOST1" -ForegroundColor Gray
    Write-Host "  или localhost\MSSQLSERVER" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Вариант 3: SQL Server Authentication" -ForegroundColor Green
    Write-Host "  Создайте пользователя в SQL Server" -ForegroundColor Gray
} else {
    Write-Host "❌ Файл .env не найден!" -ForegroundColor Red
    Write-Host "Создайте его на основе env.example" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📚 Подробная инструкция: backend/database/SETUP.md" -ForegroundColor Cyan

