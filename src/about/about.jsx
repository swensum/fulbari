import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

import "./about.scss";
import aboutImage from "/images/fulbari2.jpg";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
       <div className="about-image">
  <div className="image-container">
    <img src={aboutImage} alt="About us" />
  </div>
  {/* Left bottom clickable text */}
  <a href="#" className="about-image-left-text">Photos in Season</a>
  {/* Right bottom arrow inside circle */}
  <div className="about-image-right-arrow">
    <FontAwesomeIcon icon={faChevronRight} />
  </div>
</div>

        
        <div className="about-text">
          <h2>The Fulbari Awaits</h2>
          <p>
            The Butchart Gardens is a 121-year-old world famous 55-acre display garden located in Brentwood Bay, British Columbia. Created by Jennie Butchart, and still privately owned and operated by the family, The Gardens was designated a National Historic Site of Canada, in 2004 for its one hundredth birthday.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
