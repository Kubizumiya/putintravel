import http from 'http';
import { createApp } from './app';
import { env } from './config/env';
import { closeDbPool, getDbPool } from './config/database';

const app = createApp();
const server = http.createServer(app);

// Проверяем подключение к БД при старте
async function startServer() {
  try {
    // Пробуем подключиться к БД
    await getDbPool();
    console.log('✅ Подключение к базе данных установлено');
  } catch (err) {
    console.error('❌ ОШИБКА: Не удалось подключиться к базе данных!');
    console.error('Проверьте:');
    console.error('1. SQL Server запущен?');
    console.error('2. База данных PutinTravelDB создана? (выполните schema.sql)');
    console.error('3. Правильные настройки в .env файле?');
    console.error('\nДетали ошибки:', err);
    process.exit(1);
  }

  server.listen(env.port, () => {
    console.log(`🚀 ПутинТревел API запущен на http://localhost:${env.port}`);
    console.log(`📡 API доступен по адресу: http://localhost:${env.port}/api`);
  });
}

startServer();

const gracefulShutdown = async () => {
  console.log('Отключение сервера...');
  server.close(async () => {
    await closeDbPool();
    process.exit(0);
  });
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

