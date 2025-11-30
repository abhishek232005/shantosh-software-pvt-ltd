import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";

const CustomWebApp = () => {
  return (

      <Container sx={{ py: 5 }}>
            <img style={{
              
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://images.unsplash.com/photo-1730130054404-c2bd8e7038c2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdlYiUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" alt="Custom Web App" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Custom Web Application Development
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Build scalable and secure custom web applications designed to automate
        business workflows, enhance productivity, and ensure high-performance
        across platforms. From MVPs to enterprise-level platforms — we deliver it all.
            </Typography> <br />
            <Typography>
                Custom Web Application Development focuses on building tailored digital solutions designed to meet specific business requirements and goals. Unlike off-the-shelf software, custom web applications are developed from the ground up to align perfectly with a company’s processes, workflows, and customer needs. This approach allows businesses to create unique, scalable, and secure applications that offer superior performance and flexibility. From internal management systems to customer-facing portals, every feature is designed to enhance efficiency and deliver measurable value.
              </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link> 
        </Container>
  );
};

export default CustomWebApp;
