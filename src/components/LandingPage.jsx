import React from "react";
import { Link } from "react-router-dom";
import landingImage from "../assets/images/landing-background.jpg";

const LandingPage = () => {
  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: `url(${landingImage})`,
        backgroundSize: "cover",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <h1>Houseplant Online Store</h1>
      <p>Your one-stop shop for beautiful indoor plants that purify air and decorate your home.</p>
      <Link
        to="/products"
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#4caf50",
          color: "#fff",
          borderRadius: "5px",
          textDecoration: "none",
        }}
      >
        Get Started
      </Link>
    </div>
  );
};

export default LandingPage;
