import React from "react";
import "../pages/HeroSection.css";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="overlay"></div>
      <div className="hero-content">
        <h1>Empowering SalesForce Innovation</h1>
        <p>
          We deliver creative Salesforce software solutions that transform ideas into web devlopment
          excellence.
        </p>
        <Link to={'/contact'}><button className="primary-btn">Explore Our Work</button></Link>
      </div>
    </section>
  );
};

export default HeroSection;
