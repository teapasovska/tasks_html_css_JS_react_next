import React from "react";
import PopularRestaurants from "./components/PopularRestaurants";
import SurpriseRestaurant from "./components/SurpriseRestaurant";
import Cuisines from "./components/Cuisines";
import AllRestaurants from "./components/AllRestaurants";

const Home: React.FC = () => (
  <div className="homepage">
    <section className="hero">
      <h2>DON'T KNOW WHAT TO EAT?</h2>
      <div className="surprise-section">
        <SurpriseRestaurant />
      </div>
    </section>
    <section className="popular-section">
      <h3>OUR MOST POPULAR RESTAURANTS</h3>
      <PopularRestaurants />
    </section>
    <section className="cuisines-section">
      <h3>CUISINES</h3>
      <Cuisines />
    </section>
    <section className="all-section">
      <h3>ALL RESTAURANTS</h3>
      <AllRestaurants />
    </section>
  </div>
);

export default Home;
