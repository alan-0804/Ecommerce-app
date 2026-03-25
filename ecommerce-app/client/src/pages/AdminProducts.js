import React, { useEffect, useState } from "react";
import API from "../services/api";

function AdminProducts() {

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {

      const res = await API.get("/products");
      setProducts(res.data.products || res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {

      await API.delete(`/products/${id}`);

      alert("Product deleted");

      fetchProducts();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{padding:"20px"}}>

      <h2>Admin Products</h2>

      {products.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px"
          }}
        >

          <h3>{product.name}</h3>

          <p>Price: ₹{product.price}</p>

          <button onClick={() => deleteProduct(product._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default AdminProducts;