# 🚀 Быстрая инструкция: Загрузка на Netlify

## 📦 1. Собрать Frontend

```powershell
cd frontend
npm install
npm run build
```

Появится папка `frontend/dist/` - это готовые файлы.

---

## 📤 2. Загрузить на Netlify

1. Зайдите на https://app.netlify.com
2. **Add new site** → **Deploy manually**
3. Перетащите папку `frontend/dist/` в окно
4. Готово! Сайт будет доступен по адресу `ваш-сайт.netlify.app`

---

## 🌐 3. Подключить локальный Backend

### Установить localtunnel (работает в России):
```powershell
npm install -g localtunnel
```

### Запустить Backend и туннель:

**Терминал 1:**
```powershell
cd backend
npm run dev
```

**Терминал 2:**
```powershell
lt --port 4000
```

Скопируйте URL (например: `https://random-name.loca.lt`)

### Настроить Netlify:

1. **Site settings** → **Environment variables**
2. Добавьте: `VITE_API_BASE_URL` = `https://ваш-url.loca.lt/api`
3. **Deploys** → **Trigger deploy**

---

## ✅ Готово!

Теперь сайт на Netlify работает с вашим локальным Backend!

**Важно:** localtunnel должен быть запущен, пока вы тестируете.

---

Подробная инструкция: `ИНСТРУКЦИЯ_ДЕПЛОЙ.md`
