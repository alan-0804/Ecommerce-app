import React, { useState } from "react";
import API from "../services/api";

function AdminAddProduct() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [stock, setStock] = useState("");

  const addProduct = async (e) => {
    e.preventDefault();

    try {

      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("stock", stock);
      formData.append("image", image);

      await API.post("/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Product added successfully!");

      setName("");
      setPrice("");
      setDescription("");
      setStock("");
      setImage(null);

    } catch (error) {
      console.log(error);
      alert("Only admin can add products");
    }
  };

  return (
    <div className="container">

      <h2>Add New Product</h2>

      <form className="card" onSubmit={addProduct}>

        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">
          Add Product
        </button>

      </form>

    </div>
  );
}

export default AdminAddProduct;