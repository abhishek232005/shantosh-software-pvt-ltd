import React from "react";
import "../pages/Services.css";
// import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import service1 from "../assets/service1.jpeg";
import service2 from "../assets/service2.jpeg";
import service3 from "../assets/service3.jpg";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="services-container">
        <h2>Our Services</h2>
        <p className="services-subtext">
          We provide innovative and high-quality solutions to help your business grow digitally.
        </p>

        <div className="services-grid">
          
          <Card className="service-card">
            <Card.Img variant="top" src={service1} alt="Salesforce Development" />
            <Card.Body>
              <Card.Title>Salesforce Development</Card.Title>
              <Card.Text>
                Custom Salesforce CRM solutions that enhance your workflow and
                increase productivity.
              </Card.Text>
             <Link to={'/salesforce'}><button className="primary-btn" variant="primary">Learn More</button></Link>
            </Card.Body>
          </Card>

          
          <Card className="service-card">
            <Card.Img variant="top" src={service2} alt="MERN Stack Development" />
            <Card.Body>
              <Card.Title>Web Development</Card.Title>
              <Card.Text>
                Building modern, fast, and scalable web apps using MongoDB,
                Express, React, and Node.js.
              </Card.Text>
             <Link to={'/web-development'}><button className="primary-btn" variant="primary">Learn More</button></Link> 
            </Card.Body>
          </Card>

          
          <Card className="service-card">
            <Card.Img variant="top" src={service3} alt="Web Design" />
            <Card.Body>
              <Card.Title>App Development</Card.Title>
              <Card.Text>
                Creative and responsive App Development that captivates your
                audience and strengthens your brand.
              </Card.Text>
             <Link to={'/app-deve-view'}><button className="primary-btn" variant="primary">Learn More</button></Link> 
            </Card.Body>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;
