import React from "react";
import { Grid, Card, CardMedia, CardContent, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const work = [
  {
    title: "SalesForce Development",
    category: "SalesForce",
    image: "https://amoyesystems.com/uploads/logistics_1753499880.jpg",
    link: "/salesforce",
  },
  {
    title: "Web Development",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1470&auto=format&fit=crop",
    link: "/web-development",
  },
  {
    title: "App Development",
    category: "Mobile Apps",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1470&auto=format&fit=crop",
    link: "/app-deve-view",
  },
];

const CaseStudy = () => {
  return (
    <div style={{ padding: "50px 150px", backgroundColor: "#fafafa" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Our Case Studies
      </Typography>
      <Grid container spacing={4}>
        {work.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ borderRadius: 3, boxShadow: 3, overflow: "hidden" }}>
              <CardMedia component="img" height="300" image={item.image} alt={item.title} />
              <CardContent>
                <Typography variant="h6" gutterBottom>{item.title}</Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {item.category}
                </Typography>
                <button
                className="primary-btn"
                  component={Link}
                  to={item.link}
                  variant="contained"
                  color="primary"
                  sx={{ mt: 1, borderRadius: 2 }}
                >
                  View More
                </button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default CaseStudy;
