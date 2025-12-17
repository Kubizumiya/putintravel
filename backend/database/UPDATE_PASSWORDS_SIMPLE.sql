-- Скрипт для обновления паролей на простые (без хешей)
-- Выполните этот скрипт в SSMS

USE PutinTravelDB;
GO

-- Обновляем пароли на простые (без хеширования)
UPDATE putintravel.Users
SET PasswordHash = 'admin123'
WHERE Email = 'admin@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = 'manager123'
WHERE Email = 'manager@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = 'customer123'
WHERE Email = 'irina@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = 'customer123'
WHERE Email = 'pavel@putintravel.ru';
GO

UPDATE putintravel.Users
SET PasswordHash = 'partner123'
WHERE Email = 'svetlana@partner.ru';
GO

-- Обновляем изображения туров
UPDATE putintravel.TourPackages
SET ImageUrl = '/images/Сочи Premium Relax.jpg'
WHERE Title = N'Сочи Premium Relax';
GO

UPDATE putintravel.TourPackages
SET ImageUrl = '/images/Алтай Discover.jpg'
WHERE Title = N'Алтай Discover';
GO

UPDATE putintravel.TourPackages
SET ImageUrl = '/images/Дубай Luxury Escape.jpg'
WHERE Title = N'Дубай Luxury Escape';
GO

UPDATE putintravel.TourPackages
SET ImageUrl = '/images/Казань Гурме.jpg'
WHERE Title = N'Казань Гурме';
GO

UPDATE putintravel.TourPackages
SET ImageUrl = '/images/Байкал Ice Quest.jpg'
WHERE Title = N'Байкал Ice Quest';
GO

-- Проверка
SELECT Email, PasswordHash
FROM putintravel.Users
WHERE Email IN (
  'admin@putintravel.ru',
  'manager@putintravel.ru',
  'irina@putintravel.ru',
  'pavel@putintravel.ru',
  'svetlana@partner.ru'
);
GO

SELECT Title, ImageUrl
FROM putintravel.TourPackages;
GO

PRINT 'Пароли и изображения обновлены!';
PRINT 'Теперь можно войти с паролями:';
PRINT 'admin@putintravel.ru / admin123';
PRINT 'manager@putintravel.ru / manager123';
PRINT 'irina@putintravel.ru / customer123';
PRINT 'pavel@putintravel.ru / customer123';
PRINT 'svetlana@partner.ru / partner123';
GO

