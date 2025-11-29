// components/Calculator.jsx
import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('')

  function append(char) {
    if (display === '0' && char === '0') return
    if (isOperator(lastChar(display)) && isOperator(char)) {
      setDisplay(display.slice(0, -1) + char)
      return
    }
    setDisplay((d) => (d === '0' && char !== '.' ? char : d + char))
  }

  function lastChar(str) {
    return str ? str[str.length - 1] : ''
  }

  function isOperator(c) {
    return ['+', '-', '*', '/'].includes(c)
  }

  function clearAll() {
    setDisplay('')
  }

  function del() {
    setDisplay((d) => d.slice(0, -1))
  }

  function evaluateExpression() {
    try {
      if (/[a-zA-Z]/.test(display)) return
      // eslint-disable-next-line no-eval
      const result = eval(display)
      setDisplay(String(result))
    } catch {
      setDisplay('Error')
    }
  }

  const buttons = [
    '7','8','9','/',
    '4','5','6','*',
    '1','2','3','-',
    '0','.','=','+'
  ]

  return (
    <div className="calc">
      <div className="screen">{display || '0'}</div>

      <div className="grid">
        <button className="btn wide pink" onClick={clearAll}>AC</button>
        <button className="btn pink" onClick={del}>DEL</button>

        {buttons.map((b) =>
          b === '=' ? (
            <button key={b} className="btn blue equals" onClick={evaluateExpression}>
              {b}
            </button>
          ) : (
            <button
              key={b}
              className={`btn ${isOperator(b) ? 'blue' : 'pink'}`}
              onClick={() => append(b)}
            >
              {b}
            </button>
          )
        )}
      </div>
    </div>
  )
}
