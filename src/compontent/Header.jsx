import React, { useState } from "react";
import "../pages/Header.css";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { FaFolderOpen, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [showServices, setShowServices] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="header">
      <div className="header-container">

        
        <div className="logo-section">
          <Link to="/">
            <img src={logo} alt="Logo" className="logo" />
          </Link>
          <Link to="/">
            <h2 className="company-name">Shantosh Software Pvt. Ltd.</h2>
          </Link>
        </div>

        
        <div className="mobile-menu-icon" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <FaTimes /> : <FaBars />}
        </div>

        
        <nav className={`nav-links ${mobileMenu ? "nav-active" : ""}`}>
          <Link to="/" onClick={() => setMobileMenu(false)}>Home</Link>
          <Link to="/about" onClick={() => setMobileMenu(false)}>About Us</Link>

          
          <div
            className="dropdown"
            onMouseEnter={() => !mobileMenu && setShowServices(true)}
            onMouseLeave={() => !mobileMenu && setShowServices(false)}
            onClick={() => mobileMenu && setShowServices(!showServices)}
          >
            <p className="dropdown-toggle">Services ▾</p>

            {(showServices || mobileMenu) && (
              <div className="mega-dropdown">

                <div className="column">
                  <h4>Salesforce Development</h4>
                  <Link to="/salesforcecustom">Salesforce Custom Development</Link> 
                  <Link to="/salesforce-integration">Salesforce Integration</Link>
                  <Link to="/salesforce-lightning">Apex & Lightning Development</Link>
                  <Link to="/salesforce-migration">Data Migration</Link>
                  <Link to="/salesforce-support">Support & Maintenance</Link>
                </div>

                <div className="column">
                  <h4>Web Development</h4>
                  <Link to="/premium-web-design">Premium Website Design</Link>
                  <Link to="/custom-web-apps">Custom Web Application Development</Link>
                  <Link to="/crm-development">CRM Development</Link>
                  <Link to="/ai-agents">AI Agent Development</Link>
                  <Link to="/pwa-development">Progressive & Mobile-First Development</Link>
                  <Link to="/ui-ux">UI/UX Design Services</Link>
                </div>

                <div className="column">
                  <h4>Business Solutions</h4>
                  <Link to="/digital-marketing">Digital Marketing</Link>
                  <Link to="/ecommerce-view">E-Commerce Development</Link>
                  <Link to="/api-automation">Automation & API Integration</Link>
                  <Link to="/maintenance">Maintenance & Growth</Link>
                  <Link to="/consulting">Digital Transformation Consulting</Link>
                </div>

              </div>
            )}
          </div>

          <Link to="/portfolio" onClick={() => setMobileMenu(false)}>Portfolio</Link>
          <Link to="/casestudy" onClick={() => setMobileMenu(false)}>Case Study</Link>

          
          <div className="project-box">
            <FaFolderOpen className="project-icon" />
            <Link to="/project" className="project-text">Project</Link>
          </div>

          
          <div className="contact-inform">
            <div className="call-icon">📞</div>
            <div>
              <p className="help-text">Need help?</p>
              <p className="phone-number">+91 87692 41805</p>
            </div>
          </div>

        </nav>

      </div>
    </header>
  );
};

export default Header;
