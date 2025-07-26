import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RestaurantProvider } from "./context/RestaurantContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Home";
import AllRestaurants from "./components/AllRestaurants";
import RestaurantDetail from "./components/RestaurantDetail";
import PopularRestaurants from "./components/PopularRestaurants";
import SurpriseRestaurant from "./components/SurpriseRestaurant";
import Cuisines from "./components/Cuisines";
import CuisineDetail from "./components/CuisineDetail";
import Favorites from "./components/Favorites";
import "./App.css";

const App: React.FC = () => (
  <RestaurantProvider>
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<RestaurantDetail />} />
          <Route path="/popular" element={<PopularRestaurants />} />
          <Route path="/surprise" element={<SurpriseRestaurant />} />
          <Route path="/cuisines" element={<Cuisines />} />
          <Route path="/cuisine/:type" element={<CuisineDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  </RestaurantProvider>
);

export default App;
