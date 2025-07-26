import React from "react";
import { Link } from "react-router-dom";
import { Restaurant } from "../interfaces/restaurant";
import { useFavoritesStore } from "../store/favoritesStore";

interface Props {
  restaurant: Restaurant;
}

const RestaurantCard: React.FC<Props> = ({ restaurant }) => {
  const { favorites, addFavorite, removeFavorite } = useFavoritesStore();
  const isFavorite = favorites.includes(restaurant.id);
  const avgRating = restaurant.reviews.length
    ? (
        restaurant.reviews.reduce((sum, r) => sum + r.stars, 0) /
        restaurant.reviews.length
      ).toFixed(1)
    : "N/A";

  return (
    <div className="restaurant-card">
      <Link to={`/restaurant/${restaurant.id}`}>
        <img src={restaurant.image} alt={restaurant.name} />
        <h3>{restaurant.name}</h3>
        <p>{restaurant.type}</p>
        <p>Rating: {avgRating}</p>
      </Link>
      <button
        onClick={() =>
          isFavorite
            ? removeFavorite(restaurant.id)
            : addFavorite(restaurant.id)
        }
      >
        {isFavorite ? "💖" : "🤍"}
      </button>
    </div>
  );
};

export default RestaurantCard;
