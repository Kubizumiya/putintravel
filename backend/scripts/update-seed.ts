// Скрипт для автоматического обновления seed.sql с реальными хешами паролей
import * as fs from 'fs';
import * as path from 'path';
import { hashPassword } from '../src/utils/password';

async function updateSeed() {
  const seedPath = path.join(__dirname, '../database/seed.sql');
  let seedContent = fs.readFileSync(seedPath, 'utf-8');

  // Генерируем хеши
  const hashes = {
    admin: await hashPassword('admin123'),
    manager: await hashPassword('manager123'),
    customer1: await hashPassword('customer123'),
    customer2: await hashPassword('customer123'),
    partner: await hashPassword('partner123')
  };

  // Заменяем плейсхолдеры на реальные хеши
  seedContent = seedContent.replace(
    /'HASHED_ADMIN_PASSWORD'/g,
    `'${hashes.admin}'`
  );
  seedContent = seedContent.replace(
    /'HASHED_MANAGER_PASSWORD'/g,
    `'${hashes.manager}'`
  );
  seedContent = seedContent.replace(
    /'HASHED_CUSTOMER_A'/g,
    `'${hashes.customer1}'`
  );
  seedContent = seedContent.replace(
    /'HASHED_CUSTOMER_B'/g,
    `'${hashes.customer2}'`
  );
  seedContent = seedContent.replace(
    /'HASHED_PARTNER'/g,
    `'${hashes.partner}'`
  );

  // Сохраняем обновленный файл
  fs.writeFileSync(seedPath, seedContent, 'utf-8');

  console.log('✅ seed.sql успешно обновлен с реальными хешами паролей!');
  console.log('\n--- Пароли для входа ---');
  console.log('admin@putintravel.ru / admin123');
  console.log('manager@putintravel.ru / manager123');
  console.log('irina@putintravel.ru / customer123');
  console.log('pavel@putintravel.ru / customer123');
  console.log('svetlana@partner.ru / partner123');
}

updateSeed().catch(console.error);

