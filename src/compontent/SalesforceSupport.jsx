import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material"
import { Link } from "react-router-dom";

const SalesforceSupport = () => {
  return (


 <Container sx={{ py: 5 }}>
      <img style={{

        width: "600px", alignItems: "center", justifyItems: "center"
      }} src="https://t3.ftcdn.net/jpg/15/09/28/00/240_F_1509280022_lIuISGl4nGlYczxJiMk3OMmwxTBVmC9R.jpg" alt="Salesforce Support" />
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Salesforce Support & Maintenance
      </Typography>
      <Typography variant="body1" color="text.secondary">
         Keep your Salesforce org running smoothly with our dedicated support
        services. We handle updates, bug fixing, automation tuning, and performance optimization.
      </Typography> <br />
      <Typography>
        Salesforce Support & Maintenance services ensure that the Salesforce platform runs smoothly, securely, and efficiently after deployment. These services include regular system monitoring, bug fixing, performance optimization, and implementing updates or enhancements as needed. With ongoing support, businesses can quickly resolve issues, prevent downtime, and ensure that Salesforce continues to meet evolving business requirements. Support teams also assist users with training, troubleshooting, and best practices to improve productivity and user satisfaction.
        </Typography>
       <Link to="/contact">
        <ButtonBase className="contact-btn">Contact Now</ButtonBase>
      </Link>
    </Container>
  );
};

export default SalesforceSupport;
