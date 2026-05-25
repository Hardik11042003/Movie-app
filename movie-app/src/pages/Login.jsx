import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const res = await API.post("/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      navigate("/");

    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="page">
      <div className="loginCard">
        <h2 className="title">Login</h2>
        
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <button type="submit" className="loginButton">
            <span>Login</span>
          </button>
        </form>
        
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <p style={{ color: "#9ca3af", fontSize: "14px" }}>
            Don't have an account?
          </p>
          <button 
            onClick={() => navigate("/signup")} 
            style={{
              background: "transparent",
              border: "1px solid #00f7ff",
              color: "#00f7ff",
              padding: "8px 16px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              marginTop: "8px",
              transition: "all 0.3s ease"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "#00f7ff";
              e.target.style.color = "#111827";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#00f7ff";
            }}
          >
            Signup
          </button>
        </div>
      </div>
    </div>
  );
}