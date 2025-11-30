import React from "react";
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";
const PwaDevelopment = () => {
  return (

<Container sx={{ py: 5 }}>
            <img style={{

                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://amoyesystems.com/uploads/responsive_design_1753435095.webp" alt="PWA Web Development" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Progressive & Mobile-First Web Development
            </Typography>
            <Typography variant="body1" color="text.secondary">
                We build ultra-fast, reliable, and mobile-first progressive web apps
        (PWAs) that work smoothly across all devices. Perfect for businesses
        needing seamless performance and an app-like experience on the web.
            </Typography> <br />
            <Typography>
Progressive & Mobile-First Web Development focuses on building modern, high-performance websites that deliver seamless user experiences across all devices. A mobile-first approach ensures that websites are designed and optimized primarily for smartphones and tablets before scaling up to larger screens. This guarantees faster loading times, intuitive navigation, and responsive layouts that adapt perfectly to any device. By prioritizing mobile usability, businesses can reach a wider audience and improve engagement in today’s mobile-driven world.
                </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link> 
        </Container>

  );
};

export default PwaDevelopment;
