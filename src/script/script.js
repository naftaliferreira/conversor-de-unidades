// Obter referências para os elementos do DOM
const inputValue = document.getElementById('input-value');
const unitFrom = document.getElementById('unit-from');
const unitTo = document.getElementById('unit-to');
const convertButton = document.getElementById('convert-button');
const resultValue = document.getElementById('result-value');
const swapIcon = document.querySelector('.swap-icon');

// Mapeamento de unidades para facilitar a lógica de conversão
const conversions = {
    meters: {
        kilometers: value => value / 1000,
        centimeters: value => value * 100
    },
    kilometers: {
        meters: value => value * 1000,
        centimeters: value => value * 100000
    },
    celsius: {
        fahrenheit: value => (value * 9/5) + 32,
    },
    fahrenheit: {
        celsius: value => (value - 32) * 5/9,
    },
    inches: {
        centimeters: value => value * 2.54,
    },
    centimeters: {
        inches: value => value / 2.54,
        meters: value => value / 100,
        kilometers: value => value / 100000
    }
};

// Função principal para realizar a conversão
function performConversion() {
    const value = parseFloat(inputValue.value);
    const fromUnit = unitFrom.value;
    const toUnit = unitTo.value;

    if (isNaN(value)) {
        resultValue.textContent = 'Valor inválido';
        return;
    }

    // A lógica agora precisa lidar com mais conversões
    if (conversions[fromUnit] && conversions[fromUnit][toUnit]) {
        const result = conversions[fromUnit][toUnit](value);
        resultValue.textContent = result.toFixed(2);
    } else if (fromUnit === toUnit) {
        resultValue.textContent = value.toFixed(2);
    } else {
        resultValue.textContent = 'Conversão não suportada';
    }
}

// Função para trocar as unidades
function swapUnits() {
    const fromUnit = unitFrom.value;
    const toUnit = unitTo.value;

    unitFrom.value = toUnit;
    unitTo.value = fromUnit;
}

// Adicionar os event listeners
convertButton.addEventListener('click', performConversion);
swapIcon.addEventListener('click', swapUnits);