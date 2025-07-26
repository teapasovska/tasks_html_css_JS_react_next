import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useRestaurantContext } from "../context/RestaurantContext";

const RestaurantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { restaurants, setRestaurants } = useRestaurantContext();

  // Move hooks before any return
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [stars, setStars] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const restaurant = restaurants.find((r) => r.id === id);
  if (!restaurant) return <div>Not found</div>;

  // Calculate average rating
  const avgRating = restaurant.reviewsList.length
    ? (
        restaurant.reviewsList.reduce((sum, r) => sum + r.stars, 0) /
        restaurant.reviewsList.length
      ).toFixed(1)
    : "N/A";

  // Add review handler
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const newReview = {
      id: restaurant.reviewsList.length,
      author,
      comment,
      stars,
    };
    const updatedRestaurant = {
      ...restaurant,
      reviewsList: [...restaurant.reviewsList, newReview],
    };
    try {
      await fetch(`http://localhost:3001/restaurants/${restaurant.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedRestaurant),
      });
      // Update context state instead of reloading
      setRestaurants((prev) =>
        prev.map((r) => (r.id === restaurant.id ? updatedRestaurant : r))
      );
      setAuthor("");
      setComment("");
      setStars(5);
    } catch (err) {
      setError("Failed to add review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="restaurant-detail-container">
      <div className="centered-detail">
        <h2 className="restaurant-detail-title">{restaurant.businessname}</h2>
        <img
          className="restaurant-detail-image"
          src={restaurant.image}
          alt={restaurant.businessname}
        />
      </div>
      <div className="restaurant-detail-info">
        <p className="desc">{restaurant.description}</p>
        <p>Location: {restaurant.address}</p>
        <p>Type: {restaurant.restauranttype}</p>
        <p>Reviews: {restaurant.reviewsList.length}</p>
        <p className="rating">Rating: {avgRating}</p>
      </div>
      <div className="reviews-section">
        <h3 className="reviews-title">Reviews</h3>
        {restaurant.reviewsList.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          restaurant.reviewsList.map((review) => (
            <div key={review.id} className="review-card">
              <strong>{review.author}</strong>: <span>{review.comment}</span> (
              {review.stars}★)
            </div>
          ))
        )}
      </div>
      <div className="review-form-section">
        <h4 className="review-form-title">Add a Review</h4>
        <form className="review-form" onSubmit={handleAddReview}>
          <label>
            Name:
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </label>
          <label>
            Comment:
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
          </label>
          <label>
            Stars:
            <input
              type="number"
              min={1}
              max={5}
              value={stars}
              onChange={(e) => setStars(Number(e.target.value))}
              required
            />
          </label>
          <button type="submit" disabled={submitting}>
            Submit
          </button>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default RestaurantDetail;
