import React from "react";
import "../pages/About.css";
import aboutImg from "../assets/aboutImg.jpeg";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">

        <div className="about-text">
          <h2 className="section-title">About Us</h2>
          <p>
            At <strong>Shantosh Software Pvt. Ltd.</strong>, we bring together
            technology and creativity to build digital solutions that make a
            difference. Our team of experienced developers, designers, and
            innovators deliver high-quality software, websites, and digital
            experiences that help brands grow and connect with their audience.
          </p>
          <p>
            We believe in innovation, quality, and customer satisfaction.
            Whether it's a custom web app, a mobile solution, or a brand
            transformation — we make sure every project is executed with
            excellence and precision.
          </p>
          <Link to={'/aboutsection'}>
            <button className="primary-btn">Read more</button>
          </Link>

        </div>


        <div className="about-image">
          <img
            src={aboutImg}
            alt="About Shantosh Software Pvt. Ltd."
          />
        </div>
      </div>
    </section>
  );
};

export default About;
