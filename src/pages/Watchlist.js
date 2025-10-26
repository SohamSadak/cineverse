import React from 'react';
import { useWatchlist } from '../context/WatchlistContext'; // 1. Import the hook
import MovieCard from '../components/MovieCard'; // 2. Import the MovieCard
import '../pages/Home.css'; // 3. We can reuse the CSS from Home!

const Watchlist = () => {
  // 4. Get the watchlist array from our global state
  const { watchlist } = useWatchlist();

  return (
    <div className="home-container">
      <h1>My Watchlist</h1>

      {/* 5. Check if the watchlist is empty */}
      {watchlist.length === 0 ? (
        <p className="empty-watchlist-message">
          Your watchlist is empty. Add some movies!
        </p>
      ) : (
        <div className="movie-grid">
          {/* 6. Map over the watchlist and render a MovieCard for each movie */}
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;