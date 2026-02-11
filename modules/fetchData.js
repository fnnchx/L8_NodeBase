async function fetchData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };
    
    try {
        console.log('Загрузка данных...');
        result.isLoading = true;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }
        
        result.data = await response.json();
        result.isLoading = false;
        console.log(`Загружено ${result.data.length} записей`);
        
    } catch (error) {
        result.error = error.message;
        result.isLoading = false;
        console.error(`Ошибка загрузки: ${error.message}`);
    }
    
    return result;
}

module.exports = { fetchData };