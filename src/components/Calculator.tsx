import { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);
  const [error, setError] = useState('');

  const limpiar = () => {
    setResultado(null);
    setError('');
  };

   const sumar = () => {
    limpiar();
    setResultado(parseFloat(num1) + parseFloat(num2));
  };

  const restar = () => {
    limpiar();
    setResultado(parseFloat(num1) - parseFloat(num2));
  };

  const multiplicar = () => {
    limpiar();
    setResultado(parseFloat(num1) * parseFloat(num2));
  };

  const dividir = () => {
    limpiar();
    if (parseFloat(num2) === 0) {
      setError('No se puede dividir por 0');
      return;
    }
    setResultado(parseFloat(num1) / parseFloat(num2));
  };

 const resetear = () => {
    setNum1('');
    setNum2('');
    setResultado(null);
    setError('');
  };

  const inputsValidos = num1 !== '' && num2 !== '' && !isNaN(Number(num1)) && !isNaN(Number(num2));

   return (
    <div className="calculadora">
      <h2>Calculadora</h2>

      <div className="calculadora-inputs">
        <input
          type="number"
          placeholder="Primer número"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Segundo número"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>

      <div className="calculadora-botones">
        <button onClick={sumar} disabled={!inputsValidos}>+</button>
        <button onClick={restar} disabled={!inputsValidos}>−</button>
        <button onClick={multiplicar} disabled={!inputsValidos}>×</button>
        <button onClick={dividir} disabled={!inputsValidos}>÷</button>
      </div>

      <button className="calculadora-reset" onClick={resetear}>Limpiar</button>

      {error && <p className="calculadora-error">{error}</p>}
      {resultado !== null && !error && (
        <p className="calculadora-resultado">Resultado: {resultado}</p>
      )}
    </div>
  );
}

export default Calculator;