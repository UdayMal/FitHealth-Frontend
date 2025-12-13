import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="hero">
      <h1>Welcome to FitHealth</h1>
      <p>Your personalized fitness & diet planner with AI-powered recommendations.</p>
      <Link to="/formpage" className="cta-button">Get Started</Link>
    </section>
  );
};

export default Home;
