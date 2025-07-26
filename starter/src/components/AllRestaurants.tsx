import React from "react";
import { useRestaurantContext } from "../context/RestaurantContext";
import RestaurantCard from "./RestaurantCard";

const AllRestaurants: React.FC = () => {
  const { restaurants, loading } = useRestaurantContext();
  if (loading) return <div>Loading...</div>;
  return (
    <div className="all-restaurants">
      {restaurants.map((r) => (
        <RestaurantCard key={r.id} restaurant={r} />
      ))}
    </div>
  );
};

export default AllRestaurants;
