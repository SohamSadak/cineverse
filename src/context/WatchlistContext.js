import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Create the Context
const WatchlistContext = createContext();

// 2. Create the Provider (a component that will "provide" the state)
export const WatchlistProvider = ({ children }) => {
  // 3. The State
  // We check Local Storage for an existing watchlist, or default to an empty array
  const [watchlist, setWatchlist] = useState(
    JSON.parse(localStorage.getItem('watchlist')) || []
  );

  // 4. Save to Local Storage whenever 'watchlist' changes
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // 5. Helper Functions
  const addMovieToWatchlist = (movie) => {
    // Add the movie to the state, creating a new array
    setWatchlist([movie, ...watchlist]);
  };

  const removeMovieFromWatchlist = (movieId) => {
    // Filter out the movie with the matching ID, creating a new array
    setWatchlist(watchlist.filter((movie) => movie.id !== movieId));
  };

  // 6. Check if a movie is already in the watchlist
  const isMovieInWatchlist = (movieId) => {
    return watchlist.some((movie) => movie.id === movieId);
  };

  // 7. Pass the state and functions to all children components
  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addMovieToWatchlist,
        removeMovieFromWatchlist,
        isMovieInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

// 8. Create a custom hook for easy access (optional but very good practice)
export const useWatchlist = () => {
  return useContext(WatchlistContext);
};