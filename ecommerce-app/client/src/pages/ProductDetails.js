import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function ProductDetails() {

  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {

    const fetchProduct = async () => {
      try {

        const res = await API.get(`/products/${id}`);
        setProduct(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();

  }, [id]);

  const addToCart = async () => {
    try {

      await API.post("/cart/add", {
        productId: product._id,
        quantity: 1
      });

     

    } catch (error) {
      alert("Please login first");
    }
  };

  if (!product) return <h2>Loading product...</h2>;

  return (
    <div style={{display:"flex", gap:"40px", padding:"40px"}}>

      <img
        src={product.image}
        alt={product.name}
        style={{width:"300px", borderRadius:"10px"}}
      />

      <div>

        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h2>Price: ₹{product.price}</h2>

        <p>Stock: {product.stock}</p>

        <button onClick={addToCart}>
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetails;