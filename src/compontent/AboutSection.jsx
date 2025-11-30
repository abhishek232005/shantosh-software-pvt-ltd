import React from "react";
import "../pages/AboutSection.css";
import growthImage from "../assets/growthImage.jpg";

const AboutSection = () => {
  return (
    <section className="about-section">


      <div className="about-top">
        <div className="about-left">
          <h4 className="section-title">WHO WE ARE</h4>
          <h1 className="main-heading">
            Your Partner in <br /> <span>Salesforce & Development</span>
          </h1>
          <p className="description">
            At Synergy Systems, we are a growth partner for businesses ready to
            revolutionize future technology design and performance marketing to
            craft digital solutions that attract clients, convert leads, and
            accelerate growth.
          </p>
          <p className="description">
            What sets us apart is our commitment to quality, clarity, and
            long-term value. Every client we design—whether a website, funnel,
            or ad campaign—is optimized for measurable results and ROI.
          </p>
        </div>

        <div className="about-right">
          <div className="stats-card">
            <div className="icon-circle">
              <i className="fas fa-project-diagram"></i>
            </div>
            <div className="stats-text">
              <h2>10+</h2>
              <p>Served Web Projects</p>
            </div>
          </div>
          <img src={growthImage} alt="Growth" className="about-image" />
        </div>
      </div>

      <div className="mission-container">
        <div className="mission-left">
          <img src={"https://amoyesystems.com/front/assets/img/faq/faq-img-1.png"} alt="Mission" className="mission-img" />
          <div className="overlay-icon">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Innovation"
            />
          </div>
        </div>

        <div className="mission-right">
          <h4 className="section-title">MISSION STATEMENT</h4>
          <h2 className="main-heading">Connecting the Dots of Innovation</h2>

          <div className="points">
            <div className="point">
              <h5>Vision</h5>
              <p>
                To become a globally trusted name for high-performance software
                development.
              </p>
            </div>
            <div className="point">
              <h5>Mission</h5>
              <p>
                To empower forward-thinking businesses with powerful,
                cost-effective solutions that solve real problems, drive
                efficiency, and scale with them.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="serve-container">
        <div className="serve-left">
          <img src={"data:image/jpeg;base64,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"} alt="Who We Serve" className="serve-img" />
          <div className="serve-card">
            <div className="card-icon">👥</div>
            <div>
              <h4>15+</h4>
              <p>Industries Served</p>
            </div>
          </div>
        </div>

        <div className="serve-right">
          <h4 className="section-title">WHO WE SERVE</h4>
          <h2 className="main-heading">
            Built for Visionaries. <br /> Trusted by Businesses.
          </h2>
          <p className="description">
            Our clients range from ambitious founders launching their first SaaS
            product to enterprise marketing teams and internal systems.
          </p>

          <ul className="serve-list">
            <li> Product managers scaling MVPs</li>
            <li> Entrepreneurs seeking performance web apps</li>
            <li> Agencies and consultants needing white-label development</li>
            <li> Transparent working practices with results-driven approach</li>
          </ul>
        </div>
      </div>

    </section>
  );
};

export default AboutSection;
