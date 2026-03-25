import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: ""
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  const placeOrder = async () => {
    try {
      await API.post("/orders", {
        shippingAddress: address,
        paymentMethod: paymentMethod
      });

      alert("Order placed successfully!");

      navigate("/orders");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h2>Checkout</h2>

      {/* Address Section */}
      <h3>Shipping Address</h3>

      <input
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="address"
        placeholder="Address"
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="city"
        placeholder="City"
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="postalCode"
        placeholder="Postal Code"
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="country"
        placeholder="Country"
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      {/* Payment Section */}
      <h3>Payment Method</h3>

      <label>
        <input
          type="radio"
          value="COD"
          checked={paymentMethod === "COD"}
          onChange={(e) => setPaymentMethod(e.target.value)}
        />
        Cash On Delivery
      </label>

      <br />

      <label>
        <input
          type="radio"
          value="Online"
          onChange={(e) => setPaymentMethod(e.target.value)}
        />
        Online Payment
      </label>

      <br />

      {/* Place Order */}
      <button
        onClick={placeOrder}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default CheckoutPage;