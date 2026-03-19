import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCategory, setMaxPrice } from "../features/filter/filterSlice";

const Sidebar = () => {
  const dispatch = useDispatch();

  // ✅ Get current price from global state
  const maxPrice = useSelector((state) => state.filter.maxPrice);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Filters</h3>

      {/* Category */}
     <select onChange={(e) => dispatch(setCategory(e.target.value))}>
  <option value="All">All</option>
  <option value="Electronics">Electronics</option>
  <option value="Fashion">Fashion</option>
  <option value="Accessories">Accessories</option>
  <option value="Home">Home</option>
</select>

      {/* Price Range */}
      <div style={{ marginTop: "20px" }}>
        <p>
          <strong>Max Price:</strong> ${maxPrice}
        </p>

        <input
          type="range"
          min="0"
          max="2000"
          value={maxPrice}
          onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
};

export default Sidebar;