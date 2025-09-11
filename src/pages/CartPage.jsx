import React from "react";
import { useNavigate } from "react-router-dom";

const CartPage = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const increase = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
              <img src={item.image} alt={item.name} width="50" height="50" style={{ objectFit: "cover" }} />
              <p>{item.name}</p>
              <p>${item.price.toLocaleString()}</p>
              <button onClick={() => increase(item.id)}>+</button>
              <span>{item.quantity}</span>
              <button onClick={() => decrease(item.id)}>-</button>
              <button onClick={() => removeItem(item.id)}>Delete</button>
            </div>
          ))}
          <h3>Total: ${totalCost.toLocaleString()}</h3>
          <button onClick={() => alert("Coming Soon")}>Checkout</button>
          <button onClick={() => navigate("/products")}>Continue Shopping</button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
