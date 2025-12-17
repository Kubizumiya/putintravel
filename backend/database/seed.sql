USE PutinTravelDB;
GO

-- Очистка таблиц для повторного запуска seed-скрипта
DELETE FROM putintravel.TicketMessages;
DELETE FROM putintravel.SupportTickets;
DELETE FROM putintravel.Notifications;
DELETE FROM putintravel.Favorites;
DELETE FROM putintravel.Reviews;
DELETE FROM putintravel.OrderItems;
DELETE FROM putintravel.Payments;
DELETE FROM putintravel.Orders;
DELETE FROM putintravel.Inventory;
DELETE FROM putintravel.TourMedia;
DELETE FROM putintravel.TourPackages;
DELETE FROM putintravel.Hotels;
DELETE FROM putintravel.Destinations;
DELETE FROM putintravel.Articles;
DELETE FROM putintravel.UserProfiles;
DELETE FROM putintravel.Users;
GO

-- Добавляем дополнительную роль, чтобы таблица Roles содержала ≥5 записей
IF NOT EXISTS (SELECT 1 FROM putintravel.Roles WHERE Name = 'partner')
BEGIN
    INSERT INTO putintravel.Roles (Name, Description) VALUES ('partner', N'Партнёрские агентства');
END
GO

DECLARE @roleCustomer UNIQUEIDENTIFIER = (SELECT TOP 1 RoleId FROM putintravel.Roles WHERE Name = 'customer');
DECLARE @roleAdmin UNIQUEIDENTIFIER = (SELECT TOP 1 RoleId FROM putintravel.Roles WHERE Name = 'admin');
DECLARE @roleManager UNIQUEIDENTIFIER = (SELECT TOP 1 RoleId FROM putintravel.Roles WHERE Name = 'manager');
DECLARE @rolePartner UNIQUEIDENTIFIER = (SELECT TOP 1 RoleId FROM putintravel.Roles WHERE Name = 'partner');

-- Users (5 записей)
DECLARE @adminId UNIQUEIDENTIFIER = NEWID();
DECLARE @managerId UNIQUEIDENTIFIER = NEWID();
DECLARE @userIrina UNIQUEIDENTIFIER = NEWID();
DECLARE @userPavel UNIQUEIDENTIFIER = NEWID();
DECLARE @userSvetlana UNIQUEIDENTIFIER = NEWID();

-- Пароли хранятся без хеширования (для учебного проекта)
INSERT INTO putintravel.Users (UserId, RoleId, Email, PasswordHash)
VALUES
(@adminId, @roleAdmin, 'admin@putintravel.ru', 'admin123'),
(@managerId, @roleManager, 'manager@putintravel.ru', 'manager123'),
(@userIrina, @roleCustomer, 'irina@putintravel.ru', 'customer123'),
(@userPavel, @roleCustomer, 'pavel@putintravel.ru', 'customer123'),
(@userSvetlana, @rolePartner, 'svetlana@partner.ru', 'partner123');

INSERT INTO putintravel.UserProfiles (UserId, FullName, Phone, Preferences, AvatarUrl)
VALUES
(@adminId, N'Жуков Александр', '+7 (901) 000-00-00', N'Горнолыжные туры', N'https://cdn.putintravel.ru/avatars/admin.jpg'),
(@managerId, N'Харинов Михаил', '+7 (901) 111-11-11', N'Экспедиции и треккинг', N'https://cdn.putintravel.ru/avatars/manager.jpg'),
(@userIrina, N'Ирина Савельева', '+7 (912) 222-33-44', N'Семейный отдых у моря', N'https://cdn.putintravel.ru/avatars/irina.jpg'),
(@userPavel, N'Павел Гончаров', '+7 (913) 555-66-77', N'Патриотический туризм, круизы', N'https://cdn.putintravel.ru/avatars/pavel.jpg'),
(@userSvetlana, N'Светлана Лисичкина', '+7 (914) 888-99-00', N'Корпоративные поездки', N'https://cdn.putintravel.ru/avatars/svetlana.jpg');

-- Destinations (5 записей)
DECLARE @sochi UNIQUEIDENTIFIER = NEWID();
DECLARE @altai UNIQUEIDENTIFIER = NEWID();
DECLARE @dubai UNIQUEIDENTIFIER = NEWID();
DECLARE @kazan UNIQUEIDENTIFIER = NEWID();
DECLARE @baikal UNIQUEIDENTIFIER = NEWID();

INSERT INTO putintravel.Destinations (DestinationId, Country, City, Description, Climate, BestSeason)
VALUES
(@sochi, N'Россия', N'Сочи', N'Курорт на Черном море', N'Субтропики', N'май-сентябрь'),
(@altai, N'Россия', N'Алтай', N'Горный край, трекинг', N'Умеренно-континентальный', N'июнь-сентябрь'),
(@dubai, N'ОАЭ', N'Дубай', N'Премиальные путёвки', N'Жаркий пустынный', N'октябрь-апрель'),
(@kazan, N'Россия', N'Казань', N'Город контрастов и гастрономии', N'Умеренно-континентальный', N'апрель-октябрь'),
(@baikal, N'Россия', N'Байкал', N'Экологический туризм и зимние экспедиции', N'Континентальный', N'июнь-февраль');

-- Hotels (5 записей)
DECLARE @sochiHotel UNIQUEIDENTIFIER = NEWID();
DECLARE @altaiHotel UNIQUEIDENTIFIER = NEWID();
DECLARE @dubaiHotel UNIQUEIDENTIFIER = NEWID();
DECLARE @kazanHotel UNIQUEIDENTIFIER = NEWID();
DECLARE @baikalHotel UNIQUEIDENTIFIER = NEWID();

INSERT INTO putintravel.Hotels (HotelId, DestinationId, Name, Address, Rating, Amenities)
VALUES
(@sochiHotel, @sochi, N'Riviera Grand', N'ул. Приморская, 10', 4.5, N'Бассейн, SPA, частный пляж'),
(@altaiHotel, @altai, N'Altai Peaks Lodge', N'с. Чемал, ул. Горная, 7', 4.2, N'Рафтинг, экскурсии, баня'),
(@dubaiHotel, @dubai, N'Dubai Royal Palm', N'Sheikh Zayed Rd', 4.8, N'All inclusive, private beach'),
(@kazanHotel, @kazan, N'Kazan Heritage', N'ул. Баумана, 32', 4.6, N'Ресторан татарской кухни, SPA'),
(@baikalHotel, @baikal, N'Baikal Aurora', N'пос. Листвянка, ул. Ангара, 9', 4.4, N'Сауна, катание на собачьих упряжках');

-- TourPackages (5 записей, с изображениями)
DECLARE @tourSochi UNIQUEIDENTIFIER = NEWID();
DECLARE @tourAltai UNIQUEIDENTIFIER = NEWID();
DECLARE @tourDubai UNIQUEIDENTIFIER = NEWID();
DECLARE @tourKazan UNIQUEIDENTIFIER = NEWID();
DECLARE @tourBaikal UNIQUEIDENTIFIER = NEWID();

INSERT INTO putintravel.TourPackages (TourId, DestinationId, HotelId, Title, Description, BasePrice, Currency, DurationDays, AvailableFrom, AvailableTo, ImageUrl, Status)
VALUES
(@tourSochi, @sochi, @sochiHotel, N'Сочи Premium Relax', N'7 дней отдыха на побережье с экскурсией в Красную Поляну', 85000, 'RUB', 7, '2025-05-01', '2025-09-30', N'/images/Сочи Premium Relax.jpg', 'published'),
(@tourAltai, @altai, @altaiHotel, N'Алтай Discover', N'Трекинг, рафтинг и этнотуры с проживанием в глемпинге', 92000, 'RUB', 10, '2025-06-10', '2025-09-15', N'/images/Алтай Discover.jpg', 'published'),
(@tourDubai, @dubai, @dubaiHotel, N'Дубай Luxury Escape', N'Премиальный all inclusive + VIP-шопинг', 210000, 'RUB', 6, '2025-10-01', '2026-04-30', N'/images/Дубай Luxury Escape.jpg', 'published'),
(@tourKazan, @kazan, @kazanHotel, N'Казань Гурме', N'Гастрономический и культурный тур, мастер-классы по чак-чаку', 64000, 'RUB', 5, '2025-03-01', '2025-12-20', N'/images/Казань Гурме.jpg', 'published'),
(@tourBaikal, @baikal, @baikalHotel, N'Байкал Ice Quest', N'Зимние экспедиции по льду Байкала и фототуры', 115000, 'RUB', 8, '2025-01-15', '2025-03-20', N'/images/Байкал Ice Quest.jpg', 'published');

-- TourMedia (≥5 записей, фактически 10)
INSERT INTO putintravel.TourMedia (TourId, MediaUrl, Caption)
VALUES
(@tourSochi, N'https://cdn.putintravel.ru/tours/sochi-1.jpg', N'Вид на побережье'),
(@tourSochi, N'https://cdn.putintravel.ru/tours/sochi-2.jpg', N'Инфинити-бассейн'),
(@tourAltai, N'https://cdn.putintravel.ru/tours/altai-1.jpg', N'Каньон Чулышман'),
(@tourAltai, N'https://cdn.putintravel.ru/tours/altai-2.jpg', N'Глемпинг у реки'),
(@tourDubai, N'https://cdn.putintravel.ru/tours/dubai-1.jpg', N'Закат над небоскрёбами'),
(@tourDubai, N'https://cdn.putintravel.ru/tours/dubai-2.jpg', N'Пустынное сафари'),
(@tourKazan, N'https://cdn.putintravel.ru/tours/kazan-1.jpg', N'Кремль ночью'),
(@tourKazan, N'https://cdn.putintravel.ru/tours/kazan-2.jpg', N'Гастротур'),
(@tourBaikal, N'https://cdn.putintravel.ru/tours/baikal-1.jpg', N'Лёд Байкала'),
(@tourBaikal, N'https://cdn.putintravel.ru/tours/baikal-2.jpg', N'Снегоходы');

-- Inventory (≥5 записей, фактически 7)
INSERT INTO putintravel.Inventory (InventoryId, TourId, DepartureDate, SlotsTotal, SlotsAvailable, PriceOverride)
VALUES
(NEWID(), @tourSochi, '2025-06-15', 20, 18, NULL),
(NEWID(), @tourSochi, '2025-07-20', 20, 15, 88000),
(NEWID(), @tourAltai, '2025-07-05', 15, 12, 95000),
(NEWID(), @tourDubai, '2025-11-10', 10, 10, 215000),
(NEWID(), @tourKazan, '2025-04-12', 25, 20, NULL),
(NEWID(), @tourKazan, '2025-09-18', 25, 23, 66000),
(NEWID(), @tourBaikal, '2025-02-02', 12, 9, 118000);

-- Orders (5 записей)
DECLARE @order1 UNIQUEIDENTIFIER = NEWID();
DECLARE @order2 UNIQUEIDENTIFIER = NEWID();
DECLARE @order3 UNIQUEIDENTIFIER = NEWID();
DECLARE @order4 UNIQUEIDENTIFIER = NEWID();
DECLARE @order5 UNIQUEIDENTIFIER = NEWID();

INSERT INTO putintravel.Orders (OrderId, UserId, ContactEmail, ContactPhone, TotalAmount, Status, Notes)
VALUES
(@order1, @userIrina, 'irina@putintravel.ru', '+7 (912) 222-33-44', 170000, 'confirmed', N'Нужен детский стул'),
(@order2, @userPavel, 'pavel@putintravel.ru', '+7 (913) 555-66-77', 92000, 'pending', N'Ожидает подтверждения'),
(@order3, @userSvetlana, 'svetlana@partner.ru', '+7 (914) 888-99-00', 210000, 'confirmed', N'Корпоративная поездка'),
(@order4, @userIrina, 'irina@putintravel.ru', '+7 (912) 222-33-44', 64000, 'cancelled', N'Перенос даты'),
(@order5, @userPavel, 'pavel@putintravel.ru', '+7 (913) 555-66-77', 115000, 'pending', N'Требуется бронь авиабилета');

-- OrderItems (≥5 записей, фактически 6)
INSERT INTO putintravel.OrderItems (OrderId, TourId, Quantity, UnitPrice)
VALUES
(@order1, @tourSochi, 2, 85000),
(@order2, @tourAltai, 1, 92000),
(@order3, @tourDubai, 1, 210000),
(@order4, @tourKazan, 1, 64000),
(@order5, @tourBaikal, 1, 115000),
(@order5, @tourKazan, 1, 64000);

-- Payments (5 записей)
INSERT INTO putintravel.Payments (OrderId, Method, Amount, Status, TransactionReference, PaidAt)
VALUES
(@order1, 'card', 170000, 'paid', 'PT-2025-0001', SYSDATETIME()),
(@order2, 'card', 92000, 'pending', 'PT-2025-0002', NULL),
(@order3, 'bank', 210000, 'paid', 'PT-2025-0003', SYSDATETIME()),
(@order4, 'card', 64000, 'refunded', 'PT-2025-0004', SYSDATETIME()),
(@order5, 'card', 115000, 'pending', 'PT-2025-0005', NULL);

-- Favorites (5 записей)
INSERT INTO putintravel.Favorites (FavoriteId, UserId, TourId)
VALUES
(NEWID(), @userIrina, @tourSochi),
(NEWID(), @userIrina, @tourDubai),
(NEWID(), @userPavel, @tourAltai),
(NEWID(), @userPavel, @tourBaikal),
(NEWID(), @userSvetlana, @tourKazan);

-- Reviews (5 записей)
INSERT INTO putintravel.Reviews (TourId, UserId, Rating, Comment, PhotoUrl, IsApproved)
VALUES
(@tourSochi, @userIrina, 5, N'Дети в восторге, аниматоры прекрасные!', N'https://cdn.putintravel.ru/reviews/sochi.jpg', 1),
(@tourAltai, @userPavel, 4, N'Великолепные виды, но тяжёлые переходы.', N'https://cdn.putintravel.ru/reviews/altai.jpg', 1),
(@tourDubai, @userSvetlana, 5, N'Корпоратив прошёл идеально, отдельное спасибо гиду.', N'https://cdn.putintravel.ru/reviews/dubai.jpg', 1),
(@tourKazan, @userIrina, 5, N'Самая вкусная экскурсия в жизни!', N'https://cdn.putintravel.ru/reviews/kazan.jpg', 1),
(@tourBaikal, @userPavel, 5, N'Лёд Байкала завораживает, обязательно вернусь.', N'https://cdn.putintravel.ru/reviews/baikal.jpg', 0);

-- Notifications (5 записей)
INSERT INTO putintravel.Notifications (NotificationId, UserId, Title, Message, Type, IsRead)
VALUES
(NEWID(), @userIrina, N'Подтверждение заказа', N'Ваш заказ №1 подтверждён.', 'system', 1),
(NEWID(), @userPavel, N'Оплата ожидает подтверждения', N'Ожидаем поступления средств.', 'system', 0),
(NEWID(), @userSvetlana, N'Назначен менеджер', N'С вами свяжется Михаил по корпоративному туру.', 'system', 0),
(NEWID(), @userIrina, N'Скидка 10%', N'Для вас доступна скидка на туры в Казань.', 'promo', 0),
(NEWID(), @userPavel, N'Отзыв опубликован', N'Спасибо за отзыв об Алтае!', 'system', 1);

-- Articles (5 записей)
INSERT INTO putintravel.Articles (ArticleId, Title, Slug, Content, CoverImageUrl, PublishedAt, AuthorId, Status)
VALUES
(NEWID(), N'Как выбрать путёвку мечты', 'how-to-choose-tour', N'Гайд по выбору тура', N'https://cdn.putintravel.ru/articles/guide.jpg', SYSDATETIME(), @adminId, 'published'),
(NEWID(), N'Алтай: маршрут выходного дня', 'altai-weekend', N'Подробный маршрут для новичков', N'https://cdn.putintravel.ru/articles/altai.jpg', SYSDATETIME(), @managerId, 'published'),
(NEWID(), N'10 причин поехать в Казань', 'kazan-10-reasons', N'Гастрономический рай и древняя история', N'https://cdn.putintravel.ru/articles/kazan.jpg', SYSDATETIME(), @adminId, 'published'),
(NEWID(), N'Корпоративы в Дубае', 'dubai-corp', N'Как организовать выезд для команды', N'https://cdn.putintravel.ru/articles/dubai.jpg', NULL, @managerId, 'draft'),
(NEWID(), N'Зимний Байкал', 'winter-baikal', N'Что взять с собой и где кататься', N'https://cdn.putintravel.ru/articles/baikal.jpg', SYSDATETIME(), @adminId, 'published');

-- SupportTickets (5 записей)
DECLARE @ticket1 UNIQUEIDENTIFIER = NEWID();
DECLARE @ticket2 UNIQUEIDENTIFIER = NEWID();
DECLARE @ticket3 UNIQUEIDENTIFIER = NEWID();
DECLARE @ticket4 UNIQUEIDENTIFIER = NEWID();
DECLARE @ticket5 UNIQUEIDENTIFIER = NEWID();

INSERT INTO putintravel.SupportTickets (TicketId, UserId, Subject, Description, Status, Priority)
VALUES
(@ticket1, @userIrina, N'Изменить дату вылета', N'Нужно перенести тур в Сочи на июль.', 'open', 'high'),
(@ticket2, @userPavel, N'Добавить питание', N'Хочу включить питание в Алтае.', 'open', 'normal'),
(@ticket3, @userSvetlana, N'Счёт на юр лицо', N'Нужны документы для оплаты корпоратива.', 'pending', 'high'),
(@ticket4, @userIrina, N'Возврат по Казани', N'Заказ отменён, ожидаю возврата.', 'closed', 'normal'),
(@ticket5, @userPavel, N'Вопрос по страховке', N'Как оформить расширенную страховку?', 'open', 'low');

-- TicketMessages (5 записей)
INSERT INTO putintravel.TicketMessages (MessageId, TicketId, SenderId, Body)
VALUES
(NEWID(), @ticket1, @userIrina, N'Прошу перенести на 20 июля.'),
(NEWID(), @ticket1, @managerId, N'Принято, уточняем наличие.'),
(NEWID(), @ticket3, @userSvetlana, N'Жду счёт до конца дня.'),
(NEWID(), @ticket3, @managerId, N'Отправил PDF на почту.'),
(NEWID(), @ticket4, @managerId, N'Средства вернули, проверьте счёт.');

GO
