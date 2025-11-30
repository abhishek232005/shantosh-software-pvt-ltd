import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";

const SalesforceView = () => {
  return (
    <Container sx={{ py: 5 }}>
        <img style={{width:"600px", alignItems:"center",justifyItems:"center"
        }} src="https://amoyesystems.com/uploads/logistics_1753499880.jpg" alt="" />
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Salesforce Development Case Study
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This case study explores how our Salesforce customization and integration services helped
        a logistics company automate workflows, streamline customer data, and improve sales performance.
      </Typography> <br/>
      <Typography>
        A Salesforce Development Case Study illustrates how a business leveraged Salesforce to streamline operations, improve customer relationships, and boost overall productivity. It covers the complete process — from understanding client requirements and customizing Salesforce modules to integrating third-party tools and automating workflows. The case study highlights key challenges such as data management, sales tracking, or customer support inefficiencies, and explains how tailored Salesforce solutions addressed these issues. It often includes measurable results, such as faster lead conversions, improved customer satisfaction, and enhanced reporting capabilities. Overall, a Salesforce development case study demonstrates the power of CRM customization and how it helps businesses achieve scalable, data-driven growth.
      </Typography>
       <Link to="/contact">
        <ButtonBase className="contact-btn">Contact Now</ButtonBase>
      </Link>
    </Container>
  );
};

export default SalesforceView;
