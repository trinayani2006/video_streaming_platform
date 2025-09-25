import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const SignUp = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    // Mock signup logic
    console.log("Signing up:", email, password);
    setIsLoggedIn(true); // update login state
    navigate("/Movies");  // redirect to movies page
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form className="auth-form" onSubmit={handleSignUp}>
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
        <button type="submit">Sign Up</button>
      </form>
      <p>
        Already have an account?{" "}
        <span
          onClick={() => navigate("/signin")}
          style={{ color: "#e50914", cursor: "pointer" }}
        >
          Sign In
        </span>
      </p>
      <p>
        <span
          onClick={() => navigate("/")}
          style={{ color: "#e50914", cursor: "pointer" }}
        >
          Back to Home
        </span>
      </p>
    </div>
  );
};

export default SignUp;
