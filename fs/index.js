const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, data) {
    try {
        fs.writeFileSync(filePath, data);
        console.log(`Файл ${filePath} записан (sync)`);
    } catch (error) {
        console.error(`Ошибка записи: ${error.message}`);
    }
}

function readFileSync(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(`Файл ${filePath} прочитан (sync)`);
        return data;
    } catch (error) {
        console.error(`Ошибка чтения: ${error.message}`);
        return null;
    }
}

function updateFileSync(filePath, newData) {
    try {
        fs.writeFileSync(filePath, newData);
        console.log(`Файл ${filePath} обновлен (sync)`);
    } catch (error) {
        console.error(`Ошибка обновления: ${error.message}`);
    }
}

function deleteFileSync(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`Файл ${filePath} удален (sync)`);
        }
    } catch (error) {
        console.error(`Ошибка удаления: ${error.message}`);
    }
}

function cleanFileSync(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/[0-9]/g, '');
        content = content.toLowerCase();
        fs.writeFileSync(filePath, content);
        console.log(`Файл ${filePath} очищен от шума (sync)`);
    } catch (error) {
        console.error(`Ошибка очистки: ${error.message}`);
    }
}

function copyFileSync(src, dest) {
    try {
        fs.copyFileSync(src, dest);
        console.log(`Файл скопирован из ${src} в ${dest} (sync)`);
    } catch (error) {
        console.error(`Ошибка копирования: ${error.message}`);
    }
}

function createFolderSync(folderPath) {
    try {
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
            console.log(`Папка ${folderPath} создана (sync)`);
        }
    } catch (error) {
        console.error(`Ошибка создания папки: ${error.message}`);
    }
}

function deleteFolderSync(folderPath) {
    try {
        if (fs.existsSync(folderPath)) {
            fs.rmSync(folderPath, { recursive: true, force: true });
            console.log(`Папка ${folderPath} удалена (sync)`);
        }
    } catch (error) {
        console.error(`Ошибка удаления папки: ${error.message}`);
    }
}

function getAllFilesSync(dir = '.', excluded = ['node_modules', '.git']) {
    let results = [];
    try {
        const list = fs.readdirSync(dir);
        list.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            if (stat.isDirectory() && !excluded.includes(file)) {
                results = results.concat(getAllFilesSync(filePath, excluded));
            } else if (stat.isFile()) {
                results.push(filePath);
            }
        });
    } catch (error) {
        console.error(`Ошибка чтения директории: ${error.message}`);
    }
    return results;
}

function cleanProjectSync(excluded = ['node_modules', '.git', '.env']) {
    try {
        const items = fs.readdirSync('.');
        items.forEach(item => {
            if (!excluded.includes(item) && !item.startsWith('.env')) {
                const itemPath = path.join('.', item);
                const stat = fs.statSync(itemPath);
                if (stat.isDirectory()) {
                    fs.rmSync(itemPath, { recursive: true, force: true });
                    console.log(`Папка ${item} удалена (sync)`);
                } else {
                    fs.unlinkSync(itemPath);
                    console.log(`Файл ${item} удален (sync)`);
                }
            }
        });
        console.log('Проект очищен (sync)');
    } catch (error) {
        console.error(`Ошибка очистки проекта: ${error.message}`);
    }
}

async function writeFileAsync(filePath, data) {
    try {
        await fs.promises.writeFile(filePath, data);
        console.log(`Файл ${filePath} записан (async)`);
    } catch (error) {
        console.error(`Ошибка записи: ${error.message}`);
    }
}

async function readFileAsync(filePath) {
    try {
        const data = await fs.promises.readFile(filePath, 'utf8');
        console.log(`Файл ${filePath} прочитан (async)`);
        return data;
    } catch (error) {
        console.error(`Ошибка чтения: ${error.message}`);
        return null;
    }
}

async function updateFileAsync(filePath, newData) {
    try {
        await fs.promises.writeFile(filePath, newData);
        console.log(`Файл ${filePath} обновлен (async)`);
    } catch (error) {
        console.error(`Ошибка обновления: ${error.message}`);
    }
}

async function deleteFileAsync(filePath) {
    try {
        await fs.promises.unlink(filePath);
        console.log(`Файл ${filePath} удален (async)`);
    } catch (error) {
        console.error(`Ошибка удаления: ${error.message}`);
    }
}

async function cleanFileAsync(filePath) {
    try {
        let content = await fs.promises.readFile(filePath, 'utf8');
        content = content.replace(/[0-9]/g, '');
        content = content.toLowerCase();
        await fs.promises.writeFile(filePath, content);
        console.log(`Файл ${filePath} очищен от шума (async)`);
    } catch (error) {
        console.error(`Ошибка очистки: ${error.message}`);
    }
}

async function copyFileAsync(src, dest) {
    try {
        await fs.promises.copyFile(src, dest);
        console.log(`Файл скопирован из ${src} в ${dest} (async)`);
    } catch (error) {
        console.error(`Ошибка копирования: ${error.message}`);
    }
}

async function createFolderAsync(folderPath) {
    try {
        await fs.promises.mkdir(folderPath, { recursive: true });
        console.log(`Папка ${folderPath} создана (async)`);
    } catch (error) {
        console.error(`Ошибка создания папки: ${error.message}`);
    }
}

async function deleteFolderAsync(folderPath) {
    try {
        await fs.promises.rm(folderPath, { recursive: true, force: true });
        console.log(`Папка ${folderPath} удалена (async)`);
    } catch (error) {
        console.error(`Ошибка удаления папки: ${error.message}`);
    }
}

async function getAllFilesAsync(dir = '.', excluded = ['node_modules', '.git']) {
    let results = [];
    try {
        const items = await fs.promises.readdir(dir);
        for (const item of items) {
            const itemPath = path.join(dir, item);
            const stat = await fs.promises.stat(itemPath);
            if (stat.isDirectory() && !excluded.includes(item)) {
                results = results.concat(await getAllFilesAsync(itemPath, excluded));
            } else if (stat.isFile()) {
                results.push(itemPath);
            }
        }
    } catch (error) {
        console.error(`Ошибка чтения директории: ${error.message}`);
    }
    return results;
}

async function cleanProjectAsync(excluded = ['node_modules', '.git', '.env']) {
    try {
        const items = await fs.promises.readdir('.');
        for (const item of items) {
            if (!excluded.includes(item) && !item.startsWith('.env')) {
                const itemPath = path.join('.', item);
                const stat = await fs.promises.stat(itemPath);
                if (stat.isDirectory()) {
                    await fs.promises.rm(itemPath, { recursive: true, force: true });
                    console.log(`Папка ${item} удалена (async)`);
                } else {
                    await fs.promises.unlink(itemPath);
                    console.log(`Файл ${item} удален (async)`);
                }
            }
        }
        console.log('Проект очищен (async)');
    } catch (error) {
        console.error(`Ошибка очистки проекта: ${error.message}`);
    }
}

module.exports = {
    writeFileSync,
    readFileSync,
    updateFileSync,
    deleteFileSync,
    cleanFileSync,
    copyFileSync,
    createFolderSync,
    deleteFolderSync,
    getAllFilesSync,
    cleanProjectSync,
    writeFileAsync,
    readFileAsync,
    updateFileAsync,
    deleteFileAsync,
    cleanFileAsync,
    copyFileAsync,
    createFolderAsync,
    deleteFolderAsync,
    getAllFilesAsync,
    cleanProjectAsync
};