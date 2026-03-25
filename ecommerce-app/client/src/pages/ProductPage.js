import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function ProductPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">

      <h2>Products</h2>

      <div className="product-grid">

        {products.map((product) => (
          <div className="product-card" key={product._id}>

            <img
              src={`http://localhost:5000/${product.image}`}
              alt={product.name}
            />

            <div className="product-info">

              <h3>{product.name}</h3>

              <p className="product-price">
                ₹{product.price}
              </p>

              <Link to={`/product/${product._id}`}>
                <button>View Product</button>
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductPage;