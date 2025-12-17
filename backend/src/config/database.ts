import sql, { ConnectionPool } from 'mssql';
import { env } from './env';

let pool: ConnectionPool | null = null;

export const getDbPool = async (): Promise<ConnectionPool> => {
  if (pool) return pool;

  // Для Windows Authentication не передаем user/password
  const useWindowsAuth = !env.sql.user || env.sql.user.trim() === '';
  
  // Определяем, нужно ли использовать именованный экземпляр
  const serverName = env.sql.server;
  const hasInstance = serverName.includes('\\');
  
  const config: any = {
    server: serverName,
    database: env.sql.database,
    options: {
      encrypt: env.sql.encrypt,
      trustServerCertificate: !env.sql.encrypt,
      enableArithAbort: true
    },
    connectionTimeout: 30000,
    requestTimeout: 30000
  };

  // Для именованных экземпляров указываем instanceName отдельно
  if (hasInstance) {
    const parts = serverName.split('\\');
    config.server = parts[0];
    config.options.instanceName = parts[1];
  }

  if (useWindowsAuth) {
    // Windows Authentication - не передаём user/password
    config.options.trustedConnection = true;
  } else {
    // SQL Server Authentication - передаём user и password
    config.user = env.sql.user;
    config.password = env.sql.password;
  }

  try {
    pool = await sql.connect(config);
    console.log('✅ Подключение к базе данных установлено');
  } catch (err: any) {
    console.error('❌ Ошибка подключения к БД:', err);
    throw err;
  }

  pool.on('error', (err: any) => {
    console.error('SQL pool error', err);
    pool = null;
  });

  return pool;
};

export const closeDbPool = async (): Promise<void> => {
  if (pool) {
    await pool.close();
    pool = null;
  }
};

