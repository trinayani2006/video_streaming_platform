import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/about.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-container">
      <h1>About StreamingHub</h1>
      <p>
        StreamingHub is your one-stop platform to enjoy movies, web series, anime,
        and exclusive content. Sign up to start your journey into endless
        entertainment!
      </p>
      <button onClick={() => navigate("/")} className="back-button">
        Back to Home
      </button>
    </div>
  );
};

export default About;
