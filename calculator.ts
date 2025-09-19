class Calculator {
    private display: HTMLInputElement;
    private operationDisplay: HTMLDivElement;
    private currentInput: string = '';
    private operator: string = '';
    private previousInput: string = '';
    private shouldResetDisplay: boolean = false;

    constructor() {
        this.display = document.getElementById('display') as HTMLInputElement;
        this.operationDisplay = document.getElementById('operation-display') as HTMLDivElement;
        console.log('🧮 Calculator initialized');
        this.logState('Constructor');
        this.updateDisplay();
    }

    private updateDisplay(): void {
        this.display.value = this.currentInput || '0';
        this.updateOperationDisplay();
        console.log('📺 Display updated:', {
            displayValue: this.display.value,
            operationText: this.operationDisplay.textContent
        });
    }

    private updateOperationDisplay(): void {
        if (this.previousInput && this.operator) {
            const operatorSymbol = this.operator === '*' ? '×' : this.operator === '/' ? '÷' : this.operator;
            this.operationDisplay.textContent = `${this.previousInput} ${operatorSymbol}`;
            console.log('🔢 Operation display updated:', this.operationDisplay.textContent);
        } else {
            this.operationDisplay.textContent = '';
            console.log('🔢 Operation display cleared');
        }
    }

    private logState(action: string): void {
        console.log(`🔍 [${action}] Calculator State:`, {
            currentInput: this.currentInput || 'empty',
            operator: this.operator || 'none',
            previousInput: this.previousInput || 'empty',
            shouldResetDisplay: this.shouldResetDisplay
        });
    }

    appendNumber(number: string): void {
        console.log(`🔢 Appending number: '${number}'`);
        this.logState('Before appendNumber');

        if (this.shouldResetDisplay) {
            console.log('🔄 Resetting display');
            this.currentInput = '';
            this.shouldResetDisplay = false;
        }

        if (number === '.' && this.currentInput.includes('.')) {
            console.log('❌ Decimal point already exists, ignoring');
            return;
        }

        const oldInput = this.currentInput;
        this.currentInput = this.currentInput === '0' && number !== '.'
            ? number
            : this.currentInput + number;

        console.log(`✅ Input changed: '${oldInput}' → '${this.currentInput}'`);
        this.updateDisplay();
        this.logState('After appendNumber');
    }

    appendOperator(operator: string): void {
        console.log(`➕ Appending operator: '${operator}'`);
        this.logState('Before appendOperator');

        if (this.currentInput === '') {
            console.log('❌ No current input, ignoring operator');
            return;
        }

        if (this.previousInput !== '' && this.operator !== '' && !this.shouldResetDisplay) {
            console.log('🔄 Auto-calculating previous operation');
            this.calculate();
        }

        this.operator = operator;
        this.previousInput = this.currentInput;
        this.shouldResetDisplay = true;
        console.log(`✅ Operator set: '${operator}', previous: '${this.previousInput}'`);
        this.updateDisplay();
        this.logState('After appendOperator');
    }

    calculate(): void {
        console.log('🧮 Starting calculation');
        this.logState('Before calculate');

        if (this.previousInput === '' || this.currentInput === '' || this.operator === '') {
            console.log('❌ Calculation aborted - missing inputs:', {
                previousInput: this.previousInput || 'missing',
                currentInput: this.currentInput || 'missing',
                operator: this.operator || 'missing'
            });
            return;
        }

        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        let result: number;

        console.log('🔢 Calculation inputs:', {
            previousInput: this.previousInput,
            currentInput: this.currentInput,
            operator: this.operator,
            prevNumber: prev,
            currentNumber: current
        });

        try {
            const operatorSymbol = this.operator === '*' ? '×' : this.operator === '/' ? '÷' : this.operator;
            this.operationDisplay.textContent = `${this.previousInput} ${operatorSymbol} ${this.currentInput} =`;
            console.log('📺 Operation display set to:', this.operationDisplay.textContent);

            switch (this.operator) {
                case '+':
                    result = prev + current;
                    console.log(`➕ Addition: ${prev} + ${current} = ${result}`);
                    break;
                case '-':
                    result = prev - current;
                    console.log(`➖ Subtraction: ${prev} - ${current} = ${result}`);
                    break;
                case '*':
                    result = prev * current;
                    console.log(`✖️ Multiplication: ${prev} * ${current} = ${result}`);
                    break;
                case '/':
                    if (current === 0) {
                        console.log('❌ Division by zero detected');
                        throw new Error('Division by zero');
                    }
                    result = prev / current;
                    console.log(`➗ Division: ${prev} / ${current} = ${result}`);
                    break;
                default:
                    console.log('❌ Unknown operator:', this.operator);
                    return;
            }

            const formattedResult = this.formatResult(result);
            console.log('✅ Calculation successful:', {
                rawResult: result,
                formattedResult: formattedResult
            });

            this.currentInput = formattedResult;
            this.operator = '';
            this.previousInput = '';
            this.shouldResetDisplay = true;
            this.display.value = this.currentInput;
            this.logState('After calculate');
        } catch (error) {
            console.log('❌ Calculation error:', error);
            this.currentInput = 'Error';
            this.operationDisplay.textContent = 'Error';
            this.updateDisplay();
            setTimeout(() => {
                console.log('🔄 Auto-clearing after error');
                this.clear();
            }, 2000);
        }
    }

    private formatResult(result: number): string {
        if (result % 1 === 0) {
            return result.toString();
        }
        return parseFloat(result.toFixed(10)).toString();
    }

    clear(): void {
        console.log('🗑️ Clearing calculator');
        this.logState('Before clear');

        this.currentInput = '';
        this.operator = '';
        this.previousInput = '';
        this.shouldResetDisplay = false;
        this.operationDisplay.textContent = '';
        this.updateDisplay();

        console.log('✅ Calculator cleared');
        this.logState('After clear');
    }

    deleteLast(): void {
        console.log('⬅️ Deleting last character');
        this.logState('Before deleteLast');

        const oldInput = this.currentInput;
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
            console.log(`✅ Deleted character: '${oldInput}' → '${this.currentInput}'`);
        } else {
            this.currentInput = '';
            console.log(`✅ Cleared input: '${oldInput}' → 'empty'`);
        }

        this.updateDisplay();
        this.logState('After deleteLast');
    }
}

const calculator = new Calculator();

// Make calculator globally accessible for HTML onclick handlers
(window as any).calculator = calculator;

document.addEventListener('keydown', (event: KeyboardEvent) => {
    const key = event.key;
    console.log(`⌨️ Key pressed: '${key}'`);

    if (/[0-9]/.test(key)) {
        console.log(`🔢 Number key detected: ${key}`);
        calculator.appendNumber(key);
    } else if (key === '.') {
        console.log('🔸 Decimal key detected');
        calculator.appendNumber('.');
    } else if (['+', '-', '*', '/'].includes(key)) {
        console.log(`➕ Operator key detected: ${key}`);
        calculator.appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        console.log('🟰 Calculate key detected');
        event.preventDefault();
        calculator.calculate();
    } else if (key === 'Escape') {
        console.log('🗑️ Clear key detected');
        calculator.clear();
    } else if (key === 'Backspace') {
        console.log('⬅️ Backspace key detected');
        calculator.deleteLast();
    } else {
        console.log(`❓ Unhandled key: '${key}'`);
    }
});