// Скрипт для генерации хешей паролей для seed.sql
const bcrypt = require('bcryptjs');

async function generateHashes() {
  const passwords = {
    admin: 'admin123',
    manager: 'manager123',
    customer1: 'customer123',
    customer2: 'customer123',
    partner: 'partner123'
  };

  console.log('Генерирую хеши паролей...\n');
  
  for (const [key, password] of Object.entries(passwords)) {
    const hash = await bcrypt.hash(password, 10);
    console.log(`${key}: ${hash}`);
  }
  
  console.log('\n--- Пароли для входа ---');
  console.log('admin@putintravel.ru / admin123');
  console.log('manager@putintravel.ru / manager123');
  console.log('irina@putintravel.ru / customer123');
  console.log('pavel@putintravel.ru / customer123');
  console.log('svetlana@partner.ru / partner123');
}

generateHashes().catch(console.error);

