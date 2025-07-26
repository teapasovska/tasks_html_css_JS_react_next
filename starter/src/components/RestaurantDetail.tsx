import React from "react";
import { useParams } from "react-router-dom";
import { useRestaurantContext } from "../context/RestaurantContext";

const RestaurantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { restaurants } = useRestaurantContext();
  const restaurant = restaurants.find((r) => r.id === Number(id));
  if (!restaurant) return <div>Not found</div>;
  // Reviews and review form will be added here
  return (
    <div>
      <h2>{restaurant.name}</h2>
      <img src={restaurant.image} alt={restaurant.name} />
      <p>{restaurant.description}</p>
      <p>Location: {restaurant.location}</p>
      <p>Type: {restaurant.type}</p>
      <p>Reviews: {restaurant.reviews.length}</p>
      {/* Reviews section and form will go here */}
    </div>
  );
};

export default RestaurantDetail;
