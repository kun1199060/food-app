import React, { useState } from "react";
import "../styles/FoodCard.css";

function FoodCard({ food, addToCart, user }) {
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    if (!user) { alert("Please login to add items!"); return; }
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="food-card">
      <div className={`veg-indicator ${food.veg ? "veg" : "nonveg"}`}>
        <span></span>
      </div>

      {food.tag && <div className="food-tag">{food.tag}</div>}

      {/* Real image */}
      <div className="food-img-area">
        {imgError ? (
          <span className="food-emoji-fallback">{food.emoji}</span>
        ) : (
          <img
            src={food.image}
            alt={food.name}
            className="food-img"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      <div className="food-body">
        <div className="food-meta-row">
          <span className="food-rating">⭐ {food.rating}</span>
          <span className="food-time">🕐 {food.time} min</span>
        </div>
        <h3 className="food-name">{food.name}</h3>
        <p className="food-desc">{food.desc}</p>
        <div className="food-footer">
          <span className="food-price">₹{food.price}</span>
          <button className={`add-btn ${added ? "added" : ""}`} onClick={handleAdd}>
            {added ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;