document.getElementById('confirm-btn').addEventListener('click', () => {
    const size = parseInt(document.getElementById('size').value);
    const matrixInput = document.getElementById('matrix-input');
    const values = [];

    // Собираем значения из полей ввода
    matrixInput.querySelectorAll('input').forEach(input => {
        values.push(parseFloat(input.value));
    });

    // Здесь добавляем логику вычисления определителя
    const determinant = calculateDeterminant(values, size);
    document.getElementById('result').innerText = `Определитель матрицы: ${determinant}`;
});

// Функция для создания полей ввода матрицы
function createMatrixFields(size) {
    const matrixInput = document.getElementById('matrix-input');
    matrixInput.innerHTML = '';

    for (let i = 0; i < size * size; i++) {
        const input = document.createElement('input');
        input.type = 'number';
        input.required = true;
        matrixInput.appendChild(input);
    }
}

// Обработчик изменения размера матрицы
document.getElementById('size').addEventListener('input', () => {
    const size = parseInt(document.getElementById('size').value);
    createMatrixFields(size);
});

// Функция вычисления определителя (пример для 2x2)
function calculateDeterminant(matrix, size) {
    if (size === 1) {
        return matrix[0]
    }
    if (size === 2) {
        return (matrix[0] * matrix[3]) - (matrix[1] * matrix[2]);
    }
    if (size === 3) {
        return ((matrix[0] * matrix[4] * matrix[8]) + (matrix[1] * matrix[5] * matrix[6]) + (matrix[2] * matrix[3] * matrix[7])) - ((matrix[2] * matrix[4] * matrix[6]) + (matrix[0] * matrix[5] * matrix[7]) + (matrix[1] * matrix[3] * matrix[8]))
    }
    // Добавьте логику для больших матриц
    return 'Не реализовано';
}
