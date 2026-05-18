import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AuthForm.css";

function Signup({ showToast }) {
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const strength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 ? 2 : 3;

  const strengthLabel = ["", "Weak", "Good", "Strong"];
  const strengthColor = ["", "#ef4444", "#f5a623", "#22c55e"];

  const handleSignup = async () => {
    if (!name || !email || !password) {
      showToast && showToast("Please fill all fields! ⚠️", "error");
      return;
    }
    if (password.length < 6) {
      showToast && showToast("Password too short! Min 6 characters. ⚠️", "error");
      return;
    }
    setLoading(true);
    try {
      const res  = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast && showToast("Account created! Redirecting to login... ✅", "success");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        showToast && showToast(data.message || "Signup failed!", "error");
      }
    } catch {
      showToast && showToast("Cannot connect to server. ❌", "error");
    }
    setLoading(false);
  };

  // Signup successful ke baad:
if (res.ok) {
  localStorage.setItem("kkj-token", data.token);
  showToast && showToast("Account created! ✅", "success");
  setUser(data.user);
  navigate("/home");
}

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-brand">🍽️ Khana Khalo Ji</div>
          <h2>Join 10 lakh+ food lovers.</h2>
          <p>Sign up free and get 50% off on your first order with code FIRST50.</p>
          <div className="auth-perks">
            <div className="perk"><span>🎉</span><p>50% off first order</p></div>
            <div className="perk"><span>🚀</span><p>Free delivery</p></div>
            <div className="perk"><span>📱</span><p>Track live orders</p></div>
            <div className="perk"><span>💳</span><p>Safe payments</p></div>
          </div>
          <div className="auth-food-icons">🍔 🍕 🍝 🍜 🍣</div>
        </div>
      </div>

      {/* Right panel */}
      <div className="auth-right">
        <div className="auth-box">
          <div className="auth-box-header">
            <h2>Create account</h2>
            <p>It's free and takes 30 seconds</p>
          </div>

          <div className="input-group">
            <label>Full name</label>
            <div className="input-wrap">
              <span className="input-icon">👤</span>
              <input type="text" placeholder="Rahul Sharma"
                value={name} onChange={e => setName(e.target.value)} />
            </div>
          </div>

          <div className="input-group">
            <label>Email address</label>
            <div className="input-wrap">
              <span className="input-icon">✉️</span>
              <input type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔑</span>
              <input
                type={showPass ? "text" : "password"}
                placeholder="Min 6 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSignup()}
              />
              <span className="eye-btn" onClick={() => setShowPass(!showPass)}>
                {showPass ? "🙈" : "👁️"}
              </span>
            </div>

            {/* Password strength */}
            {password.length > 0 && (
              <div className="strength-wrap">
                <div className="strength-bar">
                  {[1,2,3].map(i => (
                    <div key={i} className="strength-seg"
                      style={{ background: i <= strength ? strengthColor[strength] : "#2a2a2a" }}
                    ></div>
                  ))}
                </div>
                <span style={{ color: strengthColor[strength], fontSize: "11px", fontWeight: 700 }}>
                  {strengthLabel[strength]}
                </span>
              </div>
            )}
          </div>

          <button className="auth-btn" onClick={handleSignup} disabled={loading}>
            {loading ? <span className="spinner"></span> : "Create Account →"}
          </button>

          <div className="auth-divider"><span>or</span></div>

          <p className="auth-switch">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login here</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;