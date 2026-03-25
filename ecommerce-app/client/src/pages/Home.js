import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Home() {

  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const productsPerPage = 6;

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        setProducts(res.data.products || res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const addToCart = async (productId) => {
    try {

      await API.post("/cart/add", {
        productId: productId,
        quantity: 1
      });

      

    } catch (error) {
      alert("You must login first");
    }
  };

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "all" ? true : product.category === category
    );

  const startIndex = (page - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <div style={{ padding: "20px" }}>

      <h2>Products</h2>

      {/* CATEGORY BUTTONS */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setCategory("all")}>All</button>
        <button onClick={() => setCategory("laptop")}>Laptops</button>
        <button onClick={() => setCategory("phone")}>Phones</button>
      </div>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
          width: "300px"
        }}
      />

      {/* PRODUCTS GRID */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>

        {currentProducts.map((product) => (

          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "220px",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              textAlign: "center",
              background: "#fff"
            }}
          >

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />

            <Link to={`/product/${product._id}`}>
              <h3 style={{ fontSize: "16px" }}>
                {product.name}
              </h3>
            </Link>

            <p>Price: ₹{product.price}</p>

            <button
              onClick={() => addToCart(product._id)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                background: "#ff9900",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

      {/* PAGINATION */}
      <div style={{ marginTop: "20px" }}>

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page * productsPerPage >= filteredProducts.length}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Home;