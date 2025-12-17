-- ============================================
-- ПРАВИЛЬНАЯ НАСТРОЙКА SQL SERVER ДЛЯ NODE.JS
-- ============================================
-- Выполните этот скрипт в SSMS от имени администратора

-- ШАГ 1: Включите смешанную аутентификацию (если ещё не включена)
EXEC xp_instance_regwrite 
    N'HKEY_LOCAL_MACHINE', 
    N'Software\Microsoft\MSSQLServer\MSSQLServer', 
    N'LoginMode', 
    REG_DWORD, 
    2; -- 2 = Mixed Mode (SQL Server and Windows Authentication)

PRINT 'Смешанная аутентификация включена. ПЕРЕЗАПУСТИТЕ SQL SERVER!';
GO

-- ШАГ 2: Удалите старого пользователя (если есть)
IF EXISTS (SELECT 1 FROM sys.server_principals WHERE name = 'putintravel_app')
BEGIN
    PRINT 'Удаляю старого пользователя...';
    DROP LOGIN putintravel_app;
END
GO

-- ШАГ 3: Создайте нового пользователя БЕЗ политики паролей
CREATE LOGIN putintravel_app 
WITH PASSWORD = 'PutinTravel2024!',
     DEFAULT_DATABASE = master,
     CHECK_EXPIRATION = OFF,
     CHECK_POLICY = OFF;
GO

PRINT 'Логин putintravel_app создан';
GO

-- ШАГ 4: Создайте пользователя в базе данных
USE PutinTravelDB;
GO

IF EXISTS (SELECT 1 FROM sys.database_principals WHERE name = 'putintravel_app')
BEGIN
    ALTER ROLE db_owner DROP MEMBER putintravel_app;
    DROP USER putintravel_app;
END
GO

CREATE USER putintravel_app FOR LOGIN putintravel_app;
ALTER ROLE db_owner ADD MEMBER putintravel_app;
GO

PRINT 'Пользователь создан в базе PutinTravelDB с правами db_owner';
GO

-- ШАГ 5: Проверка
SELECT 
    'Логин на сервере' as Тип,
    name, 
    type_desc,
    is_disabled,
    create_date
FROM sys.server_principals 
WHERE name = 'putintravel_app'
UNION ALL
SELECT 
    'Пользователь в базе' as Тип,
    name,
    type_desc,
    NULL as is_disabled,
    create_date
FROM sys.database_principals 
WHERE name = 'putintravel_app';
GO

PRINT '';
PRINT '========================================';
PRINT 'ГОТОВО!';
PRINT '========================================';
PRINT '1. ПЕРЕЗАПУСТИТЕ SQL SERVER';
PRINT '2. Обновите backend/.env:';
PRINT '   SQL_USER=putintravel_app';
PRINT '   SQL_PASSWORD=PutinTravel2024!';
PRINT '3. Запустите: npm run dev';
PRINT '========================================';
GO

