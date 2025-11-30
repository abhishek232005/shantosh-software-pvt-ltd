import React from 'react'
import { Typography, Container, ButtonBase } from "@mui/material";
import { Link } from 'react-router-dom';

const Ecommerce = () => {
  return (
     <Container sx={{ py: 5 }}>
            <img style={{
              
                width: "600px", alignItems: "center", justifyItems: "center"
            }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKTf6g7dPujMkeSThwM9pMAmftfxRAJbW9C8pnbKb6__adWo2BhXsv3EY&s" alt="Ecommerce Developmentp" />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                E-Commerce Development
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Ee build powerful, scalable, and user-friendly e-commerce platforms that 
        help businesses sell online effectively. From custom stores to marketplace 
        integrations — we deliver complete e-commerce solutions.
            </Typography> <br />
            <Typography>
                E-Commerce Development is the process of creating powerful online shopping platforms that enable businesses to sell products and services digitally. It involves designing visually appealing, user-friendly, and responsive websites that make it easy for customers to browse, shop, and check out securely. Key features include product catalogs, shopping carts, secure payment gateways, and order management systems. A well-developed e-commerce website ensures smooth navigation, fast performance, and mobile compatibility to provide an excellent shopping experience on all devices.
                </Typography>
             <Link to="/contact">
              <ButtonBase className="contact-btn">Contact Now</ButtonBase>
            </Link>
        </Container>
  )
}

export default Ecommerce