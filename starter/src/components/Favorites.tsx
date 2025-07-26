import React from "react";
import { useRestaurantContext } from "../context/RestaurantContext";
import { useFavoritesStore } from "../store/favoritesStore";
import RestaurantCard from "./RestaurantCard";

const Favorites: React.FC = () => {
  const { restaurants, loading } = useRestaurantContext();
  const favorites = useFavoritesStore((state) => state.favorites);
  if (loading) return <div>Loading...</div>;
  const favRestaurants = restaurants.filter((r) => favorites.includes(r.id));
  return (
    <div className="favorites">
      {favRestaurants.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        favRestaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} className="favorite-card" />
        ))
      )}
    </div>
  );
};

export default Favorites;
