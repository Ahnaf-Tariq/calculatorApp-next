"use client";
import React, { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", "C", "=", "+"
  ];

  const handleClick = (btn: string) => {
    if (btn === "C") {
      setInput("");
    } else if (btn === "=") {
      try {
        const result = eval(input);
        setInput(result.toString());
      } catch (error) {
        setInput("Invalid Syntax Error");
      }
    } else {
      setInput((prev) => prev + btn);
    }
  };

  return (
    <div className="bg-zinc-100 p-6 rounded-xl shadow-lg max-w-xs w-full">
      <h1 className="text-xl sm:text-2xl font-bold text-center mb-4">
        Calculator
      </h1>
      <input
        type="text"
        placeholder="Enter..."
        className="outline-none px-2 mb-4 w-full border-2 border-black rounded-md text-xl"
        value={input}
      />

      <div className="grid grid-cols-4 gap-4">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
            className={`p-1 sm:p-3 font-semibold rounded cursor-pointer transition ${
              btn === "="
                ? "bg-green-400 hover:bg-green-500 text-white"
                : btn === "C"
                ? "bg-red-400 hover:bg-red-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
