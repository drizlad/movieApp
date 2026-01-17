import { useWatchlist } from "@/context/watchlistContext";
import { MovieCard } from "@/common";
import { EmptyState } from "./components";
import { smallMaxWidth } from "@/styles";
import { IMovie } from "@/types";

const Watchlist = () => {
  const { watchlist, getWatchlistCount } = useWatchlist();
  const count = getWatchlistCount();

  // Show empty state if no items
  if (count === 0) {
    return (
      <div className={smallMaxWidth}>
        <EmptyState />
      </div>
    );
  }

  // Convert watchlist items to IMovie format for MovieCard
  const watchlistItems: IMovie[] = watchlist.map((item) => ({
    id: String(item.id),
    poster_path: item.poster_path || "",
    original_title: item.title || item.name || "",
    name: item.name || item.title || "",
    overview: "",
    backdrop_path: "",
  }));

  return (
    <div className={smallMaxWidth}>
      <div className="py-8">
        <h1 className="text-3xl font-bold dark:text-gray-100 text-gray-900 mb-2">
          My Watchlist
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {count} {count === 1 ? "item" : "items"} saved
        </p>

        <div className="flex flex-wrap xs:gap-4 gap-[14px] justify-center">
          {watchlistItems.map((item: IMovie) => {
            const watchlistItem = watchlist.find(
              (w) => String(w.id) === item.id
            );
            const category = watchlistItem?.category || "movie";

            return (
              <div
                key={`${category}-${item.id}`}
                className="flex flex-col xs:gap-4 gap-2 xs:max-w-[170px] max-w-[124px] rounded-lg lg:mb-6 md:mb-5 sm:mb-4 mb-[10px]"
              >
                <MovieCard movie={item} category={category} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
