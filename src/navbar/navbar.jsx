import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

import './navbar.scss';
import logos from '/images/logos.png';
import { FaBars, FaTimes, FaCaretDown, FaCaretUp, FaRegClock, FaSearch } from 'react-icons/fa';

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [clickedItem, setClickedItem] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const handleMenuClick = (id) => {
  if (clickedItem === id && showOverlay) {
    // if clicked again, close it
    setShowOverlay(false);
    setClickedItem(null);
  } else {
    // open overlay for this item
    setShowOverlay(true);
    setClickedItem(id);
  }

  setShowSearch(false);
};


  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        setShowNav(true);
      } else {
        setShowNav(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
const overlayData = {
  FULBARI: {
     mainLinks: [
      { label: 'Sunken Fulbari', path: '#' },
      { label: 'Rose Fulbari', path: '#' },
      { label: 'Japanese Fulbari', path: '#' },
      { label: 'Italian Fulbari', path: '#' },
      { label: 'Mediterranean Fulbari', path: '#' },
    ],
    utilities: [
      { label: 'Fulbari map', path: '#' },
      { label: 'Our Story', path: '#' },
      { label: 'Plant Guide', path: '#' },
      { label: 'Sustainability', path: '#' },
    ],
  },
  'PLAN YOUR VISIT': {
     mainLinks: [
      { label: 'Hours & rates', path: '#' },
    { label: 'Book Event & Picnic Sport', path: '/booking' }, 
      { label: 'How to get here', path: '#' },
     
    ],
    utilities: [
      { label: 'faq', path: '#' },
      { label: 'Admission tickets and passes', path: '#' },
      { label: 'accessibility', path: '#' },
    ],
  },
  'WHAT TO DO': {
    mainLinks: ['Summer', 'autumn', 'christmas', 'winter','spring','seed & gift store'],
    utilities: ['Rose Carousel', 'events', 'summer firework saturdays','summer entertainment calender'],
  },
  'DINE WITH US': {
    mainLinks: ['dining room restaurant', 'the blue poppy restaurant'],
    utilities: ['the coffee shop', 'gelateria'],
  },
  'WORK WITH US': {
    mainLinks: ['get in touch', 'employment', 'groups & tours', 'weddings'],
    utilities: ['industry partners', 'media', 'donations'],
  },
};

  const menuItems = [
    { id: 'FULBARI', label: 'FULBARI' },
    { id: 'PLAN YOUR VISIT', label: 'PLAN YOUR VISIT' },
    { id: 'WHAT TO DO', label: 'WHAT TO DO' },
    { id: 'DINE WITH US', label: 'DINE WITH US' },
    { id: 'WORK WITH US', label: 'WORK WITH US' }
  ];

  return (
    <>
      <nav
        className={`navbar 
          ${(scrolled || showOverlay) ? 'scrolled' : ''} 
          ${showNav ? 'visible' : 'hidden'}`}
      >
        <div className={`navbar-top-right ${(!scrolled || showOverlay) ? 'visible' : ''}`}>
          EN | Territorial Acknowledgement |
        </div>

        <div className="navbar-container">
          <a href="#" className={`navbar-logo ${(scrolled || showOverlay) ? 'visible' : 'hidden'}`}>
            <img src={logos} alt="Logo" className="navbar-logo-img" />
            Butwal Fulbari
          </a>

          <button
            className="navbar-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <ul className={`navbar-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            {menuItems.map((item) => (
              <li key={item.id} className="navbar-item">
               <div
  className={`navbar-link ${clickedItem === item.id ? 'active' : ''}`}
  onClick={() => handleMenuClick(item.id)}
>
  {item.label}{' '}
  {clickedItem === item.id ? <FaCaretUp /> : <FaCaretDown />}
</div>
              </li>
            ))}
          </ul>
        </div>
      </nav>

     <div
  className={`navbar-overlay ${showOverlay ? 'visible' : ''}`}
  style={{
    top: showOverlay ? (showNav ? '135px' : '0px') : '-500px',
    transition: 'top 0.5s ease, opacity 0.5s ease',
  }}
>
  {clickedItem && overlayData[clickedItem] &&  (
    <div className="overlay-fulbari-row">
      <div className="overlay-fulbari-links">
          {overlayData[clickedItem].mainLinks.map((item) =>  (
         <Link
          key={item.label}
          to={item.path}
          className="overlay-text"
          onClick={() => {
            setShowOverlay(false);
            setClickedItem(null);
          }}
        >
          {item.label}
        </Link>
      ))}
    </div>

      <div className="fulbari-utilities">
      {overlayData[clickedItem].utilities.map((item) => (
        <Link
          key={item.label}
          to={item.path}
          className="overlay-text"
          onClick={() => {
            setShowOverlay(false);
            setClickedItem(null);
          }}
        >
          {item.label}
        </Link>
      ))}
    </div>
  </div>
)}

  <div className="overlay-clock">
    
  <a 
    href="#" 
    className="overlay-clock-link"

  >
    <FaRegClock size={32} />
    <span>Today: 9:00 AM - 10:00 AM</span>
  </a>
    <div className="overlay-search-container">
      <FaSearch
        size={28}
        className="overlay-search-icon"
        onClick={() => setShowSearch((prev) => !prev)}
      />
      <input
        type="text"
        placeholder="Search..."
        className={`overlay-search-bar ${showSearch ? 'active' : ''}`}
      />

      <a href="#" className="overlay-text">
        Territorial Acknowledgement
      </a>

      <span className="overlay-divider">|</span>

      <a href="#" className="overlay-text">
        Garden Etiquette
      </a>
       <span className="overlay-divider">|</span>
      <Link 
  to="/booking" 
  className="overlay-text"
  onClick={() => {
    setShowOverlay(false); 
    setClickedItem(null);
  }}
>
  Booking
</Link>
       <span className="overlay-divider">|</span>
       <a href="#" className="overlay-text">
        Blog
      </a>
       <span className="overlay-divider">|</span>
       <a href="#" className="overlay-text">
        contact us
      </a>
       <span className="overlay-divider">|</span>
       <a href="#" className="overlay-text">
        FR
      </a>
      
    </div>
  </div>

  <div className="overlay-bar"></div> 

  <div 
    className="overlay-close"
    onClick={() => {
    setShowOverlay(false);  // hide overlay
    setClickedItem(null);    // reset active menu item
  }}
>
    CLOSE <FaCaretUp />
  </div>
  <img 
  src="/images/ok.png" 
  alt="decorative" 
  className="overlay-bottom-image" 
/>

</div>



    </>
  );
};

export default NavBar;
