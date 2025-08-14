import React, { useState, useEffect } from "react";
import Display from "./components/Display";
import History from "./components/History";
import Button from "./components/Button";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.body.classList.toggle("light", savedTheme === "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.classList.toggle("light", newTheme === "light");
    localStorage.setItem("theme", newTheme);
  };

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        if (input.includes("/0")) {
          setInput("Error");
          return;
        }
        const result = eval(input);
        setHistory([...history, `${input} = ${result}`]);
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else if (value === ".") {
      const parts = input.split(/[\+\-\*\/]/);
      if (parts[parts.length - 1].includes(".")) return;
      setInput(input + value);
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    { label: "C" }, { label: "/", className: "operator" }, { label: "*", className: "operator" }, { label: "-", className: "operator" },
    { label: "7" }, { label: "8" }, { label: "9" }, { label: "+", className: "operator" },
    { label: "4" }, { label: "5" }, { label: "6" }, { label: ".", className: "operator" },
    { label: "1" }, { label: "2" }, { label: "3" }, { label: "=", className: "operator" },
    { label: "0", className: "wide" }
  ];

  return (
    <div className="calculator">
      <button onClick={toggleTheme} style={{ marginBottom: "10px" }}>
        {theme === "light" ? "🌙 Dark Mode" : "☀ Light Mode"}
      </button>
      <History items={history} />
      <Display value={input} />
      <div className="buttons">
        {buttons.map((btn, i) => (
          <Button
            key={i}
            label={btn.label}
            onClick={handleClick}
            className={btn.className}
          />
        ))}
      </div>
    </div>
  );
}
