import React from "react";
import { useRestaurantContext } from "../context/RestaurantContext";
import RestaurantCard from "./RestaurantCard";

const PopularRestaurants: React.FC = () => {
  const { restaurants, loading } = useRestaurantContext();
  if (loading) return <div>Loading...</div>;
  const sorted = [...restaurants]
    .sort((a, b) => (b.reviewsList?.length || 0) - (a.reviewsList?.length || 0))
    .slice(0, 10);
  return (
    <div className="popular-restaurants">
      {sorted.map((r) => (
        <RestaurantCard key={r.id} restaurant={r} />
      ))}
    </div>
  );
};

export default PopularRestaurants;
