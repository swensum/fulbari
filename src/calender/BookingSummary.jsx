import React from "react";
import { FaUser, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import "./bookingSummary.scss";

const BookingSummary = ({ formData, startDate, onBack, onContinue }) => {
  const { firstName, lastName, spot, price } = formData;
  const totalPrice = parseFloat(price) || 0;
  const vat = totalPrice * 0.13; 
  const grandTotal = totalPrice + vat;

  return (
    <div className="booking-summary-overlay">
      <div className="booking-summary-bottom-sheet">
        
        {/* User Info Section */}
        <div className="booking-summary-body">
          <p><FaUser /> Full Name: {firstName} {lastName}</p>
          <p><FaMapMarkerAlt /> Spot: {spot}</p>
          <p><FaCalendarAlt /> Date: {startDate ? startDate.toLocaleDateString() : ''}</p>
        </div>

      {/* Combined Price + Buttons Section */}
<div className="booking-summary-prices-buttons">
  <div className="summary-row">
    <p>Total Price:</p>
    <p>${totalPrice.toFixed(2)}</p>
  </div>
  <div className="summary-row">
    <p>VAT (13%):</p>
    <p>${vat.toFixed(2)}</p>
  </div>
  <div className="summary-row grand-total">
    <p>Grand Total:</p>
    <p>${grandTotal.toFixed(2)}</p>
  </div>

  {/* Buttons */}
  <div className="summary-buttons">
    <button className="back-btn" onClick={onBack}>Back</button>
    <button className="continue-btn" onClick={onContinue}>Continue</button>
  </div>
</div>

      </div>
    </div>
  );
};

export default BookingSummary;