# Скрипт для определения лучшего экземпляра SQL Server
Write-Host "🔍 Проверка экземпляров SQL Server..." -ForegroundColor Cyan
Write-Host ""

$instances = @(
    @{Name="localhost"; Display="Стандартный экземпляр (MSSQLSERVER)"},
    @{Name="localhost\LOCALHOST1"; Display="Именованный экземпляр (LOCALHOST1)"},
    @{Name="localhost\JOPA"; Display="Именованный экземпляр (JOPA)"}
)

$workingInstances = @()

foreach ($instance in $instances) {
    Write-Host "Проверяю: $($instance.Display) ($($instance.Name))..." -ForegroundColor Yellow
    
    try {
        $query = "SELECT @@VERSION"
        $result = sqlcmd -S $instance.Name -E -Q $query -W -h -1 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✅ Подключение работает!" -ForegroundColor Green
            
            # Проверяем наличие базы
            $dbQuery = "SELECT name FROM sys.databases WHERE name = 'PutinTravelDB'"
            $dbCheck = sqlcmd -S $instance.Name -E -Q $dbQuery -W -h -1 2>&1
            if ($dbCheck -match "PutinTravelDB") {
                Write-Host "  ✅ База PutinTravelDB найдена!" -ForegroundColor Green
                $workingInstances += @{
                    Name = $instance.Name
                    Display = $instance.Display
                    HasDatabase = $true
                }
            } else {
                Write-Host "  ⚠️  База PutinTravelDB не найдена (нужно выполнить schema.sql)" -ForegroundColor Yellow
                $workingInstances += @{
                    Name = $instance.Name
                    Display = $instance.Display
                    HasDatabase = $false
                }
            }
        } else {
            Write-Host "  ❌ Подключение не работает" -ForegroundColor Red
        }
    } catch {
        Write-Host "  ❌ Ошибка: $_" -ForegroundColor Red
    }
    Write-Host ""
}

Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "РЕКОМЕНДАЦИЯ:" -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

if ($workingInstances.Count -eq 0) {
    Write-Host "❌ Ни один экземпляр не работает!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Проверьте:" -ForegroundColor Yellow
    Write-Host "  1. SQL Server запущен?" -ForegroundColor White
    Write-Host "  2. TCP/IP протокол включен?" -ForegroundColor White
    Write-Host "  3. Windows Authentication работает?" -ForegroundColor White
} else {
    # Ищем экземпляр с базой данных
    $withDb = $workingInstances | Where-Object { $_.HasDatabase -eq $true }
    
    if ($withDb.Count -gt 0) {
        $best = $withDb[0]
        Write-Host "✅ ИСПОЛЬЗУЙТЕ: $($best.Display)" -ForegroundColor Green
        Write-Host "   Имя сервера: $($best.Name)" -ForegroundColor White
        Write-Host ""
        Write-Host "📝 В backend/.env укажите:" -ForegroundColor Cyan
        Write-Host "   SQL_SERVER=$($best.Name)" -ForegroundColor Yellow
    } else {
        # Выбираем стандартный экземпляр, если доступен
        $standard = $workingInstances | Where-Object { $_.Name -eq "localhost" }
        if ($standard) {
            $best = $standard[0]
            Write-Host "✅ РЕКОМЕНДУЕТСЯ: $($best.Display)" -ForegroundColor Green
            Write-Host "   Имя сервера: $($best.Name)" -ForegroundColor White
            Write-Host ""
            Write-Host "⚠️  База данных не создана!" -ForegroundColor Yellow
            Write-Host "   Выполните schema.sql на этом сервере" -ForegroundColor White
            Write-Host ""
            Write-Host "📝 В backend/.env укажите:" -ForegroundColor Cyan
            Write-Host "   SQL_SERVER=$($best.Name)" -ForegroundColor Yellow
        } else {
            $best = $workingInstances[0]
            Write-Host "✅ ИСПОЛЬЗУЙТЕ: $($best.Display)" -ForegroundColor Green
            Write-Host "   Имя сервера: $($best.Name)" -ForegroundColor White
            Write-Host ""
            Write-Host "⚠️  База данных не создана!" -ForegroundColor Yellow
            Write-Host "   Выполните schema.sql на этом сервере" -ForegroundColor White
            Write-Host ""
            Write-Host "📝 В backend/.env укажите:" -ForegroundColor Cyan
            Write-Host "   SQL_SERVER=$($best.Name)" -ForegroundColor Yellow
        }
    }
}

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "Следующие шаги:" -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Обновите backend/.env с указанным SQL_SERVER" -ForegroundColor White
Write-Host "2. Откройте SSMS и подключитесь к указанному серверу" -ForegroundColor White
Write-Host "3. Выполните backend/database/schema.sql" -ForegroundColor White
Write-Host "4. Выполните backend/database/seed.sql" -ForegroundColor White
Write-Host "5. Запустите backend: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Подробная инструкция: backend/НАСТРОЙКА_SQL_SERVER.md" -ForegroundColor Cyan

