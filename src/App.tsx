import React, { useState } from 'react';

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState('');
  const [operator, setOperator] = useState('');
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [formula, setFormula] = useState('');

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
      setFormula(formula + num);
    } else {
      if (display === '0' && num === '0') {
        return; // Don't allow multiple leading zeros
      }
      const newValue = display === '0' ? num : display + num;
      setDisplay(newValue);
      setFormula(formula.replace(/[+\-*/]?[0-9.]*$/, '') + newValue);
    }
  };

  const inputOperator = (nextOperator: string) => {
    const inputValue = parseFloat(display);
    
    if (previousValue === '') {
      setPreviousValue(display);
      setOperator(nextOperator);
      setWaitingForNewValue(true);
      setFormula(display + nextOperator);
    } else if (operator && !waitingForNewValue) {
      const currentValue = parseFloat(display);
      const prevValue = parseFloat(previousValue);
      const result = calculate(prevValue, currentValue, operator);
      
      setDisplay(String(result));
      setPreviousValue(String(result));
      setOperator(nextOperator);
      setWaitingForNewValue(true);
      setFormula(String(result) + nextOperator);
    } else {
      // Handle multiple operators - use the last one (except for minus after another operator)
      if (nextOperator === '-' && operator && operator !== '-') {
        setFormula(formula + nextOperator);
      } else {
        setOperator(nextOperator);
        setFormula(formula.replace(/[+\-*/]+$/, '') + nextOperator);
      }
      setWaitingForNewValue(true);
    }
  };

  const calculate = (firstValue: number, secondValue: number, operator: string): number => {
    switch (operator) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    if (operator && previousValue !== '' && !waitingForNewValue) {
      const inputValue = parseFloat(display);
      const prevValue = parseFloat(previousValue);
      const result = calculate(prevValue, inputValue, operator);
      
      setDisplay(String(result));
      setPreviousValue('');
      setOperator('');
      setWaitingForNewValue(true);
      setFormula('');
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
      setFormula(formula + '0.');
    } else if (display.indexOf('.') === -1) {
      const newValue = display + '.';
      setDisplay(newValue);
      setFormula(formula.replace(/[0-9.]*$/, '') + newValue);
    }
  };

  const clearCalculator = () => {
    setDisplay('0');
    setPreviousValue('');
    setOperator('');
    setWaitingForNewValue(false);
    setFormula('');
  };

  const Button: React.FC<{
    id: string;
    onClick: () => void;
    className?: string;
    children: React.ReactNode;
  }> = ({ id, onClick, className = '', children }) => (
    <button
      id={id}
      onClick={onClick}
      className={`h-16 rounded-lg font-semibold text-lg transition-all duration-150 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-700 max-w-sm w-full">
        <h1 className="text-white text-xl font-bold text-center mb-4">Calculator</h1>
        
        {/* Display */}
        <div className="bg-gray-800 rounded-lg p-4 mb-4 border border-gray-600">
          <div className="text-gray-400 text-sm h-6 text-right overflow-hidden">
            {formula || ' '}
          </div>
          <div 
            id="display" 
            className="text-white text-3xl font-mono text-right h-12 flex items-center justify-end overflow-hidden"
          >
            {display}
          </div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3">
          {/* First Row */}
          <Button
            id="clear"
            onClick={clearCalculator}
            className="col-span-2 bg-red-600 hover:bg-red-700 text-white"
          >
            AC
          </Button>
          <Button
            id="divide"
            onClick={() => inputOperator('/')}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            ÷
          </Button>
          <Button
            id="multiply"
            onClick={() => inputOperator('*')}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            ×
          </Button>

          {/* Second Row */}
          <Button
            id="seven"
            onClick={() => inputNumber('7')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            7
          </Button>
          <Button
            id="eight"
            onClick={() => inputNumber('8')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            8
          </Button>
          <Button
            id="nine"
            onClick={() => inputNumber('9')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            9
          </Button>
          <Button
            id="subtract"
            onClick={() => inputOperator('-')}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            −
          </Button>

          {/* Third Row */}
          <Button
            id="four"
            onClick={() => inputNumber('4')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            4
          </Button>
          <Button
            id="five"
            onClick={() => inputNumber('5')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            5
          </Button>
          <Button
            id="six"
            onClick={() => inputNumber('6')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            6
          </Button>
          <Button
            id="add"
            onClick={() => inputOperator('+')}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            +
          </Button>

          {/* Fourth Row */}
          <Button
            id="one"
            onClick={() => inputNumber('1')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            1
          </Button>
          <Button
            id="two"
            onClick={() => inputNumber('2')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            2
          </Button>
          <Button
            id="three"
            onClick={() => inputNumber('3')}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            3
          </Button>
          <Button
            id="equals"
            onClick={performCalculation}
            className="row-span-2 bg-orange-500 hover:bg-orange-600 text-white"
          >
            =
          </Button>

          {/* Fifth Row */}
          <Button
            id="zero"
            onClick={() => inputNumber('0')}
            className="col-span-2 bg-gray-700 hover:bg-gray-600 text-white"
          >
            0
          </Button>
          <Button
            id="decimal"
            onClick={inputDecimal}
            className="bg-gray-700 hover:bg-gray-600 text-white"
          >
            .
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;