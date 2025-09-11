import React from "react";
import { Link } from "react-router-dom";

const Header = ({ cartItems }) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        borderBottom: "1px solid #ccc",
        marginBottom: "20px",
      }}
    >
      <h1>Houseplant Store</h1>
      <nav>
        <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
        <Link to="/cart">
          Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
};

export default Header;
