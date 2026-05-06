"use client";

import { useState } from "react";

const buttonLayout = [
  ["C", "DEL", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "="]
];

const displayLabel = (value: string) => {
  if (value === "*") return "×";
  if (value === "/") return "÷";
  return value;
};

export default function Home() {
  const [expression, setExpression] = useState("");

  const updateExpression = (value: string) => {
    if (value === "C") {
      setExpression("");
      return;
    }

    if (value === "DEL") {
      setExpression((current) => current.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const sanitized = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/");
        const result = Function(`"use strict"; return (${sanitized})`)();
        setExpression(String(result ?? ""));
      } catch {
        setExpression("Error");
      }
      return;
    }

    if (expression === "Error") {
      setExpression(value);
      return;
    }

    const lastChar = expression.slice(-1);
    const isOperator = /[+\-*/]/.test(value);
    const lastIsOperator = /[+\-*/]/.test(lastChar);

    if (isOperator && (expression === "" || lastIsOperator)) {
      if (value === "-") {
        setExpression((current) => (current === "" ? "-" : current));
      }
      return;
    }

    setExpression((current) => current + value);
  };

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 flex items-center justify-center px-4 py-8">
      <section className="w-full max-w-md rounded-3xl bg-white/90 p-6 shadow-2xl shadow-zinc-200 backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-zinc-500">
              Calculator
            </p>
            <h1 className="text-3xl font-semibold text-zinc-950">Simple math tool</h1>
          </div>
        </div>

        <div className="mb-6 overflow-hidden rounded-3xl bg-zinc-950 p-5 text-right text-4xl font-medium text-white shadow-inner">
          <div className="truncate break-words text-right text-2xl text-zinc-400">
            {expression || "0"}
          </div>
        </div>

        <div className="grid gap-3 text-xl">
          {buttonLayout.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid gap-3"
              style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
            >
              {row.map((button) => {
                const isAction = button === "C" || button === "DEL" || button === "=";
                return (
                  <button
                    key={button}
                    type="button"
                    onClick={() => updateExpression(button)}
                    className={`rounded-2xl px-4 py-5 font-semibold transition-colors duration-200 ${
                      isAction
                        ? "bg-zinc-900 text-white shadow-lg shadow-zinc-200/20 hover:bg-zinc-800"
                        : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                    }`}
                  >
                    {displayLabel(button)}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
