import React from "react";
import { WatchlistButton } from "./WatchlistButton";

export interface Movie {
  id: number;
  title: string;
  overview: string;
  posterPath: string | null;
  releaseDate: string;
  voteAverage: number;
  voteCount: number;
  genreIds?: number[];
}

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
  watchlisted?: boolean;
  onToggleWatchlist?: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onClick,
  watchlisted,
  onToggleWatchlist
}) => {
  const rawPoster = movie.posterPath;
  const posterUrl = rawPoster
    ? rawPoster.startsWith("http")
      ? rawPoster
      : rawPoster // Use the poster path directly since it's already a full URL
    : "https://via.placeholder.com/500x750?text=No+Image";

  const year = movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : "N/A";

  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-2xl bg-slate-900 shadow-lg shadow-slate-900/50 hover:shadow-xl hover:shadow-indigo-500/40 transition-transform hover:-translate-y-1 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-72 w-full overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-yellow-300">
          ⭐ {movie.voteAverage.toFixed(1)}{" "}
          <span className="text-[10px] text-slate-300">({movie.voteCount})</span>
        </div>
        <div className="absolute top-2 left-2">
          <WatchlistButton isActive={!!watchlisted} onToggle={onToggleWatchlist} small />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-lg font-semibold">{movie.title}</h3>
        <p className="mt-1 text-xs text-slate-400">{year}</p>
        <p className="mt-2 line-clamp-3 text-sm text-slate-300">{movie.overview}</p>
      </div>
    </div>
  );
};
