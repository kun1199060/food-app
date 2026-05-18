import React, { useState, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CartPage from "./pages/CartPage";
import OrderSuccess from "./pages/OrderSuccess";
import LandingPage from "./pages/LandingPage";
import ProfilePage from "./pages/ProfilePage";
import MyOrders from "./pages/MyOrders";
import AddressPage from "./pages/AddressPage";
import Toast from "./components/Toast";
import FoodModal from "./components/FoodModal";
import "./styles/App.css";

function App() {
  const [user, setUser]           = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast]         = useState(null);
  const [modalFood, setModalFood] = useState(null);
  const [wishlist, setWishlist]   = useState(() => {
    const saved = localStorage.getItem("kkj-wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Show toast notification
  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  // Toggle wishlist
  const toggleWish = useCallback((foodId) => {
    setWishlist(prev => {
      const updated = prev.includes(foodId)
        ? prev.filter(id => id !== foodId)
        : [...prev, foodId];
      localStorage.setItem("kkj-wishlist", JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Add to cart
  const addToCart = useCallback((food) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === food.id);
      if (exists) return prev.map(i =>
        i.id === food.id ? { ...i, quantity: i.quantity + 1 } : i
      );
      return [...prev, { ...food, quantity: 1 }];
    });
  }, []);

  const cartCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  // Navbar component with all props
  const Nav = () => (
    <Navbar
      user={user}
      setUser={setUser}
      cartCount={cartCount}
      showToast={showToast}
    />
  );

  // Home page props
  const homeProps = {
    addToCart,
    user,
    showToast,
    onOpenModal: setModalFood,
    wishlist,
    toggleWish,
  };

  return (
    <Router>

      {/* Global Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Global Food Detail Modal */}
      {modalFood && (
        <FoodModal
          food={modalFood}
          onClose={() => setModalFood(null)}
          addToCart={addToCart}
          user={user}
          showToast={showToast}
        />
      )}

      <Routes>
        {/* Landing page — no navbar */}
        <Route path="/"
          element={<LandingPage />}
        />

        {/* Home */}
        <Route path="/home"
          element={<><Nav /><Home {...homeProps} /></>}
        />

        {/* Login */}
        <Route path="/login"
          element={<><Nav /><Login setUser={setUser} showToast={showToast} /></>}
        />

        {/* Signup */}
        <Route path="/signup"
          element={<><Nav /><Signup showToast={showToast} /></>}
        />

        {/* Cart */}
        <Route path="/cart"
          element={<><Nav /><CartPage cartItems={cartItems} setCartItems={setCartItems} showToast={showToast} /></>}
        />

        {/* Order Success */}
        <Route path="/order-success"
          element={<><Nav /><OrderSuccess /></>}
        />

        {/* Profile */}
        <Route path="/profile"
          element={<><Nav /><ProfilePage user={user} setUser={setUser} showToast={showToast} /></>}
        />

        {/* My Orders */}
        <Route path="/orders"
          element={<><Nav /><MyOrders user={user} /></>}
        />

        {/* Address */}
        <Route path="/address"
          element={<><Nav /><AddressPage user={user} showToast={showToast} /></>}
        />

      </Routes>
    </Router>
  );
}

export default App;