import React from "react";
import { Movie } from "./MovieCard";
import { WatchlistButton } from "./WatchlistButton";

export interface MovieDetails extends Movie {
  genres: string[];
  runtime: number | null;
  homepage: string | null;
  tagline: string | null;
  status: string;
  originalTitle: string;
  originalLanguage: string;
  budget: number;
  revenue: number;
  spokenLanguages: string[];
  cast: {
    id: number;
    name: string;
    character: string;
    profilePath: string | null;
  }[];
}

interface MovieModalProps {
  movie: MovieDetails | null;
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
  watchlisted: boolean;
  onToggleWatchlist?: () => void;
}

export const MovieModal: React.FC<MovieModalProps> = ({
  movie,
  isOpen,
  isLoading,
  error,
  onClose,
  watchlisted,
  onToggleWatchlist
}) => {
  if (!isOpen) return null;

  const handleClickOverlay = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const rawPoster = movie?.posterPath ?? null;
  const posterUrl = rawPoster
    ? rawPoster.startsWith("http")
      ? rawPoster
      : rawPoster // Use the poster path directly since it's already a full URL
    : "https://via.placeholder.com/500x750?text=No+Image";

  const year = movie?.releaseDate
    ? new Date(movie.releaseDate).getFullYear()
    : "N/A";

  const visibleCast = movie?.cast.slice(0, 12) ?? [];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={handleClickOverlay}
    >
      <div className="relative maxh-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-slate-950 shadow-2xl shadow-black/80">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-50 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-slate-200 shadow-lg hover:bg-black"
        >
          ✕ Close
        </button>

        <div className="flex flex-col gap-6 p-5 sm:flex-row sm:p-6">
          <div className="mx-auto flex-shrink-0 sm:mx-0 sm:w-1/3">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80">
              {isLoading ? (
                <div className="flex h-72 items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-400 border-t-transparent" />
                </div>
              ) : (
                <img
                  src={posterUrl}
                  alt={movie?.title || "Poster"}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3 sm:w-2/3">
            {isLoading && (
              <div className="mt-10 flex justify-center">
                <p className="text-sm text-slate-200">Loading details...</p>
              </div>
            )}

            {!isLoading && error && (
              <div className="rounded-xl border border-red-500/50 bg-red-950/40 px-4 py-3 text-sm text-red-100">
                {error}
              </div>
            )}

            {!isLoading && !error && movie && (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold sm:text-2xl">
                      {movie.title}{" "}
                      <span className="text-sm font-normal text-slate-400">
                        ({year})
                      </span>
                    </h2>
                    {movie.tagline && (
                      <p className="mt-1 text-sm italic text-slate-300">
                        “{movie.tagline}”
                      </p>
                    )}
                  </div>
                  <WatchlistButton
                    isActive={watchlisted}
                    onToggle={onToggleWatchlist}
                  />
                </div>

                {/* Meta info */}
                <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1">
                    ⭐ {movie.voteAverage.toFixed(1)} ({movie.voteCount} votes)
                  </span>
                  {movie.runtime !== null && (
                    <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1">
                      ⏱ {movie.runtime} min
                    </span>
                  )}
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1">
                    Status: {movie.status}
                  </span>
                  {movie.originalLanguage && (
                    <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1">
                      Language: {movie.originalLanguage.toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Genres */}
                {movie.genres.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-2 text-xs">
                    {movie.genres.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full bg-indigo-600/20 px-3 py-1 text-indigo-200"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}

                {/* Overview */}
                <div className="mt-2">
                  <h3 className="text-sm font-semibold text-slate-200">
                    Overview
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {movie.overview || "No overview available."}
                  </p>
                </div>

                {/* Cast */}
                {visibleCast.length > 0 && (
                  <div className="mt-2">
                    <h3 className="text-sm font-semibold text-slate-200">
                      Top Cast
                    </h3>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                      {visibleCast.map((c) => (
                        <div
                          key={c.id}
                          className="rounded-xl bg-slate-900/80 px-3 py-2"
                        >
                          <p className="font-semibold text-slate-100">
                            {c.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            as {c.character || "Unknown"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Extra & links unchanged */}
                {/* ... keep your existing extra info + links section ... */}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
