# SQL Server – ПутинТревел

1. Установите SQL Server + SQL Server Management Studio (SSMS).
2. Выполните `schema.sql`, затем `seed.sql` (через SSMS или `sqlcmd`).
3. Создайте локального пользователя/логин с правами на БД `PutinTravelDB`.
4. Сохраните строку подключения в `.env` backend:
```
SQL_SERVER=localhost
SQL_DB=PutinTravelDB
SQL_USER=putintravel_app
SQL_PASSWORD=StrongPassword123
SQL_ENCRYPT=false
```
5. Для сервера колледжа обновите `SQL_SERVER`, `SQL_USER`, `SQL_PASSWORD` согласно данным администратора.

> Для развёртывания на сервере колледжа используйте `BACKUP DATABASE` / `RESTORE` или скрипты `schema.sql` + `seed.sql`.

