import React from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import YesPage from "./pages/YesPage";
import Shopping from "./pages/Shopping";
import BikeRide from "./pages/BikeRide";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/yes" element={<YesPage />} />
      <Route path="/shopping" element={<Shopping />} />
      <Route path="/bikeride" element={<BikeRide />} />
    </Routes>
  );
};

export default App;