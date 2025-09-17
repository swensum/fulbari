import React, { useState } from "react";
import "./stallMap.scss";
import { HiOutlineHome, HiHome } from "react-icons/hi"; 

const StallMap = ({ onStallSelect }) => {
  const [selectedStall, setSelectedStall] = useState(null);

  // Define prices for each stall
  const stallPrices = {
    "A1": 2000,
    "A2": 2500,
    "B1": 2000,
    "B2": 3000,
    "B3": 4000,
    "B4": 6000,
    "B5": 5000,
    "C1": 2000,
    "C2": 8000,
    "C3": 4000,
    "C4": 3000,
    "C5": 2000,
    "C6": 3000,
    "C7": 2000,
    "D1": 3000,
    "D2": 4000,
    "D3": 2000,
    "D4": 3000,
    "D5": 2000,
    "D6": 5000,
    "D7": 2000,
  };

  const handleStallClick = (stallId) => {
    // Only allow selecting available stalls
    if (stallStatus[stallId] === "available") {
      setSelectedStall(stallId);
      onStallSelect(stallId, stallPrices[stallId]);
    }
  };

  // Sample data for stall status (in a real app, this would come from props or API)
  const stallStatus = {
    "A1": "available",
    "A2": "available",
    "B1": "booked",
    "B2": "booked",
    "B3": "available",
    "B4": "available",
    "B5": "available",
    "C1": "available",
    "C2": "available",
    "C3": "booked",
    "C4": "booked",
    "C5": "available",
    "C6": "available",
    "C7": "booked",
    "D1": "available",
    "D2": "booked",
    "D3": "booked",
    "D4": "booked",
    "D5": "available",
    "D6": "available",
    "D7": "booked",
  };

  const getStallClass = (stallId) => {
    return stallStatus[stallId] || "available";
  };

  const isSelected = (stallId) => {
    return stallId === selectedStall;
  };

  // Function to render the appropriate icon based on status and selection
  const renderStallIcon = (stallId) => {
    const status = getStallClass(stallId);
    const selected = isSelected(stallId);
    
    if (selected) {
      return <HiHome className="icon selected" onClick={() => handleStallClick(stallId)} />;
    } else if (status === "booked") {
      return <HiOutlineHome className="icon booked" />;
    } else {
      return <HiOutlineHome className="icon available" onClick={() => handleStallClick(stallId)} />;
    }
  };

  return (
    <div className="stall-map">
      <div className="stall-bar">Fulbari</div>

      <div className="stall-rows">
        <div className="stall-row stall-d">
          <span>D</span>
          <div className="stall-d-right">
            <div className="bar-with-icon1">
              <div className="bar1"></div>
              <div className="icons-d">
                {renderStallIcon("D1")}
              </div>
            </div>
            <div className="bar-with-icon2">
              <div className="bar2"></div>
              <div className="icons-d">
                {renderStallIcon("D2")}
                {renderStallIcon("D3")}
                {renderStallIcon("D4")}
              </div>
            </div>
            <div className="bar-with-icon3">
              <div className="bar3"></div>
              <div className="icons-d">
                {renderStallIcon("D5")}
                {renderStallIcon("D6")}
              </div>
            </div>
            <div className="bar-with-icon4">
              <div className="bar4"></div>
              <div className="icons-d">
                {renderStallIcon("D7")}
              </div>
            </div>
          </div>
        </div>
        <div className="stall-row stall-c">
          <span>C</span>
          <div className="stall-c-right">
            <div className="bar-with-icon1">
              <div className="bar1"></div>
              <div className="icons-c">
                {renderStallIcon("C1")}
                {renderStallIcon("C2")}
              </div>
            </div>
            <div className="bar-with-icon2">
              <div className="bar2"></div>
              <div className="icons-c">
                {renderStallIcon("C3")}
                {renderStallIcon("C4")}
                {renderStallIcon("C5")}
              </div>
            </div>
            <div className="bar-with-icon3">
              <div className="bar3"></div>
              <div className="icons-c">
                {renderStallIcon("C6")}
                {renderStallIcon("C7")}
              </div>
            </div>
          </div>
        </div>
        <div className="stall-row stall-b">
          <span>B</span>
          <div className="stall-b-right">
            <div className="bar-with-icon1">
              <div className="bar1"></div>
              <div className="icons-b">
                {renderStallIcon("B1")}
                {renderStallIcon("B2")}
              </div>
            </div>
            <div className="bar-with-icon2">
              <div className="bar2"></div>
              <div className="icons-c">
                {renderStallIcon("B3")}
                {renderStallIcon("B4")}
                {renderStallIcon("B5")}
              </div>
            </div>
          </div>
        </div>
        <div className="stall-row stall-a">
          <span>A</span>
          <div className="stall-a-right">
            <div className="bar-with-icon">
              <div className="bar"></div>
              <div className="icons-a">
                {renderStallIcon("A1")}
              </div>
            </div>
            <div className="bar-with-icon">
              <div className="bar"></div>
              <div className="icons-a">
                {renderStallIcon("A2")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="stall-gate">ENTRY</div>
      
      {/* Legend Bar */}
      <div className="legend-bar">
        <div className="legend-item">
          <HiOutlineHome className="icon available" />
          <span>Available</span>
        </div>
        <div className="legend-item">
          <HiOutlineHome className="icon booked" />
          <span>Booked</span>
        </div>
        <div className="legend-item">
          <HiHome className="icon selected" />
          <span>Selected</span>
        </div>
      </div>
    </div>
  );
};

export default StallMap;