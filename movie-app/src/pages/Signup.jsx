import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./signup.css"; // reuse same CSS

export default function Signup() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    try{

      await API.post("/signup",{
        name,
        email,
        password
      });

      alert("Signup successful");
      navigate("/login");

    }catch(error){
      console.error("Signup error:",error);
      alert("Signup failed");
    }
  };

  return (
    <div className="page">

      <div className="loginCard">

        <h2 className="title">Signup</h2>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit" className="loginButton">
            <span>Signup</span>
          </button>

        </form>

      </div>

    </div>
  );
}