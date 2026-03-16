const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

let firstOperand = '';
let secondOperand = '';
let currentOperator = null;
let operatorSymbol = '';
let isClicked = 0;

function updateScreen() {
    if (currentOperator === null) {
        screen.innerText = firstOperand === '' ? '0' : firstOperand;
    } else {
        if (secondOperand === '') {
            screen.innerText = `${firstOperand} ${operatorSymbol}`;
        } else {
            screen.innerText = `${firstOperand} ${operatorSymbol} ${secondOperand}`;
        }
    }
}

function handleNumber(numberStr, id) {
    if (id !== 'zero') {
        isClicked += 1;
        if (isClicked > 16) {
            window.location.reload();
            return;
        }
    }

    if (currentOperator === null) {
        if (firstOperand === '0') {
            firstOperand = numberStr;
        } else {
            firstOperand += numberStr;
        }
    } else {
        if (secondOperand === '0') {
            secondOperand = numberStr;
        } else {
            secondOperand += numberStr;
        }
    }
    updateScreen();
}

function handleDecimal() {
    if (currentOperator === null) {
        if (!firstOperand.includes('.')) {
            firstOperand = firstOperand === '' ? '0.' : firstOperand + '.';
        }
    } else {
        if (!secondOperand.includes('.')) {
            secondOperand = secondOperand === '' ? '0.' : secondOperand + '.';
        }
    }
    updateScreen();
}

function handleOperator(opId, symbol) {
    if (firstOperand === '') {
        window.location.reload();
        return;
    }
    if (secondOperand !== '') {
        secondOperand = '';
    }
    currentOperator = opId;
    operatorSymbol = symbol;
    updateScreen();
}

function handleRemove() {
    if (currentOperator === null) {
        firstOperand = '';
        updateScreen();
    } else {
        secondOperand = '';
        updateScreen();
    }
}

function handleCalculate() {
    if (currentOperator === null) return;

    let a = parseFloat(firstOperand);
    let b = parseFloat(secondOperand);
    let result = 0;

    switch (currentOperator) {
        case 'plus': result = a + b; break;
        case 'minus': result = a - b; break;
        case 'multiply': result = a * b; break;
        case 'divide': result = a / b; break;
        case 'power': result = a ** b; break;
        case 'mod': result = a % b; break;
    }

    screen.innerText = `${result}`;
    disabler();
}

function disabler() {
    buttons.forEach(btn => {
        if (btn.id !== 'reset') {
            btn.disabled = true;
            btn.style.backgroundColor = "#b5bec6";
            btn.style.color = "#b5bec6";
        }
    });
}

function handleReset() {
    window.location.reload();
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.id;
        const val = btn.value;

        if (['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].includes(id)) {
            handleNumber(val, id);
        } else if (id === 'decimal') {
            handleDecimal();
        } else if (['plus', 'minus', 'multiply', 'divide', 'power', 'mod'].includes(id)) {
            let symbol = '';
            switch (id) {
                case 'plus': symbol = '+'; break;
                case 'minus': symbol = '-'; break;
                case 'multiply': symbol = '*'; break;
                case 'divide': symbol = '/'; break;
                case 'power': symbol = '^'; break;
                case 'mod': symbol = 'Mod'; break;
            }
            handleOperator(id, symbol);
        } else if (id === 'calculate') {
            handleCalculate();
        } else if (id === 'remove') {
            handleRemove();
        } else if (id === 'reset') {
            handleReset();
        }
    });
});
