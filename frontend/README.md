# ПутинТревел – Frontend (React + Vite)

## Возможности
- Главная страница с героя-блоком, подборками и CTA.
- Каталог с фильтрами и модальным бронированием.
- Личный кабинет с авторизацией, регистрацией и историей заказов.
- Админ-панель (роли admin/manager) для управления турами и заказами.

## Стек
- React 18 + TypeScript + Vite.
- TailwindCSS, HeadlessUI, Heroicons.
- Axios + Zustand для состояния и работы с API.

## Запуск
```bash
cd frontend
npm install
npm run dev
```
Фронт обращается к backend на `http://localhost:4000` через прокси Vite.

## Переменные окружения
Создайте `.env` и задайте:
```
VITE_API_BASE_URL=/api
```

## Сборка и деплой
1. `npm run build` → папка `dist`.
2. Задеплойте на Netlify/GitHub Pages.
3. Настройте переменную `VITE_API_BASE_URL` на боевой URL сервера колледжа.

