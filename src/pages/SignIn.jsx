import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();
    // Here you can add signin logic (validation, API call, etc.)
    // After signin, redirect to Movies
    navigate("/Movies");
  };

  return (
    <div className="auth-container">
      <h2>Sign In</h2>
      <form className="auth-form" onSubmit={handleSignIn}>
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
        <button type="submit">Sign In</button>
      </form>
      <p>
        Don't have an account? <span onClick={() => navigate("/signup")} style={{cursor: "pointer", color:"#e50914"}}>Sign Up</span>
      </p>
      <p>
        <span onClick={() => navigate("/")} style={{cursor: "pointer", color:"#e50914"}}>Back to Home</span>
      </p>
    </div>
  );
};

export default SignIn;
