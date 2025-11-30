import React from 'react'
import About from './About'
import Services from './Services'
import AboutSection from './AboutSection'
import TeamSection from './TeamSection'
import PortfolioSection from './PortfolioSection'
import Contact from './Contact'
import HeroSection from './HeroSection'

const Home = () => {
  return (
    <>
     <HeroSection />
              <About/>
              <Services />
              <AboutSection />
              <TeamSection />
              <PortfolioSection />
              <Contact />
    </>
  )
}

export default Home