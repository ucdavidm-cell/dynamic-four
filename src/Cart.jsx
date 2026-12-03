import React from "react";
import "./Cat.css";
export default function Cat({
  cart,
  changeQuantity,
  removeItem,
  goShop
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.048;
  const total = subtotal + tax;
  return (
    <div className="cart-page">
      <h1>FINISH SHOPPING</h1>
      <p>You're almost there. Complete your order!</p>
      <h3>YOUR ITEMS ({cart.length})</h3>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <button onClick={goShop}>Continue Shopping</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div
                  className="cart-hoodie"
                  style={{ backgroundColor: item.hex }}
                >
                  TRUE FORM
                </div>
                <div className="item-details">
                  <h3>{item.color} Hoodie</h3>
                  <p>Size: Medium</p>
                  <p>Color: {item.color}</p>
                  <strong>$49.99</strong>
                  <div className="quantity">
                    <button onClick={() =>
                      changeQuantity(item.id, -1)
                    }>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() =>
                      changeQuantity(item.id, 1)
                    }>
                      +
                    </button>
                  </div>
                  <button
                    className="remove"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="order-summary">
            <h2>ORDER SUMMARY</h2>
            <p>
              Subtotal:
              <span>${subtotal.toFixed(2)}</span>
            </p>
            <p>
              Shipping:
              <span>Free</span>
            </p>
            <p>
              Estimated Tax:
              <span>${tax.toFixed(2)}</span>
            </p>
            <hr />
            <h2>
              Total: ${total.toFixed(2)}
            </h2>
            <button
              className="checkout"
              onClick={() =>
                alert("Thank you for shopping with True Form!")
              }
            >
              PROCEED TO CHECKOUT
            </button>
            <p className="secure">
              Secure and encrypted checkout
            </p>
          </div>
        </div>
      )}
      <button className="continue" onClick={goShop}>
        ← Continue Shopping
      </button>
    </div>
  );
}
