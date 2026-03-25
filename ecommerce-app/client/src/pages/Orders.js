import React, { useEffect, useState } from "react";
import API from "../services/api";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const fetchOrders = async () => {
      try {

        const res = await API.get("/orders");
        setOrders(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();

  }, []);

  return (
    <div style={{padding:"20px"}}>
      <h2>Your Orders</h2>

      {orders.map((order) => (
        <div key={order._id} style={{border:"1px solid #ccc", margin:"10px", padding:"10px"}}>

          <h4>Order ID: {order._id}</h4>

          {order.items.map((item) => (
            <div key={item.product._id}>
              <p>{item.product.name}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
          ))}

        </div>
      ))}

    </div>
  );
}

export default Orders;