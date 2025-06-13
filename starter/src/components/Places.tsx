import React, { useState, useEffect } from "react";
interface Place {
  id: number;
  place: string;
  desc: string;
  img: string;
}

const Places: React.FC = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const response = await fetch("http://localhost:5001/places");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data: Place[] = await response.json();
        setPlaces(data);
      } catch (error) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="places">
      <div className="placesContainer">
        {places.map((place) => (
          <div className="placesParent" key={place.id}>
            <img src={place.img} alt={place.place} />
            <div className="imgDesc">
              <h2>{place.place}</h2>
              <h5>{place.desc}</h5>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Places;
