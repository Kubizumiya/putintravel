@echo off
echo 🚀 Запуск ПутинТревел...
echo.

REM Проверка зависимостей backend
if not exist "backend\node_modules" (
    echo 📦 Установка зависимостей backend...
    cd backend
    call npm install --legacy-peer-deps
    cd ..
)

REM Проверка зависимостей frontend
if not exist "frontend\node_modules" (
    echo 📦 Установка зависимостей frontend...
    cd frontend
    call npm install
    cd ..
)

REM Проверка .env
if not exist "backend\.env" (
    echo ⚠️  Файл backend\.env не найден!
    echo Создайте файл backend\.env на основе backend\env.example
    pause
    exit /b 1
)

echo.
echo ✅ Запуск backend на http://localhost:4000
echo ✅ Запуск frontend на http://localhost:5173
echo.
echo Для остановки закройте оба окна
echo.

start "Backend - ПутинТревел" cmd /k "cd backend && npm run dev"
timeout /t 2 /nobreak >nul
start "Frontend - ПутинТревел" cmd /k "cd frontend && npm run dev"

echo ✅ Оба сервера запущены в отдельных окнах
pause

