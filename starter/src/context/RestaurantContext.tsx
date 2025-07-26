import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Restaurant } from "../interfaces/restaurant";

interface RestaurantContextType {
  restaurants: Restaurant[];
  setRestaurants: React.Dispatch<React.SetStateAction<Restaurant[]>>;
  loading: boolean;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(
  undefined
);

export const useRestaurantContext = () => {
  const context = useContext(RestaurantContext);
  if (!context)
    throw new Error(
      "useRestaurantContext must be used within RestaurantProvider"
    );
  return context;
};

export const RestaurantProvider = ({ children }: { children: ReactNode }) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/restaurants")
      .then((res) => res.json())
      .then((data) => {
        setRestaurants(
          data.map((r: any) => ({
            ...r,
            // fallback for missing description
            description: r.description || "No description available",
          }))
        );
        setLoading(false);
      });
  }, []);

  return (
    <RestaurantContext.Provider
      value={{ restaurants, setRestaurants, loading }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};
