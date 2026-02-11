const { sortStringsIgnoreSpaces } = require('./modules/sort');
const { fetchData } = require('./modules/fetchData');
const fileManager = require('./modules/fileManager');

async function main() {
    console.log('\n' + '='.repeat(50));
    console.log('ИСПОЛЬЗОВАНИЕ МОДУЛЕЙ');
    console.log('='.repeat(50) + '\n');

    console.log('ШАГ 1: Загрузка пользователей с JSONPlaceholder');
    console.log('-'.repeat(40));
    
    const result = await fetchData('https://jsonplaceholder.typicode.com/users');
    
    if (result.error) {
        console.error('Не удалось загрузить данные');
        return;
    }
    
    const users = result.data;
    console.log(`Загружено ${users.length} пользователей\n`);

    console.log('ШАГ 2: Сортировка пользователей по имени');
    console.log('-'.repeat(40));
    
    const names = users.map(user => user.name);
    const sortedNames = sortStringsIgnoreSpaces(names);
    
    console.log('Отсортированные имена:');
    sortedNames.forEach((name, index) => {
        console.log(`   ${index + 1}. ${name}`);
    });
    console.log('');

    console.log('ШАГ 3: Создание папки users');
    console.log('-'.repeat(40));
    
    await fileManager.createFolderAsync('./users');
    console.log('Папка users создана\n');

    console.log('ШАГ 4: Запись имен в файл');
    console.log('-'.repeat(40));
    
    const namesText = sortedNames.join('\n');
    await fileManager.writeFileAsync('./users/names.txt', namesText);
    console.log('Имена записаны в users/names.txt\n');

    console.log('ШАГ 5: Запись email в файл');
    console.log('-'.repeat(40));
    
    const emails = users.map(user => user.email).join('\n');
    await fileManager.writeFileAsync('./users/emails.txt', emails);
    console.log('Email записаны в users/emails.txt\n');

    console.log('🔍 ШАГ 6: Проверка созданных файлов');
    console.log('-'.repeat(40));
    
    const savedNames = await fileManager.readFileAsync('./users/names.txt');
    const savedEmails = await fileManager.readFileAsync('./users/emails.txt');
    
    console.log(`names.txt: ${savedNames.split('\n').length} имен`);
    console.log(`emails.txt: ${savedEmails.split('\n').length} email\n`);
    
    console.log('='.repeat(50));
    console.log('ВСЕ ЗАДАНИЯ ВЫПОЛНЕНЫ УСПЕШНО!');
    console.log('='.repeat(50));
}

main().catch(console.error);