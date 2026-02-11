const os = require('os');
require('dotenv').config();

function getOSInfo() {
    console.log('\nИНФОРМАЦИЯ ОБ ОС');
    console.log(`Платформа: ${os.platform()}`);
    console.log(`Свободная память: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
    console.log(`Домашняя директория: ${os.homedir()}`);
    console.log(`Имя компьютера: ${os.hostname()}`);
    
    console.log('   🌐 Сетевые интерфейсы:');
    const nets = os.networkInterfaces();
    for (const name in nets) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                console.log(`      - ${name}: ${net.address}`);
            }
        }
    }
}

function checkFreeMemory() {
    console.log('\nПРОВЕРКА ПАМЯТИ');
    const freeGB = os.freemem() / 1024 / 1024 / 1024;
    console.log(`Свободно: ${freeGB.toFixed(2)} GB`);
    console.log(`Больше 4GB: ${freeGB > 4 ? 'Да' : 'Нет'}`);
    return freeGB > 4;
}

function getOSInfoWithAccessCheck() {
    console.log('\nПРОВЕРКА ДОСТУПА');
    const mode = process.env.MODE || 'user';
    console.log(`Текущий режим: ${mode}`);
    
    if (mode === 'admin') {
        console.log('Доступ разрешен!');
        getOSInfo();
    } else {
        console.log('Доступ запрещен! Требуется режим admin');
    }
}

module.exports = {
    getOSInfo,
    checkFreeMemory,
    getOSInfoWithAccessCheck
};

if (require.main === module) {
    console.log('ТЕСТИРОВАНИЕ OS МОДУЛЯ');
    getOSInfo();
    checkFreeMemory();
    getOSInfoWithAccessCheck();
}