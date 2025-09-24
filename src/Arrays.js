export function arraySorting(numbersString) {
    // Преобразуем строку в массив чисел
    const numbersArray = numbersString.split(',').map(Number);

    // Сортируем массив по возрастанию
    numbersArray.sort((a, b) => a - b);

    // Преобразуем обратно в строку с разделительными запятыми
    return numbersArray.join(',');
}

export function arrayFiltering(numbersArray) {
    // Фильтруем массив, оставляя только числа <= 100
    return numbersArray.filter((number) => number <= 100);
}

export function arrayPushing(array1, array2) {
    const result = [];

    // Чередуем элементы из двух массивов
    for (let i = 0; i < 5; i++) {
        result.push(array1[i]);
        result.push(array2[i]);
    }

    return result;
}
