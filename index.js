require('dotenv').config();

console.log('\n' + '='.repeat(50));
console.log('='.repeat(50));

console.log('\nИНФОРМАЦИЯ О ПОЛЬЗОВАТЕЛЕ:');
console.log(`Имя: ${process.env.NAME || 'Не указано'}`);
console.log(`Фамилия: ${process.env.SURNAME || 'Не указана'}`);
console.log(`Группа: ${process.env.GROUP || 'Не указана'}`);
console.log(`Номер по списку: ${process.env.LIST_NUMBER || 'Не указан'}`);
console.log(`Режим доступа: ${process.env.MODE || 'Не указан'}`);

const osModule = require('./os/index');

console.log('\n' + '='.repeat(50));
console.log('ТЕСТИРОВАНИЕ OS МОДУЛЯ');
console.log('='.repeat(50));

osModule.getOSInfo();
osModule.checkFreeMemory();
osModule.getOSInfoWithAccessCheck();