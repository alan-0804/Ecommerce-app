import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function Navbar() {

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null); // ✅ store user

  useEffect(() => {

    if (token) {

      // GET CART COUNT
      API.get("/cart")
        .then((res) => {
          setCartCount(res.data.length);
        })
        .catch((err) => console.log(err));

      // GET USER PROFILE ✅
      API.get("/users/profile")
        .then((res) => {
          setUser(res.data);
        })
        .catch((err) => console.log(err));
    }

  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2>E-Commerce</h2>

      <div>

        <Link to="/">Home</Link>

        {token && (
          <>
            <Link to="/cart">
              Cart ({cartCount})
            </Link>

            <Link to="/orders">
              Orders
            </Link>

            {/* ✅ PROFILE LINK */}
            <Link to="/profile">
              👤 {user?.name || "Profile"}
            </Link>
          </>
        )}

        {!token && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {/* ✅ ADMIN LINKS (ONLY IF ADMIN) */}
        {token && user?.role === "admin" && (
          <>
            <Link to="/admin/add-product">
              Add Product
            </Link>

            <Link to="/admin/products">
              Manage Products
            </Link>
          </>
        )}

        {token && (
          <button onClick={logout}>
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;