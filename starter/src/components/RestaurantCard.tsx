import React from "react";
import { Link } from "react-router-dom";
import { Restaurant } from "../interfaces/restaurant";
import { useFavoritesStore } from "../store/favoritesStore";

interface Props {
  restaurant: Restaurant;
}

const RestaurantCard: React.FC<Props> = ({ restaurant }) => {
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = favorites.includes(restaurant.id);
  const avgRating =
    restaurant.reviewsList && restaurant.reviewsList.length
      ? (
          restaurant.reviewsList.reduce((sum, r) => sum + r.stars, 0) /
          restaurant.reviewsList.length
        ).toFixed(1)
      : "N/A";

  return (
    <div className="restaurant-card">
      <Link to={`/restaurant/${restaurant.id}`}>
        <img src={restaurant.image} alt={restaurant.businessname} />
        <h3>{restaurant.businessname}</h3>
        <p>{restaurant.restauranttype}</p>
        <p>Rating: {avgRating}</p>
      </Link>
      <button onClick={() => toggleFavorite(restaurant.id)}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
};

export default RestaurantCard;
