import React, { useState } from "react";
import snakePlant from "../assets/images/snake-plant.jpg";
import peaceLily from "../assets/images/peace-lilly.jpg";
import aloeVera from "../assets/images/aloe-vera.jpg";
import pothos from "../assets/images/pothos.jpg";
import monstera from "../assets/images/monstera.jpg";
import fiddleLeafFig from "../assets/images/fiddle-leaf-fig.jpg";

const ProductListing = ({ addToCart }) => {
  const [disabledButtons, setDisabledButtons] = useState([]);

  const products = [
    { id: 1, name: "Snake Plant", price: 25, category: "Air-Purifying", image: snakePlant },
    { id: 2, name: "Peace Lily", price: 22, category: "Air-Purifying", image: peaceLily },
    { id: 3, name: "Aloe Vera", price: 20, category: "Medicinal", image: aloeVera },
    { id: 4, name: "Pothos", price: 18, category: "Medicinal", image: pothos },
    { id: 5, name: "Monstera", price: 30, category: "Decorative", image: monstera },
    { id: 6, name: "Fiddle Leaf Fig", price: 35, category: "Decorative", image: fiddleLeafFig },
  ];

  const categories = [...new Set(products.map((p) => p.category))];

  const handleAddToCart = (product) => {
    addToCart(product);
    setDisabledButtons((prev) => [...prev, product.id]);
  };

  // chunk products into 2 per row
  const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  return (
    <div>
      {categories.map((category) => {
        const categoryProducts = products.filter((p) => p.category === category);
        const rows = chunkArray(categoryProducts, 2);

        return (
          <div key={category}>
            <h2>{category}</h2>
            {rows.map((row, idx) => (
              <div key={idx} style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
                {row.map((product) => (
                  <div
                    key={product.id}
                    style={{
                      border: "1px solid #ccc",
                      padding: "10px",
                      borderRadius: "8px",
                      textAlign: "center",
                      flex: 1,
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      width="150"
                      height="150"
                      style={{ objectFit: "cover", borderRadius: "6px" }}
                    />
                    <h4>{product.name}</h4>
                    <p>${product.price.toLocaleString()}</p>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={disabledButtons.includes(product.id)}
                    >
                      {disabledButtons.includes(product.id) ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default ProductListing;
