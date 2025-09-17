import React, { useState } from "react";
import "./booking.scss";
import TextField from '@mui/material/TextField';
import "react-datepicker/dist/react-datepicker.css";
import DatePickerField from "../calender/calender";
import BookingSummary from "../calender/BookingSummary"; 
import logos from '/images/logos.png';
import StallMap from "../calender/stall";

const Booking = () => {
  const [startDate, setStartDate] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    people: "",
    address: "",
    spot: "",
    price: ""
  });
  const [loading, setLoading] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
const handleStallSelect = (stallId, price) => {
    setFormData(prevState => ({
      ...prevState,
      spot: `Stall ${stallId}`,
      price: price.toFixed(2)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    console.log({ ...formData, startDate });

    setTimeout(() => {
      setLoading(false);
      setShowSummary(true); 
    }, 1000);
  };

  const handleBack = () => setShowSummary(false);
  const handleContinue = () => alert("Booking Confirmed!");

  return (
    <section className="booking-section">
      <div className="booking-overlay">
        <div className="booking-nav">
          <a href="#" className="logo">
            <img src={logos} alt="Logo" className="logo-img" />
            Butwal Fulbari
          </a>
        </div>

        <div className="booking-content">
           <section className="stall-section">
            <h3>Choose a Stall</h3>
            <StallMap onStallSelect={handleStallSelect} />
          </section>

          <section className="form-section">
            <h3>Book a Spot</h3>
            <p>You can prebook spots for picnic and events and utilities:</p>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="name-row">
                <TextField
                  className="small-field"
                  name="firstName"
                  label="First Name"
                  variant="outlined"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  className="small-field"
                  name="lastName"
                  label="Last Name"
                  variant="outlined"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <TextField
                className="email-field"
                name="email"
                type="email"
                label="Email"
                variant="outlined"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <div className="phone-row">
                <TextField
                  className="phone-field"
                  name="phone"
                  label="Phone Number"
                  variant="outlined"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  className="phone-field"
                  name="people"
                  type="number"
                  label="No. of People"
                  variant="outlined"
                  value={formData.people}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="date-row">
                <DatePickerField
                  selectedDate={startDate}
                  onChange={(date) => setStartDate(date)}
                />
              </div>

              <TextField
                className="address-field"
                name="address"
                label="Address"
                variant="outlined"
                value={formData.address}
                onChange={handleInputChange}
                required
              />

              <div className="spot-row">
                <TextField
                  className="spot-field"
                  name="spot"
                  label="Spot"
                  variant="outlined"
                  value={formData.spot}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  className="spot-field"
                  name="price"
                  type="number"
                  label="Price ($)"
                  variant="outlined"
                  value={formData.price}
                  onChange={handleInputChange}
                  InputProps={{
                    readOnly: true,
                  }}
                  required
                />
              </div>

              <div className="button-field">
                <button
                  type="submit"
                  className={`submit-btn ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Proceed to Booking'}
                </button>
              </div>
            </form>

        {showSummary && (
  <BookingSummary 
    formData={formData}
    startDate={startDate}
    onBack={handleBack}
    onContinue={handleContinue}
  />
)}


          </section>
        </div>
      </div>
    </section>
  );
};

export default Booking;
