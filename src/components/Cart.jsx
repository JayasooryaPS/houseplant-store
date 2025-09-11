import React from "react";

const Cart = ({ cartItems }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-component">
      <h3>Cart</h3>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price.toLocaleString()}
            </li>
          ))}
        </ul>
      )}
      <h4>Total: ${total.toLocaleString()}</h4>
    </div>
  );
};

export default Cart;
