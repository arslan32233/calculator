import React, { useState, useEffect } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    if (value === "⌫") {
      setInput(input.slice(0, -1));
    } else if (value === "+/-") {
      if (input.startsWith("-")) setInput(input.slice(1));
      else setInput("-" + input);
    } else if (value === "%") {
      if (input) setInput(String(Number(input) / 100));
    } else {
      setInput(input + value);
    }
  };

  const clear = () => {
    setInput("");
    setResult("");
  };

  const calculate = () => {
    if (!input) return;

    let expression = input;
    let numbers = [];
    let operators = [];
    let num = "";

    for (let i = 0; i < expression.length; i++) {
      const ch = expression[i];
      if (["+", "-", "*", "/"].includes(ch)) {
        numbers.push(Number(num));
        operators.push(ch);
        num = "";
      } else {
        num += ch;
      }
    }
    numbers.push(Number(num));

    if (numbers.includes(NaN)) {
      setResult("Error");
      return;
    }

    let res = numbers[0];
    let i = 0;
    while (i < operators.length) {
      if (operators[i] === "+") res += numbers[i + 1];
      else if (operators[i] === "-") res -= numbers[i + 1];
      else if (operators[i] === "*") res *= numbers[i + 1];
      else if (operators[i] === "/") {
        if (numbers[i + 1] === 0) {
          setResult("Error (Divide by 0)");
          return;
        }
        res /= numbers[i + 1];
      }
      i++;
    }

    setResult(res);
    setHistory([...history, `${expression} = ${res}`]);
  };

  useEffect(() => {
    const handleKey = (e) => {
      const validKeys = "0123456789+-*/.%";
      if (validKeys.includes(e.key)) setInput((prev) => prev + e.key);
      else if (e.key === "Enter") calculate();
      else if (e.key === "Backspace") setInput((prev) => prev.slice(0, -1));
      else if (e.key === "Escape") clear();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [input, history]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center  from-slate-200 to-slate-400 p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-96">
        <h1 className="text-3xl font-bold mb-4 text-center text-slate-800">
          React Calculator
        </h1>

        <div className="bg-gray-100 text-right p-4 mb-4 rounded-lg shadow-inner">
          <div className="text-gray-600 text-sm">{input || "0"}</div>
          <div className="text-3xl font-bold text-slate-900">{result}</div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            "%", "⌫", "C", "/",
            "7", "8", "9", "*",
            "4", "5", "6", "-",
            "1", "2", "3", "+",
            "+/-", "0", ".", "="
          ].map((btn) => (
            <button
              key={btn}
              onClick={() =>
                btn === "="
                  ? calculate()
                  : btn === "C"
                  ? clear()
                  : handleClick(btn)
              }
              className={`p-3 rounded-xl font-bold transition-all duration-200 ${
                btn === "="
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : btn === "C" || btn === "⌫"
                  ? "bg-red-400 text-white hover:bg-red-500"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {history.length > 0 && (
          <div className="mt-4 bg-slate-100 rounded-lg p-3 max-h-32 overflow-y-auto">
            <h2 className="text-sm font-semibold text-slate-600 mb-1">History:</h2>
            {history.map((h, index) => (
              <div key={index} className="text-xs text-slate-700">{h}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
