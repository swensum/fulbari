import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ import this
import "./service.scss";
import serviceImage from "/images/fulbari4.jpg";

const Service = () => {
  const navigate = useNavigate(); 

  return (
    <section className="service-section">
      <div className="service-left">
        <h2>Come Visit Butwal Fulbari</h2>
        <span>Explore Nature • With wild animals</span>
        <p>
          Spring/Summer Garden Hours: 7 a.m. to 6 p.m. daily <br />
          Garden Center Hours: 8 a.m. to 5 p.m. weekdays
        </p>
        <button className="service-btn">Plan your Visit</button>
        <p className="picnic">
          You can also book for picnic spot and any small function. <br />
          Book now and get 20% discount
        </p>
        {/* ✅ navigate works now */}
        <button className="service-btn" onClick={() => navigate("/booking")}>
          Book Now
        </button>
      </div>

      <div className="service-right">
        <div className="service-top">
          <img src={serviceImage} alt="About us" />
        </div>
        <div className="service-bottom">
          <div className="pointer"></div>

          <h3>What’s in Fulbari</h3>
          <p className="detail">
            Fulbari has a beautiful garden with many species of flower with
            peaceful environment along with some wild animals and small
            amujment park
          </p>
          <span className="tooltip">
            Here you can get and explore : <br />
            1. Greennary Garden <br />
            2. Many Species of Wild Animals (like : Bear, Leopard, Python,
            peacock etc) <br />
            3. Small Amujment Park
          </span>
        </div>
      </div>
    </section>
  );
};

export default Service;
