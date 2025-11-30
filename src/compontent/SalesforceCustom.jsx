import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";
const SalesforceCustom = () => {
  return (
    <Container sx={{ py: 5 }}>
            <img style={{
              
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd57bpTL-elXfBLvDPr_DQyH7qkpvqofxggESsh-7G2fPaRpCUAQWofoA&s" alt="" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Salesforce Custom Development
            </Typography>
            <Typography variant="body1" color="text.secondary">
                We build tailored Salesforce solutions to streamline your workflows,
        automate processes, and improve customer experience. Our expert team
        customizes Salesforce clouds to fit your business model.
            </Typography> <br />
            <Typography>
              Salesforce Custom Development focuses on tailoring the Salesforce platform to meet the unique needs of a business. Instead of relying solely on standard Salesforce features, custom development allows organizations to build personalized modules, workflows, and dashboards that align with their specific processes. This includes creating custom objects, triggers, Apex classes, Visualforce pages, and Lightning components to enhance functionality and improve user experience. By customizing Salesforce, businesses can optimize sales, marketing, and customer service operations to fit their exact requirements.
            </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link>
        </Container>


  
  );
};

export default SalesforceCustom;
