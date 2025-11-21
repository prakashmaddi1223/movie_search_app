import React, { useEffect, useRef, useState } from "react";
import { MovieCard, Movie } from "./components/MovieCard";
import { MovieModal, MovieDetails } from "./components/MovieModal";
import { useDebounce } from "./hooks/useDebounce";
import { useWatchlist } from "./hooks/useWatchlist";
import { MOCK_GENRES, MOCK_POPULAR_MOVIES, getMovieDetails } from "./mockData";

interface Genre {
  id: number;
  name: string;
}

const App: React.FC = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [popularMovies] = useState<Movie[]>(MOCK_POPULAR_MOVIES);

  // Filters
  const [genres] = useState<Genre[]>(MOCK_GENRES);
  const [selectedGenreId, setSelectedGenreId] = useState<number | "all">("all");
  const [selectedYear, setSelectedYear] = useState<number | "any">("any");

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);

  // Infinite scroll
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [displayCount, setDisplayCount] = useState(12);

  // Watchlist
  const { items: watchlist, isInWatchlist, toggle: toggleWatchlist } =
    useWatchlist();

  // Dark / light theme
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const stored = localStorage.getItem("theme");
    if (stored === "light") return false;
    return true;
  });

  // Read URL params on first load
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") || "";
    const genreParam = params.get("genre");
    const yearParam = params.get("year");
    const movieIdParam = params.get("movieId");

    if (q) setQuery(q);

    if (genreParam && genreParam !== "all") {
      const g = Number(genreParam);
      if (!Number.isNaN(g)) setSelectedGenreId(g);
    }

    if (yearParam && yearParam !== "any") {
      const y = Number(yearParam);
      if (!Number.isNaN(y)) setSelectedYear(y);
    }

    if (movieIdParam) {
      const id = Number(movieIdParam);
      if (!Number.isNaN(id)) {
        openMovieDetails(id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync state -> URL
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);

    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");

    if (selectedGenreId === "all") params.delete("genre");
    else params.set("genre", String(selectedGenreId));

    if (selectedYear === "any") params.delete("year");
    else params.set("year", String(selectedYear));

    if (selectedMovieId) params.set("movieId", String(selectedMovieId));
    else params.delete("movieId");

    const newUrl =
      window.location.pathname +
      (params.toString() ? `?${params.toString()}` : "");
    window.history.replaceState({}, "", newUrl);
  }, [query, selectedGenreId, selectedYear, selectedMovieId]);

  // Theme effect
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  // Client-side search
  const performSearch = (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    if (!trimmedQuery) {
      setMovies([]);
      setHasSearched(false);
      return;
    }

    const filtered = MOCK_POPULAR_MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(trimmedQuery) ||
        m.overview.toLowerCase().includes(trimmedQuery)
    );
    setMovies(filtered);
    setHasSearched(true);
    setDisplayCount(12); // Reset display count on new search
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  // Auto search on debounce
  useEffect(() => {
    performSearch(debouncedQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const isShowingSearchResults = hasSearched && movies.length > 0;

  // Modal handlers
  const openMovieDetails = (id: number) => {
    setSelectedMovieId(id);
    setIsModalOpen(true);
    
    // Find movie in mock data
    const movie = MOCK_POPULAR_MOVIES.find(m => m.id === id);
    if (movie) {
      setSelectedMovie(getMovieDetails(movie));
    } else {
      setSelectedMovie(null);
    }
  };

  const closeMovieDetails = () => {
    setIsModalOpen(false);
    setSelectedMovieId(null);
    setSelectedMovie(null);
  };

  // Base list: search or popular
  const baseList =
    isShowingSearchResults && movies.length > 0 ? movies : popularMovies;

  // Year filter options
  const yearSet = new Set<number>();
  baseList.forEach((m) => {
    if (m.releaseDate) {
      const y = new Date(m.releaseDate).getFullYear();
      if (!Number.isNaN(y)) yearSet.add(y);
    }
  });
  const yearOptions = Array.from(yearSet).sort((a, b) => b - a);

  // Apply filters
  const filteredList = baseList.filter((movie) => {
    const year = movie.releaseDate
      ? new Date(movie.releaseDate).getFullYear()
      : null;

    const matchesYear = selectedYear === "any" || year === selectedYear;
    const matchesGenre =
      selectedGenreId === "all" ||
      (movie.genreIds && movie.genreIds.includes(selectedGenreId));

    return matchesYear && matchesGenre;
  });

  // Apply display limit for infinite scroll
  const displayedList = filteredList.slice(0, displayCount);
  const hasMore = displayCount < filteredList.length;

  // Infinite scroll
  useEffect(() => {
    if (!hasMore) return;
    const el = loadMoreRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting) {
          setDisplayCount(prev => Math.min(prev + 12, filteredList.length));
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0
      }
    );

    observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore, filteredList.length]);

  const listLabel = isShowingSearchResults ? "Search results" : "Popular movies";

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white transition-colors">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-gradient-to-r dark:from-indigo-900/80 dark:via-slate-900/90 dark:to-indigo-900/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              🎬 Movie Search App
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Browse 30 movies (Telugu & English), instant search, filters, infinite scroll, and watchlist with shareable URLs.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <button
              type="button"
              onClick={toggleTheme}
              className="self-end rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isDarkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
            </button>

            <form
              onSubmit={handleSubmit}
              className="flex w-full max-w-xl flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a movie (e.g. Inception)..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm shadow-inner shadow-black/5 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/40 dark:border-slate-700 dark:bg-slate-950/80 dark:shadow-black/60"
              />
              <button
                type="submit"
                className="flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/40 transition hover:bg-indigo-500"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {!hasSearched && !query && (
          <div className="mb-6 text-sm text-slate-600 dark:text-slate-400">
            <p>
              Type to search and pause to auto-search, or press{" "}
              <span className="font-semibold">Enter</span>. Your search, filters, and
              opened movie are reflected in the URL so you can share it.
            </p>
          </div>
        )}

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="rounded-full bg-slate-200 px-3 py-1 font-semibold text-slate-800 dark:bg-yellow-500/20 dark:text-yellow-300">
              {listLabel}
            </span>
            {isShowingSearchResults && (
              <span>
                Showing{" "}
                <span className="font-semibold text-indigo-600 dark:text-indigo-300">
                  {filteredList.length}
                </span>{" "}
                {filteredList.length === 1 ? "result" : "results"}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <select
              value={selectedGenreId === "all" ? "all" : selectedGenreId}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedGenreId(val === "all" ? "all" : Number(val));
                setDisplayCount(12); // Reset display count on filter change
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="all">All genres</option>
              {genres.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>

            <select
              value={selectedYear === "any" ? "any" : selectedYear}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedYear(val === "any" ? "any" : Number(val));
                setDisplayCount(12); // Reset display count on filter change
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="any">Any year</option>
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasSearched && movies.length === 0 && query.trim() && (
          <div className="mt-10 text-center text-slate-600 dark:text-slate-300">
            <p className="text-lg font-semibold">No movies found.</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try another search term or adjust your filters.
            </p>
          </div>
        )}

        {displayedList.length > 0 && (
          <section className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {displayedList.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => openMovieDetails(movie.id)}
                watchlisted={isInWatchlist(movie.id)}
                onToggleWatchlist={() => toggleWatchlist(movie)}
              />
            ))}
          </section>
        )}

        {hasMore && (
          <div ref={loadMoreRef} className="mt-6 flex justify-center">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Scroll down to load more
            </span>
          </div>
        )}

        {/* Watchlist section */}
        {watchlist.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              ⭐ Your Watchlist ({watchlist.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {watchlist.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={() => openMovieDetails(movie.id)}
                  watchlisted={true}
                  onToggleWatchlist={() => toggleWatchlist(movie)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="mt-10 border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        Movie Search Website © 2024. Built with React.
      </footer>

      <MovieModal
        isOpen={isModalOpen}
        movie={selectedMovie}
        isLoading={false}
        error={null}
        onClose={closeMovieDetails}
        watchlisted={selectedMovie ? isInWatchlist(selectedMovie.id) : false}
        onToggleWatchlist={() => {
          if (selectedMovie) {
            toggleWatchlist(selectedMovie);
          }
        }}
      />
    </div>
  );
};

export default App;
