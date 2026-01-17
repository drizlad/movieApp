import { WatchlistItem } from "@/types";

const WATCHLIST_STORAGE_KEY = "tmdb-watchlist";

/**
 * Save watchlist to localStorage
 * @param watchlist - Array of watchlist items to save
 */
export const saveWatchlist = (watchlist: WatchlistItem[]): void => {
  try {
    const serialized = JSON.stringify(watchlist);
    localStorage.setItem(WATCHLIST_STORAGE_KEY, serialized);
  } catch (error) {
    console.error("Failed to save watchlist to localStorage:", error);
    // Gracefully handle localStorage errors (e.g., quota exceeded)
  }
};

/**
 * Load watchlist from localStorage
 * @returns Array of watchlist items, or empty array if none exists or error occurs
 */
export const loadWatchlist = (): WatchlistItem[] => {
  try {
    const serialized = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!serialized) {
      return [];
    }

    const watchlist = JSON.parse(serialized);
    
    // Validate that it's an array
    if (!Array.isArray(watchlist)) {
      console.warn("Invalid watchlist data in localStorage, clearing...");
      clearWatchlist();
      return [];
    }

    // Validate each item has required fields
    const validWatchlist = watchlist.filter(
      (item): item is WatchlistItem =>
        item &&
        typeof item === "object" &&
        typeof item.id === "number" &&
        (item.category === "movie" || item.category === "tv") &&
        typeof item.addedAt === "number"
    );

    // If some items were invalid, save the cleaned version
    if (validWatchlist.length !== watchlist.length) {
      saveWatchlist(validWatchlist);
    }

    return validWatchlist;
  } catch (error) {
    console.error("Failed to load watchlist from localStorage:", error);
    // Clear corrupted data
    clearWatchlist();
    return [];
  }
};

/**
 * Clear watchlist from localStorage
 */
export const clearWatchlist = (): void => {
  try {
    localStorage.removeItem(WATCHLIST_STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear watchlist from localStorage:", error);
  }
};
