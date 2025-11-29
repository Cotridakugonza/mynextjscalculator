// components/calculator.jsx
import { useState } from 'react'
import '../styles/globals.css' // import the new CSS file

export default function Calculator() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('0')

  const handleClick = (value) => {
    if (value === '=') {
      try {
        // Evaluate expression safely
        setResult(eval(input).toString())
      } catch {
        setResult('Error')
      }
    } else if (value === 'C') {
      setInput('')
      setResult('0')
    } else {
      setInput(input + value)
    }
  }

  const buttons = [
    'C','/','*','-',
    '7','8','9','+',
    '4','5','6','',
    '1','2','3','=',
    '0','.','',''
  ]

  return (
    <div className="calculator-container">
      <div className="calculator-display">
        <div className="input">{input || '0'}</div>
        <div className="result">{result}</div>
      </div>
      <div className="calculator-buttons">
        {buttons.map((btn, idx) =>
          btn ? (
            <button
              key={idx}
              className={`btn ${btn === '=' ? 'btn-equal' : btn === 'C' ? 'btn-clear' : 'btn-default'}`}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ) : (
            <div key={idx} className="btn-placeholder"></div>
          )
        )}
      </div>
    </div>
  )
}
