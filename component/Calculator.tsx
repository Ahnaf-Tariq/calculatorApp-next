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

  return (
    <div className="bg-zinc-100 p-6 rounded-xl shadow-lg max-w-xs w-full">
      <h1 className="text-2xl font-bold text-center mb-4">Calculator</h1>
      <div className="min-h-[48px]">
        <input
          type="number" 
          className="outline-none p-2 mb-4 w-full border-2 border-black rounded-md"
          value={input}
          onChange={(e)=>setInput(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-4 gap-4">
        {buttons.map((btn) => (
          <button
            key={btn}
            className="bg-gray-200 hover:bg-gray-300 p-4 rounded cursor-pointer"
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
