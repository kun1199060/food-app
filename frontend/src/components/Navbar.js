import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ user, setUser, cartCount }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo" onClick={() => navigate("/")}>
        <span className="logo-icon">🍔</span>
        <span className="logo-text">QuickBite</span>
      </div>

      {/* Location */}
      <div className="navbar-location">
        <span className="location-pin">📍</span>
        <div className="location-text">
          <span className="location-label">Deliver to</span>
          <span className="location-value">Mathura, UP</span>
        </div>
        <span className="location-arrow">▼</span>
      </div>

      {/* Search */}
      <div className="navbar-search">
        <span className="search-icon-nav">🔍</span>
        <input
          type="text"
          placeholder="Search for food, restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Right Links */}
      <div className="navbar-links">
        {user ? (
          <>
            <span className="user-greeting">Hi, {user.name}!</span>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/signup" className="nav-link signup">Sign Up</Link>
          </>
        )}
        <Link to="/cart" className="cart-link">
          🛒 Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;