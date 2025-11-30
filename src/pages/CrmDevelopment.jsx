import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";

const CrmDevelopment = () => {
  return (

    <Container sx={{ py: 5 }}>
            <img style={{
              
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://t4.ftcdn.net/jpg/15/44/12/07/240_F_1544120795_yRy2XDKhRzkcWof6MMCLmGAAR3JHxdP0.jpg" alt="CRM Development" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                CRM Development Services
            </Typography>
            <Typography variant="body1" color="text.secondary">
                 We design and develop custom CRM systems that boost customer relationship
        management, automate data handling, and improve overall business efficiency.
        Our CRM systems are tailored for sales, support, lead tracking, and growth.
            </Typography> <br />
            <Typography>
                CRM Development Services focus on creating customized Customer Relationship Management systems that help businesses effectively manage interactions with customers, automate sales processes, and enhance overall productivity. A well-developed CRM centralizes all customer data — including contacts, leads, sales history, and communications — into a single platform, making it easier for teams to track relationships and deliver personalized experiences. By tailoring the CRM to specific business needs, companies can streamline workflows, improve customer engagement, and drive consistent growth.
                </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link>
        </Container>
  );
};

export default CrmDevelopment;
