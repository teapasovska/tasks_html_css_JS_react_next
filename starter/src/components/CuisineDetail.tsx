import React from "react";
import { useParams } from "react-router-dom";
import { useRestaurantContext } from "../context/RestaurantContext";
import RestaurantCard from "./RestaurantCard";

const CuisineDetail: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const { restaurants, loading } = useRestaurantContext();
  if (loading) return <div>Loading...</div>;
  const filtered = restaurants.filter((r) => r.restauranttype === type);
  return (
    <div className="cuisine-detail">
      <h2>{type} Restaurants</h2>
      {filtered.map((r) => (
        <RestaurantCard key={r.id} restaurant={r} />
      ))}
    </div>
  );
};

export default CuisineDetail;
