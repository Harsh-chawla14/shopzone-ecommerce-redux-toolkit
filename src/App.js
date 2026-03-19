import React, { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  // ✅ Page state (Home / Cart)
  const [page, setPage] = useState("home");

  return (
    <div
      style={{
        background: darkMode ? "#121212" : "#f9f9f9",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
      }}
    >
      {/* ✅ Navbar with page control */}
      <Navbar setPage={setPage} />

      {/* ✅ Page Routing */}
   {page === "home" && (
  <div style={{ display: "flex" }}>
    <div style={{ width: "20%" }}>
      <Sidebar />
    </div>

    <div style={{ width: "80%" }}>
      <ProductList />
    </div>
  </div>
)}

      {page === "cart" && <Cart />}
    </div>
  );
}

export default App;