import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";
const SalesforceIntegration = () => {
  return (
      <Container sx={{ py: 5 }}>
            <img style={{
              
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1C2W2GT9XvmOFEsocdWCKMtcD-PgIOoIn5-4V4wrwpJgOc23NM_6kupk&s" alt="Salesforce Integration" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Salesforce Integration Services
            </Typography>
            <Typography variant="body1" color="text.secondary">
                 Connect Salesforce with your apps, databases, and third-party tools.
        We provide secure, scalable, and real-time integration solutions using
        APIs, Middleware, MuleSoft, and REST services.
            </Typography> <br />
            <Typography>
                Salesforce Integration Services help businesses connect Salesforce with other applications, tools, and databases to create a seamless flow of data across all systems. This integration ensures that teams have access to real-time information, improving collaboration, decision-making, and overall efficiency. Common integrations include linking Salesforce with ERP systems, marketing automation tools, eCommerce platforms, and customer support software. By syncing data between platforms, businesses can eliminate manual data entry, reduce errors, and gain a complete 360° view of their customers.
            </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link>
        </Container>
  );
};

export default SalesforceIntegration;
