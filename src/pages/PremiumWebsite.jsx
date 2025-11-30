
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";
const PremiumWebsite = () => {
    return (


        <Container sx={{ py: 5 }}>
            <img style={{

                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://t3.ftcdn.net/jpg/03/04/02/56/240_F_304025653_FSbhYEcpbuV5LIoJw8iksB4XSRiYnuYt.jpg" alt="Premium Web Design" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Premium Website Design & Development
            </Typography>
            <Typography variant="body1" color="text.secondary">
                We create world-class, fast, SEO-optimized, and visually stunning website
                designs that elevate your brand and deliver exceptional user experience.
                Our team builds secure, responsive, and business-driven websites tailored
                to your goals.
            </Typography> <br />
            <Typography>
                Premium Website Design & Development focuses on creating high-quality, visually stunning, and performance-driven websites that reflect a brand’s identity and deliver exceptional user experiences. It involves a strategic blend of creativity, technology, and functionality to build websites that not only look professional but also drive engagement and conversions. From custom layouts and responsive design to advanced animations and seamless navigation, every element is crafted to make a strong impression and ensure usability across all devices.
            </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link>
        </Container>
    );
};

export default PremiumWebsite;
