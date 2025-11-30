import React from "react";
import "../pages/viewservices.css";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

import service1 from "../assets/service1.jpeg";
import service2 from "../assets/service2.jpeg";
import service3 from "../assets/service3.jpg";
import service4 from "../assets/service4.jpg"
import { Link } from "react-router-dom";

const Viewservices = () => {
  return (
    <section className="services-page">
      <div className="services-header">
        <h2 className="services-title">
          Engineering digital platforms that drive results, scale with your ambition, and stand the test of time.
        </h2>
        <p className="services-description">
          At Synergy Systems, we specialize in crafting high-performance web applications, intelligent software
          products, and future-ready systems for modern businesses. Whether you're a funded startup or an enterprise in
          need of scalable solutions, we bring deep technical expertise and a strategic mindset to every engagement.
        </p>
      </div>

      <div className="services-subsection">
        <h2>Web & Software Development</h2>
        <h4>Build custom systems that move your business forward.</h4>
        <p>
          We engineer web applications tailored to your business goals, user needs, and operational complexity. From
          rapid MVPs to enterprise-scale platforms, we combine design, development, and systems thinking to deliver real
          business impact.
        </p>
      </div>

      <div className="services-grid">
        {[
          {
            img: service1,
            title: "Premium Website Design & Development",
            link:"/premium-web-design",
            text: "Crafting visually stunning, high-performance websites that make your brand stand out.",
          },
          {
            img: service2,
            title: "Custom Web Application Development",
            link:"/custom-web-apps",
            text: "Building scalable, secure, and fast custom applications tailored to your business workflow.",
          },
          {
            img: service3,
            title: "Custom CRM Development Services",
            link:"/crm-development",
            text: "Developing tailored CRM systems to streamline customer interactions and boost productivity.",
          },
          {
            img: service4,
            title: "AI Agent Development Services",
            link:"/ai-agents",
            text: "Empowering your business with intelligent AI automation and conversational solutions.",
          },
          {
            img: "https://media.istockphoto.com/id/2186780924/photo/software-developers-working-together-on-code-in-modern-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=pWNVU-dgYZ0F7WtW2B13secPzTIYFvkz9tHs2obMnyk=",
            title: "Progressive & Mobile-First Web Development",
            link:"/pwa-development",
            text: "Optimized solutions that ensure seamless performance across all devices and screen sizes.",
          },
          {
            img: "https://media.istockphoto.com/id/2210884541/photo/ux-ui-development-along-with-web-design-to-develop-mobile-and-laptop-app-interface-layout.webp?a=1&b=1&s=612x612&w=0&k=20&c=KTDhRLzwXr6t2i44KLSB35hVKnHSHyi5QpEKW5GCUlY=",
            title: "UI/UX Design for Web Applications",
            link:"/ui-ux",
            text: "Delivering intuitive and modern interfaces focused on user engagement and satisfaction.",
          },
          {
            img: "https://amoyesystems.com/uploads/ai-development_1753431486.webp",
            title: "AI Agent Development Services",
            link:"/ai-agents",
            text: "Empower your business with intelligent automation through our AI Agent Development Services. We specialize in creating smart, self-learning agents that understand natural language, make decisions, and perform complex tasks — just like a human assistant."
          },
           {
            img: "https://amoyesystems.com/uploads/responsive_design_1753435095.webp",
            title: "Progressive & Mobile-First Web Development",
            link:"/pwa-development",
            text: "Deliver fast, reliable, and engaging user experiences with our Progressive and Mobile-First Web Development Services. We build modern web applications designed to perform flawlessly across all devices — from smartphones and tablets to desktops."
          }

        ].map((service, index) => (
          <Card className="service-card" key={index}>
            <Card.Img variant="top" src={service.img} className="service-img" />
            <Card.Body>
              <Card.Title>{service.title}</Card.Title>
              <Card.Text>{service.text}</Card.Text>
              <button 
  as={Link} 
  to={service.link} 
  
  variant="primary" className="primary-btn"
>
  Read More
</button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Viewservices;
