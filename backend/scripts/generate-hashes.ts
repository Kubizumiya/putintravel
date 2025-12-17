// Скрипт для генерации хешей паролей для seed.sql
import { hashPassword } from '../src/utils/password';

async function generateHashes() {
  const passwords = {
    admin: 'admin123',
    manager: 'manager123',
    customer1: 'customer123',
    customer2: 'customer123',
    partner: 'partner123'
  };

  console.log('Генерирую хеши паролей...\n');
  
  const hashes: Record<string, string> = {};
  for (const [key, password] of Object.entries(passwords)) {
    hashes[key] = await hashPassword(password);
    console.log(`${key}: ${hashes[key]}`);
  }
  
  console.log('\n--- Пароли для входа ---');
  console.log('admin@putintravel.ru / admin123');
  console.log('manager@putintravel.ru / manager123');
  console.log('irina@putintravel.ru / customer123');
  console.log('pavel@putintravel.ru / customer123');
  console.log('svetlana@partner.ru / partner123');
  
  console.log('\n--- SQL для обновления seed.sql ---');
  console.log(`admin: ${hashes.admin}`);
  console.log(`manager: ${hashes.manager}`);
  console.log(`customer1: ${hashes.customer1}`);
  console.log(`customer2: ${hashes.customer2}`);
  console.log(`partner: ${hashes.partner}`);
}

generateHashes().catch(console.error);

