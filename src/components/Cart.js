import React from "react";

const Cart = ({ cartItems, onIncrement, onDecrement, onRemove, onBrowse }) => {
  const total = cartItems.reduce((sum, ci) => sum + ci.price * ci.qty, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Add something tasty from a restaurant to get started.</p>
          <button className="filter-btn" onClick={onBrowse}>
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      <div className="cart-list">
        {cartItems.map((ci) => (
          <div className="cart-item" key={ci.cartKey}>
            <div className="cart-item-info">
              <h3>{ci.name}</h3>
              <p className="cart-item-restaurant">from {ci.restaurantName}</p>
              <p className="cart-item-price">₹{ci.price} each</p>
            </div>

            <div className="qty-stepper">
              <button onClick={() => onDecrement(ci.cartKey)}>−</button>
              <span>{ci.qty}</span>
              <button onClick={() => onIncrement(ci.cartKey)}>+</button>
            </div>

            <div className="cart-item-subtotal">₹{ci.price * ci.qty}</div>

            <button className="remove-btn" onClick={() => onRemove(ci.cartKey)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <span>Total</span>
        <span>₹{total}</span>
      </div>

      <button className="back-btn" onClick={onBrowse}>
        ← Add more items
      </button>
    </div>
  );
};

export default Cart;
