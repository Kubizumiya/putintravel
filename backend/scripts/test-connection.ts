// Скрипт для тестирования подключения к разным экземплярам SQL Server
// @ts-nocheck
const sql = require('mssql');

const instances = [
  'localhost',
  'localhost\\JOPA',
  'localhost\\LOCALHOST1',
  'localhost\\MSSQLSERVER',
  '.\\JOPA',
  '.\\LOCALHOST1',
  '.\\MSSQLSERVER'
];

async function testConnection(server: string) {
  const config: any = {
    server,
    database: 'PutinTravelDB',
    options: {
      encrypt: false,
      trustServerCertificate: true,
      enableArithAbort: true
    },
    authentication: {
      type: 'default' // Windows Authentication
    },
    connectionTimeout: 5000,
    requestTimeout: 5000
  };

  try {
    console.log(`\n🔍 Пробую подключиться к: ${server}...`);
    const pool = await sql.connect(config);
    
    const result = await pool.request().query('SELECT @@VERSION as version');
    console.log(`✅ УСПЕХ! Подключение к ${server} работает!`);
    console.log(`   Версия: ${result.recordset[0].version.substring(0, 50)}...`);
    
    await pool.close();
    return true;
  } catch (err: any) {
    if (err.code === 'ESOCKET') {
      console.log(`❌ Не удалось подключиться (порт недоступен)`);
    } else if (err.code === 'ELOGIN') {
      console.log(`❌ Ошибка аутентификации`);
    } else if (err.code === 'ETIMEOUT') {
      console.log(`❌ Таймаут подключения`);
    } else {
      console.log(`❌ Ошибка: ${err.message}`);
    }
    return false;
  }
}

async function main() {
  console.log('🔍 Тестирование подключения к SQL Server...\n');
  console.log('Проверяю следующие экземпляры:');
  instances.forEach(inst => console.log(`  - ${inst}`));
  
  let found = false;
  
  for (const instance of instances) {
    const success = await testConnection(instance);
    if (success) {
      console.log(`\n✅ РАБОТАЮЩИЙ ЭКЗЕМПЛЯР НАЙДЕН: ${instance}`);
      console.log(`\n📝 Обновите backend/.env:`);
      console.log(`   SQL_SERVER=${instance}`);
      found = true;
      break;
    }
  }
  
  if (!found) {
    console.log('\n❌ Не удалось подключиться ни к одному экземпляру!');
    console.log('\n💡 Возможные причины:');
    console.log('   1. SQL Server не запущен');
    console.log('   2. Протокол TCP/IP не включен в SQL Server Configuration Manager');
    console.log('   3. База данных PutinTravelDB не создана');
    console.log('   4. Firewall блокирует подключение');
    console.log('\n📚 Инструкция: backend/ИСПРАВЛЕНИЕ_ПОДКЛЮЧЕНИЯ.md');
  }
  
  process.exit(found ? 0 : 1);
}

main().catch(console.error);
