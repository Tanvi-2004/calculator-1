// src/components/History.jsx
import React from "react";
import "./History.css"; // optional

export default function History({ items }) {
  return (
    <div className="history">
      {items.length === 0 ? (
        <div className="history-empty">No history yet</div>
      ) : (
        items.map((entry, index) => (
          <div key={index} className="history-item">
            {entry}
          </div>
        ))
      )}
    </div>
  );
}
