import { Link } from "react-router-dom";
import { FaHeart, FaFilm, FaTv } from "react-icons/fa";

import { cn } from "@/utils/helper";
import { textColor } from "@/styles";

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
      <div className="relative">
        <FaHeart className="text-6xl text-gray-400 dark:text-gray-600" />
        <div className="absolute -top-2 -right-2">
          <div className="w-4 h-4 bg-[#ff0000] rounded-full animate-pulse" />
        </div>
      </div>

      <div className="text-center space-y-3">
        <h2
          className={cn(
            "text-2xl font-bold",
            textColor
          )}
        >
          Your watchlist is empty
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          Start adding movies and TV shows you want to watch! Click the heart
          icon on any movie or show detail page to add it to your watchlist.
        </p>
      </div>

      <div className="flex gap-4 mt-4">
        <Link
          to="/movie"
          className="flex items-center gap-2 px-4 py-2 bg-[#ff0000] text-white rounded-full hover:bg-[#cc0000] transition-colors duration-300"
        >
          <FaFilm />
          <span>Browse Movies</span>
        </Link>
        <Link
          to="/tv"
          className="flex items-center gap-2 px-4 py-2 bg-[#ff0000] text-white rounded-full hover:bg-[#cc0000] transition-colors duration-300"
        >
          <FaTv />
          <span>Browse TV Shows</span>
        </Link>
      </div>
    </div>
  );
};

export default EmptyState;
