import React from "react";
import ReactDOM from "react-dom/client";
import "./main.css";

const products = [
  { productName: "Mobile", price: 35000, rating: 4 },
  { productName: "TV", price: 26000, rating: 4.5 },
  { productName: "Watch", price: 5600, rating: 5 },
  { productName: "dry Iron", price: 500, rating: 3.7 },
  { productName: "Laptop", price: 45000, rating: 4.2 },
];

ReactDOM.createRoot(document.getElementById("root")).render(
  <article className="product-container">
    <h2>Products</h2>
    <ul className="product-list">
      {products.map((product, index) => (
        <li key={index} className="product-card">
          <h3>Product Name: {product.productName}</h3>
          <p>Price: ${product.price.toFixed(2)}</p>
          <p>Rating: {product.rating}</p>
          <button className="add-btn">Add to Cart</button>
        </li>
      ))}
    </ul>
  </article>
);
