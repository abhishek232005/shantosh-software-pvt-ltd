import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";

const SalesforceLightning = () => {
  return (

  <Container sx={{ py: 5 }}>
            <img style={{
              
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz2yXgjitQQd5PVRQqTJ8NakZwT34fUKtlYWsn6s2MvfOXhI6GII5LWkQ&s" alt="Apex Lightning Development" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Apex & Lightning Development
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Build modern Salesforce Lightning components, automation workflows,
        and complex backend logic using Apex, LWC, and Lightning Framework.
        We design fast, responsive, and scalable Salesforce apps.
            </Typography> <br />
            <Typography>
              Apex & Lightning Development are core components of Salesforce customization and application building. Apex is Salesforce’s programming language used for creating custom business logic, automating complex processes, and integrating external systems. It allows developers to write server-side code that runs directly on the Salesforce platform, ensuring powerful and efficient functionality. On the other hand, Lightning Development focuses on building dynamic, modern, and responsive user interfaces using the Lightning Component Framework. It enhances the user experience by enabling faster, interactive, and mobile-friendly applications within Salesforce.
              </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link> 
        </Container>

  );
};

export default SalesforceLightning;
