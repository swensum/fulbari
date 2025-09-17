import React, { useState } from "react";
import "./landing.scss"; 
import gardenImage from "/images/fulbari3.png"; 
import logos from "/images/logos.png";
import NavBar from "../navbar/navbar";
import About from "../about/about";
import Service from "../service/service";

const LandingPage = () => {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="landing">
      <NavBar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {/* Hero Section */}
      <div className="hero">
  <img src={gardenImage} alt="Garden" className="hero-image" />

  {/* Centered Logo & Text on Hero */}
  <div className="hero-center-text">
    <img src={logos} alt="Logo" className="center-logo" />
    <h2>Butwal Fulbari</h2>

  </div>

  <div className="hero-buttons">
    <button className="hero-btn">How to get here</button>
    <button className="hero-btn">Hours and rates</button>
    <button className="hero-btn">Buy tickets</button>
  </div>
</div>
<About/>
<Service/>
    </div>
  );
};

export default LandingPage;
