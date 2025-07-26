import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favorites: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (id: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (id: string) =>
        set((state) =>
          state.favorites.includes(id)
            ? { favorites: state.favorites }
            : { favorites: [...state.favorites, id] }
        ),
      removeFavorite: (id: string) =>
        set((state) => ({
          favorites: state.favorites.filter((favId) => favId !== id),
        })),
      toggleFavorite: (id: string) =>
        set((state) =>
          state.favorites.includes(id)
            ? { favorites: state.favorites.filter((favId) => favId !== id) }
            : { favorites: [...state.favorites, id] }
        ),
    }),
    { name: "favorites-storage" }
  )
);
