import { Routes, Route } from 'react-router-dom';
import LandingPage from '../landing/landingpage';
import Booking from '../book/booking'; // <-- import booking page

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/booking" element={<Booking />} /> {/* <-- booking route */}
    </Routes>
  );
};

export default AppRoutes;
