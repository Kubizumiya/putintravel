# ПутинТревел

Веб-приложение для бронирования туров.

## Технологии

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Zustand (state management)
- Axios

### Backend
- Node.js
- Express.js
- TypeScript
- SQL Server
- JWT Authentication

## Установка

### Backend

```bash
cd backend
npm install
```

Создайте файл `.env` на основе `env.example` и настройте подключение к базе данных.

### Frontend

```bash
cd frontend
npm install
```

## Запуск

### Разработка

Используйте скрипт `start-dev.bat` для одновременного запуска frontend и backend:

```bash
.\start-dev.bat
```

Или запустите отдельно:

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

## Сборка для продакшена

**Frontend:**
```bash
cd frontend
npm run build
```

Собранные файлы будут в папке `frontend/dist/`

**Backend:**
```bash
cd backend
npm run build
```

## Деплой

См. файл `ИНСТРУКЦИЯ_ДЕПЛОЙ.md` для подробных инструкций по деплою на Netlify.

## Структура проекта

```
ПутинТревел/
├── frontend/          # React приложение
├── backend/           # Express API
├── database/          # SQL скрипты
└── docs/              # Документация
```

## Лицензия

MIT
