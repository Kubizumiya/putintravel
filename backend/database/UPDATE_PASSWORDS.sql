-- Скрипт для обновления паролей тестовых пользователей
-- Выполните этот скрипт в SSMS, если не можете войти с паролями из ТЕСТОВЫЕ_АККАУНТЫ.md

USE PutinTravelDB;
GO

-- Обновляем хеши паролей для всех тестовых пользователей
-- Пароли: admin123, manager123, customer123, partner123

UPDATE putintravel.Users
SET PasswordHash = '$2a$10$Z2vsmDBIPzNQf7TEm3dI/uoReo7zE8VF987Mvz/AZOgyij1BeiKz.'
WHERE Email = 'admin@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = '$2a$10$UCGIe5RJxtXzVHnDpITn6eT6xuEvyb8aLQTXLHAykJMR.nXjcr4ja'
WHERE Email = 'manager@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = '$2a$10$5aj4jQKGkkIYb9ayAPv3zePO6.fl17momgZ9p0PRrjdqlOr4bEa4u'
WHERE Email = 'irina@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = '$2a$10$5aj4jQKGkkIYb9ayAPv3zePO6.fl17momgZ9p0PRrjdqlOr4bEa4u'
WHERE Email = 'pavel@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = '$2a$10$xQjhCuKZMc2KFBFONnSEveljBChADpkMXIVnG4GC4YLEIKkc79m9.'
WHERE Email = 'svetlana@partner.ru';
GO

-- Проверка
SELECT Email, LEFT(PasswordHash, 20) AS HashPreview
FROM putintravel.Users
WHERE Email IN (
  'admin@putintravel.ru',
  'manager@putintravel.ru',
  'irina@putintravel.ru',
  'pavel@putintravel.ru',
  'svetlana@partner.ru'
);
GO

PRINT 'Пароли обновлены!';
PRINT 'Теперь можно войти с паролями:';
PRINT 'admin@putintravel.ru / admin123';
PRINT 'manager@putintravel.ru / manager123';
PRINT 'irina@putintravel.ru / customer123';
PRINT 'pavel@putintravel.ru / customer123';
PRINT 'svetlana@partner.ru / partner123';
GO

