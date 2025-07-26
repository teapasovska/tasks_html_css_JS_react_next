import React from "react";
import { useRestaurantContext } from "../context/RestaurantContext";

const SurpriseRestaurant: React.FC = () => {
  const { restaurants, loading } = useRestaurantContext();
  if (loading || restaurants.length === 0) return null;
  const randomId =
    restaurants[Math.floor(Math.random() * restaurants.length)].id;
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        margin: "24px 0",
      }}
    >
      <button
        style={{
          width: "100%",
          maxWidth: "1000px",
          background: "green",
          color: "white",
          fontWeight: "bold",
          fontSize: "1.2rem",
          padding: "20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        onClick={() => (window.location.href = `/restaurant/${randomId}`)}
      >
        Surprise me!
      </button>
    </div>
  );
};

export default SurpriseRestaurant;
