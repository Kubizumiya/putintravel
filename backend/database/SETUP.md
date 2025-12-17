# Инструкция по настройке базы данных

## ⚠️ ВАЖНО: Сначала настройте подключение!

**Выполните инструкцию из `backend/НАСТРОЙКА.md`** - там всё пошагово описано.

Кратко:
1. Откройте `backend/database/НАСТРОЙКА_ПОДКЛЮЧЕНИЯ.sql` в SSMS
2. Выполните скрипт (F5)
3. **Перезапустите SQL Server**
4. Обновите `backend/.env` (должны быть `SQL_USER=putintravel_app` и `SQL_PASSWORD=PutinTravel2024!`)

## 2. Создание базы данных

1. Откройте `backend/database/schema.sql` в SSMS
2. Выполните весь скрипт (F5)
3. Проверьте, что база `PutinTravelDB` создана и содержит все таблицы

## 3. Генерация хешей паролей

**ВАЖНО:** Перед заполнением данными нужно сгенерировать реальные хеши паролей!

1. Установите зависимости backend:
   ```powershell
   cd backend
   npm install
   ```

2. Запустите скрипт генерации хешей:
   ```powershell
   npm run generate-hashes
   ```
   или
   ```powershell
   npx tsx scripts/generate-hashes.ts
   ```

3. Скопируйте сгенерированные хеши и обновите `seed.sql` (строки 44-48)

## 4. Заполнение тестовыми данными

1. Откройте `backend/database/seed.sql` в SSMS
2. **ВАЖНО:** Убедитесь, что в строках 44-48 указаны реальные хеши паролей (не `HASHED_...`)
3. Выполните весь скрипт (F5)
4. Проверьте, что данные добавлены:
   ```sql
   SELECT COUNT(*) FROM putintravel.Users;
   SELECT COUNT(*) FROM putintravel.TourPackages;
   ```

## 5. Тестовые аккаунты для входа

После выполнения seed.sql используйте:

| Email | Пароль | Роль |
|-------|--------|------|
| admin@putintravel.ru | admin123 | Администратор |
| manager@putintravel.ru | manager123 | Менеджер |
| irina@putintravel.ru | customer123 | Клиент |
| pavel@putintravel.ru | customer123 | Клиент |
| svetlana@partner.ru | partner123 | Партнёр |

## 6. Проверка подключения

1. Убедитесь, что файл `backend/.env` создан и заполнен
2. Запустите backend:
   ```powershell
   cd backend
   npm run dev
   ```
3. Если видите сообщение "ПутинТревел API запущен на порту 4000" - подключение работает!

## Устранение проблем

### Ошибка "Login failed for user"
- Проверьте правильность логина/пароля в `.env`
- Убедитесь, что SQL Server настроен на смешанную аутентификацию (SQL + Windows)

### Ошибка "Cannot connect to server"
- Проверьте, что SQL Server запущен
- Убедитесь, что порт 1433 открыт
- Попробуйте использовать `localhost\SQLEXPRESS` если установлен Express

### Ошибка "Database does not exist"
- Выполните `schema.sql` сначала
- Проверьте имя базы в `.env` (должно быть `PutinTravelDB`)

