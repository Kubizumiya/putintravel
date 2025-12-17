# ПутинТревел – Backend (Node.js + SQL Server)

## Технологии
- Node.js 20+, TypeScript, Express.
- SQL Server 2019 (локально + сервер колледжа).
- JWT, multer (для загрузки изображений), express-validator.

## Запуск локально
1. Создайте `.env` (скопируйте `env.example`).
2. Убедитесь, что в `.env` указано: `SQL_SERVER=localhost` (не имя компьютера!).
3. Выполните `npm install --legacy-peer-deps`.
4. Запустите SQL Server и выполните `database/schema.sql` в SSMS (подключившись к `localhost`).
5. Выполните `npm run update-seed` для генерации хешей паролей.
6. Выполните `database/seed.sql` в SSMS.
7. `npm run dev` – локальный сервер на `http://localhost:4000`.

**Подробная инструкция:** `НАСТРОЙКА.md`

## Основные маршруты
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`.
- `GET /api/tours` (с фильтрами), `GET /api/tours/:id`.
- `POST /api/orders` (авторизованные пользователи), `GET /api/orders`.
- `POST/PUT/DELETE /api/admin/tours` (роли admin/manager).
- `GET /api/admin/orders`, `PATCH /api/admin/orders/:id/status`.

## Развёртывание на сервере колледжа
1. Собрать: `npm run build`.
2. Скопировать `dist`, `package.json`, `.env` на сервер.
3. Установить зависимости `npm install --production`.
4. Настроить службу (PM2/ NSSM) и указать строку подключения к серверной БД.

