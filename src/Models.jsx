import React, { useState } from "react";
import "./Models.css";
const hoodies = [
  { color: "Gray", hex: "#c9c2c0" },
  { color: "Blue", hex: "#239be8" },
  { color: "Teal", hex: "#1599b5" },
  { color: "Burgundy", hex: "#812d2b" },
  { color: "Black", hex: "#111111" },
];
export default function Models({ addToCart }) {
  const [selected, setSelected] = useState(1);
  const hoodie = hoodies[selected];
  return (
    <div className="models-page">
      <h1>Our Models</h1>
      <p>Choose your favorite True Form hoodie.</p>
      <div className="models-grid">
        {hoodies.map((item, index) => (
          <div
            className="model-card"
            key={item.color}
            onClick={() => setSelected(index)}
          >
            <div
              className="hoodie-model"
              style={{ backgroundColor: item.hex }}
            >
              <span>TRUE FORM</span>
            </div>
            <h3>{item.color} Hoodie</h3>
            <p>$49.99</p>
            <button onClick={(e) => {
              e.stopPropagation();
              setSelected(index);
              addToCart(item);
            }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      <div className="selected-hoodie">
        <h2>Selected: {hoodie.color}</h2>
        <button onClick={() => addToCart(hoodie)}>
          Add Selected Hoodie
        </button>
      </div>
    </div>
  );
}