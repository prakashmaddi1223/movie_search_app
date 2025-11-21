import { useEffect, useState } from "react";
import type { Movie } from "../components/MovieCard";

const STORAGE_KEY = "movie_search_watchlist_v1";

export type WatchlistMovie = Movie;

export function useWatchlist() {
  const [items, setItems] = useState<WatchlistMovie[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to read watchlist from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save watchlist to localStorage:", error);
    }
  }, [items]);

  const isInWatchlist = (id: number) => items.some((m) => m.id === id);

  const toggle = (movie: WatchlistMovie) => {
    setItems((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) {
        return prev.filter((m) => m.id !== movie.id);
      }
      return [...prev, movie];
    });
  };

  const remove = (id: number) => {
    setItems((prev) => prev.filter((m) => m.id !== id));
  };

  return { items, isInWatchlist, toggle, remove };
}
