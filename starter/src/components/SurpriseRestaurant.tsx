import React from "react";
import { useRestaurantContext } from "../context/RestaurantContext";
import { Link } from "react-router-dom";

const SurpriseRestaurant: React.FC = () => {
  const { restaurants, loading } = useRestaurantContext();
  if (loading || restaurants.length === 0) return null;
  const randomId =
    restaurants[Math.floor(Math.random() * restaurants.length)].id;
  return (
    <div>
      <Link to={`/restaurant/${randomId}`}>Surprise Me!</Link>
    </div>
  );
};

export default SurpriseRestaurant;
