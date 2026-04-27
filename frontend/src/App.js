import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CartPage from "./pages/CartPage";
import OrderSuccess from "./pages/OrderSuccess";
import "./styles/App.css";

function App() {
  const [user, setUser]           = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (food) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === food.id);
      if (exists) return prev.map(i => i.id === food.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  return (
    <Router>
      <div className="app">
        <Navbar user={user} setUser={setUser} cartCount={cartItems.reduce((t, i) => t + i.quantity, 0)} />
        <Routes>
          <Route path="/"              element={<Home addToCart={addToCart} user={user} />} />
          <Route path="/login"         element={<Login setUser={setUser} />} />
          <Route path="/signup"        element={<Signup />} />
          <Route path="/cart"          element={<CartPage cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;