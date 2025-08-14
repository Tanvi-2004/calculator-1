// src/components/Button.jsx
import React from "react";
import "./Button.css"; // optional separate styling

export default function Button({ label, onClick, className = "" }) {
  return (
    <button 
      className={`calc-button ${className}`} 
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}
