import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";

const AppDevView = () => {
    return (
        <Container sx={{ py: 5 }}>
            <img style={{
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1470&auto=format&fit=crop" alt="" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                App Development Case Study
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Our team built a cross-platform mobile app using React Native, providing users
                with seamless performance, push notifications, and real-time data sync.
            </Typography> <br />
            <Typography>
                An App Development Case Study highlights the complete journey of transforming an idea into a fully functional mobile application. It covers every stage of the process — from initial research, planning, and UI/UX design to coding, testing, and deployment. A well-documented case study provides insights into the challenges faced during development, the solutions implemented, and the technologies used to achieve the final outcome. It also demonstrates how the app solved real-world problems, improved user engagement, or generated business growth. Such case studies not only showcase technical expertise but also serve as valuable learning resources for developers, businesses, and clients seeking to understand the app creation process and its measurable impact.
            </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link>
        </Container>
    );
};

export default AppDevView;
