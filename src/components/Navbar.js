import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";
import "../App.css";

const Navbar = ({ setPage }) => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <div
      className="navbar"
      style={{
        background: darkMode ? "#1e1e1e" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Logo */}
      <h2>🛒 ShopZone</h2>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "15px" }}>
        <button className="btn" onClick={() => setPage("home")}>
          Home
        </button>

        <button className="btn" onClick={() => setPage("cart")}>
          Cart
        </button>

        <button
          className="btn"
          onClick={() => dispatch(toggleTheme())}
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
};

export default Navbar;