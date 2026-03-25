import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/cart")
      .then((res) => {
        setCartItems(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const removeFromCart = async (id) => {
    try {
      await API.delete(`/cart/${id}`);
      setCartItems(cartItems.filter((item) => item._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const updateQuantity = async (id, quantity) => {
    try {
      await API.put(`/cart/${id}`, { quantity });

      setCartItems(
        cartItems.map((item) =>
          item._id === id ? { ...item, quantity } : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {/* Empty Cart */}
      {cartItems.length === 0 && <p>Your cart is empty 🛒</p>}

      {/* Cart Items */}
      {cartItems.map((item) => (
        <div key={item._id} style={{ marginBottom: "15px" }}>
          <h3>{item.product.name}</h3>
          <p>Price: ₹{item.product.price}</p>

          <div>
            <button
              onClick={() =>
                item.quantity > 1 &&
                updateQuantity(item._id, item.quantity - 1)
              }
            >
              -
            </button>

            <span style={{ margin: "0 10px" }}>
              {item.quantity}
            </span>

            <button
              onClick={() =>
                updateQuantity(item._id, item.quantity + 1)
              }
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeFromCart(item._id)}
            style={{
              marginTop: "5px",
              padding: "5px 10px",
              background: "red",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Remove
          </button>
        </div>
      ))}

      {/* Checkout Section */}
      {cartItems.length > 0 && (
        <>
          <h3 style={{ marginTop: "20px" }}>
            Total: ₹{totalPrice}
          </h3>

          <button
            onClick={() => navigate("/checkout")}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#28a745",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;