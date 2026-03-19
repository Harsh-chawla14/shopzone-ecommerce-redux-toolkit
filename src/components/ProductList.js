import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import productsData from "../data/products";
import "../App.css";

const ProductList = () => {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Global states
  const filters = useSelector((state) => state.filter);
  const darkMode = useSelector((state) => state.theme.darkMode);

  // ✅ 🎨 Category-based color function
  const getCardColor = (category) => {
    switch (category) {
      case "Electronics":
        return "#e3f2fd";
      case "Fashion":
        return "#fce4ec";
      case "Accessories":
        return "#e8f5e9";
      case "Home":
        return "#fff3e0";
      default:
        return "#ffffff";
    }
  };

  // ✅ Filter + search + optimization
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      return (
        (filters.category === "All" ||
          product.category === filters.category) &&
        product.price <= filters.maxPrice &&
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [search, filters]);

  return (
    <div>
      {/* 🔍 Search */}
      <input
        placeholder="Search products..."
        style={{
          padding: "10px",
          margin: "20px",
          width: "90%",
        }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ✅ Message */}
      {message && (
        <p style={{ marginLeft: "20px", color: "green" }}>{message}</p>
      )}

      {/* 🛍 Products */}
      <div className="products">
        {filteredProducts.map((product) => (
          <div
            className="card"
            key={product.id}
            style={{
              background: darkMode
                ? "#1e1e2f"
                : getCardColor(product.category),
              color: darkMode ? "#ffffff" : "#000000",
              border: darkMode ? "1px solid #333" : "none",
            }}
          >
            <h3>{product.name}</h3>

            {/* ✅ CATEGORY ADDED */}
            <p style={{ fontSize: "12px", opacity: 0.7 }}>
              {product.category}
            </p>

            <p>${product.price}</p>

            <button
              className="btn"
              onClick={() => {
                dispatch(addToCart(product));
                setMessage("Item added to cart ✅");
                setTimeout(() => setMessage(""), 2000);
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;