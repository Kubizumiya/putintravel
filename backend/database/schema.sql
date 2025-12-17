CREATE DATABASE PutinTravelDB;
GO

USE PutinTravelDB;
GO

IF NOT EXISTS (SELECT * FROM sys.schemas WHERE name = 'putintravel')
    EXEC('CREATE SCHEMA putintravel');
GO

-- 1. Roles
CREATE TABLE putintravel.Roles (
    RoleId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    Name NVARCHAR(50) NOT NULL UNIQUE,
    Description NVARCHAR(255) NULL
);
GO

-- 2. Users
CREATE TABLE putintravel.Users (
    UserId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    RoleId UNIQUEIDENTIFIER NOT NULL,
    Email NVARCHAR(255) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    UpdatedAt DATETIME2 NULL,
    CONSTRAINT FK_Users_Roles FOREIGN KEY (RoleId) REFERENCES putintravel.Roles(RoleId)
);
GO

-- 3. UserProfiles
CREATE TABLE putintravel.UserProfiles (
    ProfileId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    UserId UNIQUEIDENTIFIER NOT NULL UNIQUE,
    FullName NVARCHAR(150) NOT NULL,
    Phone NVARCHAR(30) NOT NULL,
    PassportNumber NVARCHAR(30) NULL,
    Preferences NVARCHAR(500) NULL,
    AvatarUrl NVARCHAR(255) NULL,
    BirthDate DATE NULL,
    CONSTRAINT FK_UserProfiles_Users FOREIGN KEY (UserId) REFERENCES putintravel.Users(UserId)
);
GO

-- 4. Destinations
CREATE TABLE putintravel.Destinations (
    DestinationId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    Country NVARCHAR(80) NOT NULL,
    City NVARCHAR(80) NOT NULL,
    Description NVARCHAR(500) NULL,
    Climate NVARCHAR(50) NULL,
    BestSeason NVARCHAR(50) NULL
);
GO

-- 5. Hotels
CREATE TABLE putintravel.Hotels (
    HotelId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    DestinationId UNIQUEIDENTIFIER NOT NULL,
    Name NVARCHAR(120) NOT NULL,
    Address NVARCHAR(255) NULL,
    Rating DECIMAL(3,2) NULL,
    Amenities NVARCHAR(255) NULL,
    CONSTRAINT FK_Hotels_Destinations FOREIGN KEY (DestinationId) REFERENCES putintravel.Destinations(DestinationId)
);
GO

-- 6. TourPackages
CREATE TABLE putintravel.TourPackages (
    TourId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    DestinationId UNIQUEIDENTIFIER NOT NULL,
    HotelId UNIQUEIDENTIFIER NULL,
    Title NVARCHAR(150) NOT NULL,
    Description NVARCHAR(MAX) NOT NULL,
    BasePrice DECIMAL(10,2) NOT NULL,
    Currency NVARCHAR(10) NOT NULL DEFAULT 'RUB',
    DurationDays INT NOT NULL,
    AvailableFrom DATE NOT NULL,
    AvailableTo DATE NOT NULL,
    ImageUrl NVARCHAR(255) NULL,
    Status NVARCHAR(30) NOT NULL DEFAULT 'published',
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    UpdatedAt DATETIME2 NULL,
    CONSTRAINT FK_Tours_Destinations FOREIGN KEY (DestinationId) REFERENCES putintravel.Destinations(DestinationId),
    CONSTRAINT FK_Tours_Hotels FOREIGN KEY (HotelId) REFERENCES putintravel.Hotels(HotelId)
);
GO

-- 7. TourMedia
CREATE TABLE putintravel.TourMedia (
    MediaId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    TourId UNIQUEIDENTIFIER NOT NULL,
    MediaUrl NVARCHAR(255) NOT NULL,
    MediaType NVARCHAR(30) NOT NULL DEFAULT 'image',
    Caption NVARCHAR(150) NULL,
    SortOrder INT NOT NULL DEFAULT 0,
    CONSTRAINT FK_TourMedia_Tours FOREIGN KEY (TourId) REFERENCES putintravel.TourPackages(TourId)
);
GO

-- 8. Inventory
CREATE TABLE putintravel.Inventory (
    InventoryId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    TourId UNIQUEIDENTIFIER NOT NULL,
    DepartureDate DATE NOT NULL,
    SlotsTotal INT NOT NULL,
    SlotsAvailable INT NOT NULL,
    PriceOverride DECIMAL(10,2) NULL,
    CONSTRAINT FK_Inventory_Tours FOREIGN KEY (TourId) REFERENCES putintravel.TourPackages(TourId)
);
GO

-- 9. Orders
CREATE TABLE putintravel.Orders (
    OrderId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    UserId UNIQUEIDENTIFIER NOT NULL,
    ContactEmail NVARCHAR(255) NOT NULL,
    ContactPhone NVARCHAR(30) NOT NULL,
    TotalAmount DECIMAL(12,2) NOT NULL,
    Status NVARCHAR(30) NOT NULL DEFAULT 'pending',
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    UpdatedAt DATETIME2 NULL,
    Notes NVARCHAR(255) NULL,
    CONSTRAINT FK_Orders_Users FOREIGN KEY (UserId) REFERENCES putintravel.Users(UserId)
);
GO

-- 10. OrderItems
CREATE TABLE putintravel.OrderItems (
    OrderItemId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    OrderId UNIQUEIDENTIFIER NOT NULL,
    TourId UNIQUEIDENTIFIER NOT NULL,
    InventoryId UNIQUEIDENTIFIER NULL,
    Quantity INT NOT NULL DEFAULT 1,
    UnitPrice DECIMAL(10,2) NOT NULL,
    Subtotal AS (Quantity * UnitPrice) PERSISTED,
    CONSTRAINT FK_OrderItems_Orders FOREIGN KEY (OrderId) REFERENCES putintravel.Orders(OrderId),
    CONSTRAINT FK_OrderItems_Tours FOREIGN KEY (TourId) REFERENCES putintravel.TourPackages(TourId),
    CONSTRAINT FK_OrderItems_Inventory FOREIGN KEY (InventoryId) REFERENCES putintravel.Inventory(InventoryId)
);
GO

-- 11. Payments
CREATE TABLE putintravel.Payments (
    PaymentId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    OrderId UNIQUEIDENTIFIER NOT NULL UNIQUE,
    Method NVARCHAR(30) NOT NULL,
    Amount DECIMAL(12,2) NOT NULL,
    Status NVARCHAR(30) NOT NULL,
    TransactionReference NVARCHAR(100) NULL,
    PaidAt DATETIME2 NULL,
    CONSTRAINT FK_Payments_Orders FOREIGN KEY (OrderId) REFERENCES putintravel.Orders(OrderId)
);
GO

-- 12. Favorites
CREATE TABLE putintravel.Favorites (
    FavoriteId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    UserId UNIQUEIDENTIFIER NOT NULL,
    TourId UNIQUEIDENTIFIER NOT NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_Favorites_User_Tour UNIQUE (UserId, TourId),
    CONSTRAINT FK_Favorites_Users FOREIGN KEY (UserId) REFERENCES putintravel.Users(UserId),
    CONSTRAINT FK_Favorites_Tours FOREIGN KEY (TourId) REFERENCES putintravel.TourPackages(TourId)
);
GO

-- 13. Reviews
CREATE TABLE putintravel.Reviews (
    ReviewId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    TourId UNIQUEIDENTIFIER NOT NULL,
    UserId UNIQUEIDENTIFIER NOT NULL,
    Rating TINYINT NOT NULL CHECK (Rating BETWEEN 1 AND 5),
    Comment NVARCHAR(1000) NULL,
    PhotoUrl NVARCHAR(255) NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    IsApproved BIT NOT NULL DEFAULT 0,
    CONSTRAINT FK_Reviews_Tours FOREIGN KEY (TourId) REFERENCES putintravel.TourPackages(TourId),
    CONSTRAINT FK_Reviews_Users FOREIGN KEY (UserId) REFERENCES putintravel.Users(UserId)
);
GO

-- 14. Notifications
CREATE TABLE putintravel.Notifications (
    NotificationId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    UserId UNIQUEIDENTIFIER NOT NULL,
    Title NVARCHAR(120) NOT NULL,
    Message NVARCHAR(500) NOT NULL,
    Type NVARCHAR(30) NOT NULL DEFAULT 'system',
    IsRead BIT NOT NULL DEFAULT 0,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT FK_Notifications_Users FOREIGN KEY (UserId) REFERENCES putintravel.Users(UserId)
);
GO

-- 15. Articles (контент для блога/FAQ)
CREATE TABLE putintravel.Articles (
    ArticleId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    Title NVARCHAR(150) NOT NULL,
    Slug NVARCHAR(150) NOT NULL UNIQUE,
    Content NVARCHAR(MAX) NOT NULL,
    CoverImageUrl NVARCHAR(255) NULL,
    PublishedAt DATETIME2 NULL,
    AuthorId UNIQUEIDENTIFIER NULL,
    Status NVARCHAR(30) NOT NULL DEFAULT 'draft',
    CONSTRAINT FK_Articles_Users FOREIGN KEY (AuthorId) REFERENCES putintravel.Users(UserId)
);
GO

-- 16. SupportTickets (канал общения)
CREATE TABLE putintravel.SupportTickets (
    TicketId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    UserId UNIQUEIDENTIFIER NOT NULL,
    Subject NVARCHAR(150) NOT NULL,
    Description NVARCHAR(MAX) NOT NULL,
    Status NVARCHAR(30) NOT NULL DEFAULT 'open',
    Priority NVARCHAR(20) NOT NULL DEFAULT 'normal',
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    UpdatedAt DATETIME2 NULL,
    CONSTRAINT FK_SupportTickets_Users FOREIGN KEY (UserId) REFERENCES putintravel.Users(UserId)
);
GO

-- 17. TicketMessages
CREATE TABLE putintravel.TicketMessages (
    MessageId UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
    TicketId UNIQUEIDENTIFIER NOT NULL,
    SenderId UNIQUEIDENTIFIER NOT NULL,
    Body NVARCHAR(1000) NOT NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT FK_TicketMessages_Tickets FOREIGN KEY (TicketId) REFERENCES putintravel.SupportTickets(TicketId),
    CONSTRAINT FK_TicketMessages_Users FOREIGN KEY (SenderId) REFERENCES putintravel.Users(UserId)
);
GO

-- Seed roles
INSERT INTO putintravel.Roles (Name, Description)
VALUES ('guest','Неавторизованный'), ('customer','Покупатель'), ('admin','Администратор'), ('manager','Менеджер по продажам');
GO

