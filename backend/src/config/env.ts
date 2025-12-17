import dotenv from 'dotenv';
import path from 'path';

const envFile = path.resolve(process.cwd(), '.env');
dotenv.config({ path: envFile });

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
  sql: {
    server: process.env.SQL_SERVER ?? 'localhost',
    database: process.env.SQL_DB ?? 'PutinTravelDB',
    user: process.env.SQL_USER ?? '', // Пустое = Windows Authentication
    password: process.env.SQL_PASSWORD ?? '',
    encrypt: (process.env.SQL_ENCRYPT ?? 'false').toLowerCase() === 'true'
  },
  mediaUploadDir: process.env.MEDIA_UPLOAD_DIR ?? 'uploads'
};

