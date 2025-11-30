import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./compontent/Header";
import Footer from "./compontent/Footer";
import Home from "./compontent/Home";
import AboutSection from "./compontent/AboutSection";
import Services from "./compontent/Services";
import PortfolioSection from "./compontent/PortfolioSection";
import TeamSection from "./compontent/TeamSection";
import Contact from "./compontent/Contact";
import About from "./compontent/About";
import Viewservices from "./compontent/Viewservices";
import CaseStudy from "./compontent/CaseStudy";
import SalesforceView from "./pages/SalesforceView";
import WebDevView from "./pages/WebDevView";
import AppDevView from "./pages/AppDevView";
import DesginDevelo from "./pages/DesginDevelo";
import EcommerceView from "./pages/EcommerceView";
import PremiumWebsite from "./pages/PremiumWebsite";
import CustomWebApp from "./pages/CustomWebApp";
import CrmDevelopment from "./pages/CrmDevelopment";
import AiAgents from "./pages/AiAgents";
import PwaDevelopment from "./pages/PwaDevelopment";
import UiUx from "./pages/UiUx";
import SalesforceCustom from "./compontent/SalesforceCustom";
import SalesforceIntegration from "./compontent/SalesforceIntegration";
import SalesforceLightning from "./compontent/SalesforceLightning";
import SalesforceMigration from "./compontent/SalesforceMigration";
import SalesforceSupport from "./compontent/SalesforceSupport";
import Digmerkting from "./pages/Digmerkting";
import Ecommerce from "./pages/Ecommerce";
import ApiAutomation from "./pages/ApiAutomation";
import Maintenance from "./pages/Maintenance";
import Consulting from "./pages/Consulting";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/aboutsection" element={<AboutSection />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<PortfolioSection />} />
        <Route path="/team" element={<TeamSection />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/view-service" element={<Viewservices />} />
        <Route path="/casestudy" element={<CaseStudy />} />
        <Route path="/salesforce" element={<SalesforceView />} />
        <Route path="/web-development" element={<WebDevView />} />
        <Route path="/app-deve-view" element={<AppDevView />} />
        <Route path="/desgin-dev" element={<DesginDevelo />} />
        <Route path="/ecommer-view" element={<EcommerceView />} />

        {/* services salesforce development  */}
        <Route path="/salesforcecustom" element={<SalesforceCustom />} />
        <Route path="/salesforce-integration" element={<SalesforceIntegration />} />
        <Route path="/salesforce-lightning" element={<SalesforceLightning />} />
        <Route path="/salesforce-migration" element={<SalesforceMigration />} />
        <Route path="/salesforce-support" element={<SalesforceSupport />} />

        {/* // services web development pages */}
        <Route path="/premium-web-design" element={<PremiumWebsite />} />
        <Route path="/custom-web-apps" element={<CustomWebApp />} />
        <Route path="/crm-development" element={<CrmDevelopment />} />
        <Route path="/ai-agents" element={<AiAgents />} />
        <Route path="/pwa-development" element={<PwaDevelopment />} />
        <Route path="/ui-ux" element={<UiUx />} />

        {/* // services Bussines Development */}
      <Route path="/digital-marketing" element={<Digmerkting />} />
  <Route path="/ecommerce-view" element={<Ecommerce />} />
  <Route path="/api-automation" element={<ApiAutomation />} />
  <Route path="/maintenance" element={<Maintenance />} />
  <Route path="/consulting" element={<Consulting />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/login" element={<Login />} />







      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
