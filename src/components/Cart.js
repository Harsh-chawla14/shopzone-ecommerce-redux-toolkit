import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";
import "../App.css";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const handleRemove = useCallback(
    (id) => {
      dispatch(removeFromCart(id));
    },
    [dispatch]
  );

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>🧾 Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            {item.name} - ${item.price}
            <button
              className="btn"
              onClick={() => handleRemove(item.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}

      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;