import React from "react";
import { useRestaurantContext } from "../context/RestaurantContext";
import { Link } from "react-router-dom";

const Cuisines: React.FC = () => {
  const { restaurants, loading } = useRestaurantContext();
  if (loading) return <div>Loading...</div>;
  const types = Array.from(new Set(restaurants.map((r) => r.restauranttype)));
  return (
    <div className="cuisines">
      {types.map((type) => (
        <Link key={type} to={`/cuisine/${type}`}>
          <button>{type}</button>
        </Link>
      ))}
    </div>
  );
};

export default Cuisines;
