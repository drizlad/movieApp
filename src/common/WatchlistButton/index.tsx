import { useState, useRef } from "react";
import { m } from "framer-motion";
import { FaHeart, FaRegHeart } from "react-icons/fa";

import { useWatchlist } from "@/context/watchlistContext";
import { cn } from "@/utils/helper";

interface WatchlistButtonProps {
  id: number;
  category: "movie" | "tv";
  size?: "sm" | "md" | "lg";
  className?: string;
  posterPath?: string;
  title?: string;
}

const WatchlistButton = ({
  id,
  category,
  size = "md",
  className,
  posterPath,
  title,
}: WatchlistButtonProps) => {
  const { isInWatchlist, addToWatchlist } = useWatchlist();
  const [isAnimating, setIsAnimating] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const inWatchlist = isInWatchlist(id, category);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setIsAnimating(true);
    addToWatchlist({
      id,
      category,
      poster_path: posterPath,
      title: title,
      name: title, // For TV shows, name is used instead of title
    });

    // Reset animation state after animation completes
    setTimeout(() => setIsAnimating(false), 300);
    
    // Blur the button to remove focus ring after click
    if (buttonRef.current) {
      buttonRef.current.blur();
    }
  };

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const iconVariants = {
    initial: { scale: 1 },
    animate: { scale: [1, 1.3, 1] },
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label={
        inWatchlist ? "Remove from watchlist" : "Add to watchlist"
      }
      className={cn(
        "transition-all duration-300",
        "hover:scale-110 active:scale-95",
        "text-[#ff0000] dark:text-[#ff0000]",
        "outline-none focus-visible:ring-2 focus-visible:ring-[#ff0000] focus-visible:ring-offset-2 rounded-full p-1",
        sizeClasses[size],
        className
      )}
      title={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
    >
      <m.div
        variants={iconVariants}
        initial="initial"
        animate={isAnimating ? "animate" : "initial"}
        transition={{ duration: 0.3 }}
      >
        {inWatchlist ? (
          <FaHeart className="fill-current" />
        ) : (
          <FaRegHeart className="fill-current" />
        )}
      </m.div>
    </button>
  );
};

export default WatchlistButton;
