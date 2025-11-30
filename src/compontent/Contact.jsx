import React, { useState } from "react";
import axios from "axios";
import "../pages/Contact.css";
import {  toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill required fields!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/contact", formData);

      if (res.data.success) {
        toast.success("Message Sent Successfully");

        setFormData({
          name: "",
          email: "",
          number: "",
          subject: "",
          message: "",
        });
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">

        <div className="contact-form">
          <p className="small-title">Talk To Us</p>
          <h2>Innovating Today. Leading Tomorrow.</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input 
                type="text" 
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
              />
              <input 
                type="email" 
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <input 
                type="text" 
                name="number"
                placeholder="Your Number"
                value={formData.number}
                onChange={handleChange}
              />
              <input 
                type="text" 
                name="subject"
                placeholder="Your Subject"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <textarea 
              name="message"
              placeholder="Your Details"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit" className="primary-btn">
              Send Now
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
