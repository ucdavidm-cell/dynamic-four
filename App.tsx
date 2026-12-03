import React, { useState } from "react";
import Models from "./Models";
import Cart from "./Cart";
import "./App.css";

export default function App() {
  return (
    <div>
      <Models />
      <Cart />
      </div>
  );
}
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  function addToCart(hoodie) {
    setCart((current) => {
      const existing = current.find(
        (item) => item.color === hoodie.color
      );
      if (existing) {
        return current.map((item) =>
          item.color === hoodie.color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...current,
        {
          ...hoodie,
          id: Date.now(),
          price: 49.99,
          quantity: 1
        }
      ];
    });
  }
  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }
  function removeItem(id) {
    setCart((current) =>
      current.filter((item) => item.id !== id)
    );
  }
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  return (
    <div>
      <header className="navbar">
        <h2 onClick={() => setPage("home")}>
          TRUE FORM
        </h2>
        <nav>
          <button onClick={() => setPage("home")}>
            Home
          </button>
          <button onClick={() => setPage("home")}>
            Shop
          </button>
          <button onClick={() => setPage("home")}>
            New Arrivals
          </button>
          <button onClick={() => setPage("home")}>
            Lookbook
          </button>
          <button onClick={() => setPage("about")}>
            About
          </button>
          <button onClick={() => setPage("cart")}>
            Cart ({cartCount})
          </button>
        </nav>
      </header>
      {page === "home" && (
        <Models addToCart={addToCart} />
      )}
      {page === "cart" && (
        <Cat
          cart={cart}
          changeQuantity={changeQuantity}
          removeItem={removeItem}
          goShop={() => setPage("home")}
        />
      )}
      {page === "about" && (
        <div className="about">
          <h1>About True Form</h1>
          <p>
            Comfort, confidence, and style.
            Be yourself. Be True Form.
          </p>
          <button onClick={() => setPage("home")}>
            Shop Now
          </button>
        </div>
      )}
      <footer>
        <h3>TRUE FORM</h3>
        <p>Everyday comfort. Your way.</p>
      </footer>
    </div>
  );
}
