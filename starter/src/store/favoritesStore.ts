import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favorites: number[];
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (id) => set({ favorites: [...get().favorites, id] }),
      removeFavorite: (id) =>
        set({ favorites: get().favorites.filter((favId) => favId !== id) }),
    }),
    { name: "favorites-storage" }
  )
);
