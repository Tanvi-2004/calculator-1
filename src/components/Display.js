// src/components/Display.jsx
import React from "react";
import "./Display.css"; // optional if you want separate styles

export default function Display({ value }) {
  return (
    <div className="display">
      {value || "0"}
    </div>
  );
}
