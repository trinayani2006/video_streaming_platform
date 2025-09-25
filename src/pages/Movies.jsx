import React from "react";
import { useNavigate } from "react-router-dom";
import MovieList from "../components/MovieList";
import ChatBox from "../components/ChatBox";

const Movies = () => {
  const navigate = useNavigate();

  // Function to handle "Watch" button click
  const handleWatch = (requireSubscription) => {
    if (requireSubscription) {
      navigate("/subscription"); // redirect to subscription
    } else {
      alert("Now playing!"); // or implement movie player
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Movies & Series</h1>
      <MovieList onWatch={handleWatch} />
      <ChatBox />
    </div>
  );
};

export default Movies;
