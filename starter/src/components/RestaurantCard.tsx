import React from "react";
import { Link } from "react-router-dom";
import { Restaurant } from "../interfaces/restaurant";
import { useFavoritesStore } from "../store/favoritesStore";

interface Props {
  restaurant: Restaurant;
  className?: string;
}

const RestaurantCard: React.FC<Props> = ({ restaurant, className }) => {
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
    <div className={className || "restaurant-card"}>
      <button onClick={() => toggleFavorite(restaurant.id)}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
      <Link to={`/restaurant/${restaurant.id}`}>
        <img src={restaurant.image} alt={restaurant.businessname} />
        <h3>{restaurant.businessname}</h3>
        <p style={{ color: "#e74c3c", fontWeight: "bold" }}>
          {restaurant.restauranttype}
        </p>
        <p className="rating">rating - {avgRating},</p>
        <p className="reviews">
          based on {restaurant.reviewsList.length} reviews
        </p>
      </Link>
    </div>
  );
};

export default RestaurantCard;
