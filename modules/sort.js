function sortStringsIgnoreSpaces(arr) { 
    const arrCopy = [...arr];
    
    return arrCopy.sort((a, b) => {
        const aClean = a.replace(/\s+/g, '');
        const bClean = b.replace(/\s+/g, '');
        return aClean.localeCompare(bClean);
    });
}

module.exports = { sortStringsIgnoreSpaces };