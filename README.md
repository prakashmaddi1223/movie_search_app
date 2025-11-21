# movie_search_app

A modern, responsive movie search application built with React, TypeScript, and Vite. Browse and discover movies with instant search, advanced filters, watchlist functionality, and detailed movie information.

## Features

- **Instant Search**: Search movies by title or description with auto-search on pause
- **Advanced Filters**: Filter by genre and release year
- **Watchlist**: Add/remove movies to/from personal watchlist (persisted in localStorage)
- **Movie Details**: Click any movie for detailed information in a modal
- **Dark/Light Mode**: Toggle between themes with persistence
- **Shareable URLs**: Search, filters, and opened movies are reflected in URL for easy sharing
- **Responsive Design**: Optimized for desktop and mobile devices
- **Mock Data**: Includes 30 popular movies (Telugu & English) for demonstration

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with PostCSS
- **State Management**: React hooks (useState, useEffect)
- **Routing**: URL-based state management (no external router)
- **Data**: Mock data (no external API required)

## Installation

1. **Clone the repository**:
   git clone <repository-url>
   cd movie-search-frontend


2. **Install dependencies**:
   npm install

3. **Start the development server**:
   npm run dev

4. **Open your browser** and navigate to `http://localhost:7000`

### Basic Navigation
- Search: Type in the search box and pause to auto-search, or press Enter
- Filters: Use genre and year dropdowns to filter results
- Movie Details: Click on any movie card to view detailed information
- Watchlist: Click the star icon to add/remove movies from your watchlist
- Theme Toggle: Click the theme button in the header to switch between light/dark mode


Example: `http://localhost:5173?q=inception&genre=878&year=2010&movieId=414`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally


## Styling

The application uses Tailwind CSS for styling with:
- Custom color schemes for light and dark modes
- Responsive grid layouts
- Smooth transitions and hover effects
- Backdrop blur effects for modern UI

## Development

### Adding New Movies
Edit `src/mockData.ts` to add new movies to the `MOCK_POPULAR_MOVIES` array.

### Customizing Styles
Modify `tailwind.config.cjs` for theme customization or add custom CSS in `src/index.css`.

### Extending Features
- Add more filters in `App.tsx`
- Implement real API integration by replacing mock data
- Add user authentication for persistent watchlists
