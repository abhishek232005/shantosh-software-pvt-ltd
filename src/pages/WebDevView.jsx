import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from "react-router-dom";

const WebDevView = () => {
    return (
        <Container sx={{ py: 5 }}>
            <img style={{
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1470&auto=format&fit=crop" alt="" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Web Development Case Study
            </Typography>
            <Typography variant="body1" color="text.secondary">
                We designed and developed a scalable web application for a fintech startup,
                improving their site’s speed, SEO ranking, and overall customer experience.
            </Typography> <br />
            <Typography>
                A Web Development Case Study showcases the process of building a website from concept to completion, highlighting the strategy, design, and technical implementation behind it. It explores how developers and designers collaborated to create a user-friendly, responsive, and high-performing web solution that meets specific business goals. The case study typically includes details about the client’s requirements, technology stack, design approach, challenges encountered, and the solutions applied to overcome them. It also measures success through metrics such as increased traffic, improved user experience, and higher conversion rates. Overall, a web development case study demonstrates how thoughtful planning and innovative technology can transform a client’s online presence into a powerful digital asset.
            </Typography>
                  <Link to="/contact">
  <ButtonBase className="contact-btn">Contact Now</ButtonBase>
</Link>
 
            
        </Container>
    );
};

export default WebDevView;
