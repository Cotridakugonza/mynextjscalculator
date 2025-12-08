// components/calculator.jsx
import { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("0");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setResult(eval(input).toString());
      } catch {
        setResult("Error");
      }
    } else if (value === "C") {
      setInput("");
      setResult("0");
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "C", "/", "*", "-",
    "7", "8", "9", "+",
    "4", "5", "6", "",
    "1", "2", "3", "=",
    "0", ".", "", ""
  ];

  return (
    <div id="calculator-app">
      <div id="calculator-wrapper">
        <div id="calculator-display">
          <div id="input-display">{input || "0"}</div>
          <div id="result-display">{result}</div>
        </div>

        <div id="calculator-buttons">
          {buttons.map((btn, idx) =>
            btn ? (
              <button
                key={idx}
                id={`btn-${btn}`}
                className={`btn ${
                  btn === "="
                    ? "btn-equal"
                    : btn === "C"
                    ? "btn-clear"
                    : "btn-default"
                }`}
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
    </div>
  );
}