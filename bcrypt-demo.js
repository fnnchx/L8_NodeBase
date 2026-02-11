const bcrypt = require('bcrypt');

async function hashPasswords() {
    console.log('\n' + '='.repeat(50));
    console.log('ШИФРОВАНИЕ 13 ПАРОЛЕЙ');
    console.log('='.repeat(50) + '\n');
    
    const passwords = [];
    for (let i = 1; i <= 13; i++) {
        passwords.push(`password${i}`);
    }
    
    const times = [];
    
    for (let i = 0; i < passwords.length; i++) {
        const start = Date.now();
        const hash = await bcrypt.hash(passwords[i], 10);
        const end = Date.now();
        const time = end - start;
        times.push(time);
        
        console.log(`Пароль ${i + 1}: ${time}ms`);
        console.log(`Хэш: ${hash.substring(0, 30)}...\n`);
    }
    
    console.log('='.repeat(50));
    console.log('АНАЛИЗ ВРЕМЕНИ');
    console.log('='.repeat(50));
    console.log(`Среднее время: ${(times.reduce((a, b) => a + b, 0) / times.length).toFixed(2)}ms`);
    console.log(`Минимальное время: ${Math.min(...times)}ms`);
    console.log(`Максимальное время: ${Math.max(...times)}ms`);
    
}

hashPasswords().catch(console.error);