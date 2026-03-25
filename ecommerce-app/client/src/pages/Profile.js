import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/profile", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      setUser(res.data);
    })
    .catch(err => {
      console.log(err);
    });

  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>

      <h2>User Profile</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>

      {/* ADMIN LINKS */}
      {user.role === "admin" && (
        <div>
          <h3>Admin Panel</h3>

          <a href="/admin/add-product">Add Product</a>
          <br />
          <a href="/admin/products">Manage Products</a>
        </div>
      )}

      {/* USER ORDERS */}
      <h3>Your Orders</h3>

      {user.orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        user.orders.map(order => (
          <div key={order._id}>

            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Total:</b> ₹{order.totalPrice}</p>
            <p><b>Status:</b> {order.status}</p>

            <hr />

          </div>
        ))
      )}

    </div>
  );
}

export default Profile;