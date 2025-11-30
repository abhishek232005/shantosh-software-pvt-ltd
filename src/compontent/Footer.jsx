import React from "react";
import "../pages/Footer.css";
import logo from "../assets/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        
        <div className="footer-col company">
          <img
            src={logo}
            alt="logo"
            className="footer-logo"
          />
          <h3>Shantosh Software Pvt. Ltd.</h3>
          <p>
            We provide top-notch Salesforce Developers, Web Developers, and
            Software Development. Our mission is to deliver innovation with
            creativity.
          </p>
        </div>

        
        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
           <Link to={"/salesforce"}><li>Salesforce Development</li></Link> 
           <Link to={'/web-development'}><li>Web Development</li></Link> 
           <Link to={'/app-deve-view'}><li>App Developer</li></Link> 
           <Link to={'/desgin-dev'}><li>Desgin Developer</li></Link> 
           <Link to={'/digital-marketing'}><li>Digital Marketing</li></Link> 
           <Link to={'/ecommerce-view'}><li>E-Commerce Development</li></Link> 
           <Link to={'/ui-ux'}><li>UI/UX Designer</li></Link> 
          </ul>
        </div>

    
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <Link to={'/about'}><li>About Us</li></Link>
            <Link to={'/Portfolio'}><li>Portfolio</li></Link>
           <Link to={'/casestudy'}> <li>Case Study </li></Link>
           <Link to={'/contact'}><li>Contact</li></Link> 
          <Link to={'/services'}><li>Service</li></Link>  
          </ul>
        </div>

        <div className="footer-col contact">
          <h4>Contact Us</h4>
          <ul>
            <li>
              <FaMapMarkerAlt className="icon" /> Ajmer Road, Beawar, Rajasthan
            </li>
            <li>
              <FaPhoneAlt className="icon" /> +91 9024938477
            </li>
            <li>
              <FaEnvelope className="icon" /> support@shantoshsoftware.com
            </li>
          </ul>
          <div className="footer-socials">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Shantosh Software Pvt. Ltd. | All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
