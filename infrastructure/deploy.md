# Деплой «ПутинТревел»

## 1. Локальная среда
1. SQL Server: выполнить скрипты `backend/database/schema.sql` и `seed.sql`.
2. Backend:
   ```bash
   cd backend
   cp env.example .env
   npm install
   npm run dev
   ```
3. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Приложение доступно на `http://localhost:5173`, API проксируется на `http://localhost:4000`.

## 2. Сервер колледжа
1. Подготовить Windows Server / Linux с Node.js 20+ и SQL Server (или доступ к существующей БД).
2. Создать базу из `schema.sql`, перенести тестовые данные (`seed.sql`) или выполнить `BACKUP/RESTORE`.
3. Настроить учётную запись БД (`putintravel_app`), включить SSL при необходимости.
4. Backend:
   - `npm install --production`
   - `npm run build`
   - Запустить через `pm2 start dist/index.js --name putintravel-api` (или NSSM/Windows Service).
   - Открыть порт 4000 или настроить IIS/NGINX reverse proxy.
5. Frontend:
   - `npm run build` → папка `dist`.
   - Деплой на Netlify/GitHub Pages/IIS. Установить `VITE_API_BASE_URL=https://<server-college>/api`.

## 3. CI/CD (опционально)
- Использовать GitHub Actions:
  - job `test` → `npm run lint && npm run test` для backend и frontend.
  - job `deploy` → автоматический `pm2 deploy` или публикация на Netlify через CLI.

## 4. Мониторинг
- Логи backend через `pm2 logs putintravel-api`.
- SQL Server Agent Jobs для резервного копирования БД.

