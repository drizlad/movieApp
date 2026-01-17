import React, { useContext, useState, useEffect, useCallback } from "react";
import { WatchlistItem } from "@/types";
import { saveWatchlist, loadWatchlist } from "@/utils/watchlistStorage";

interface WatchlistContextType {
  watchlist: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (id: number, category: "movie" | "tv") => void;
  isInWatchlist: (id: number, category: "movie" | "tv") => boolean;
  getWatchlistCount: () => number;
}

const context = React.createContext<WatchlistContextType>({
  watchlist: [],
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
  isInWatchlist: () => false,
  getWatchlistCount: () => 0,
});

interface Props {
  children: React.ReactNode;
}

const WatchlistProvider = ({ children }: Props) => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);

  // Load watchlist from localStorage on mount
  useEffect(() => {
    const loadedWatchlist = loadWatchlist();
    setWatchlist(loadedWatchlist);
  }, []);

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    if (watchlist.length >= 0) {
      // Only save if we've initialized (watchlist could be empty array)
      saveWatchlist(watchlist);
    }
  }, [watchlist]);

  /**
   * Add an item to the watchlist
   * If item already exists, it will be removed (toggle behavior)
   * @param item - WatchlistItem with id, category, and optional display data
   */
  const addToWatchlist = useCallback((item: WatchlistItem) => {
    setWatchlist((prev) => {
      // Check if item already exists
      const exists = prev.some(
        (existingItem) =>
          existingItem.id === item.id && existingItem.category === item.category
      );

      if (exists) {
        // Remove if already exists (toggle behavior)
        return prev.filter(
          (existingItem) =>
            !(
              existingItem.id === item.id &&
              existingItem.category === item.category
            )
        );
      } else {
        // Add new item with timestamp
        return [...prev, { ...item, addedAt: Date.now() }];
      }
    });
  }, []);

  /**
   * Remove an item from the watchlist
   */
  const removeFromWatchlist = useCallback(
    (id: number, category: "movie" | "tv") => {
      setWatchlist((prev) =>
        prev.filter(
          (item) => !(item.id === id && item.category === category)
        )
      );
    },
    []
  );

  /**
   * Check if an item is in the watchlist
   */
  const isInWatchlist = useCallback(
    (id: number, category: "movie" | "tv"): boolean => {
      return watchlist.some(
        (item) => item.id === id && item.category === category
      );
    },
    [watchlist]
  );

  /**
   * Get the total count of items in watchlist
   */
  const getWatchlistCount = useCallback((): number => {
    return watchlist.length;
  }, [watchlist]);

  return (
    <context.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        getWatchlistCount,
      }}
    >
      {children}
    </context.Provider>
  );
};

export default WatchlistProvider;

export const useWatchlist = () => {
  return useContext(context);
};
