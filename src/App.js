import React, { useState, useEffect } from 'react';
import MovieCard from './components/MovieCard';
import MovieDetails from './components/MovieDetails';
import SearchBar from './components/SearchBar';

const API_KEY = process.env.REACT_APP_TMDB_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMovies = async (searchTerm = '', year = '') => {
    setLoading(true);
    // Default to popular movies 
    let endpoint = `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
    
    // Switch to search if user typed something 
    if (searchTerm) {
      endpoint = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}`;
      if (year) {
        endpoint += `&primary_release_year=${year}`; // 
      }
    }

    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <header className="bg-black p-6 border-b border-gray-800 shadow-md">
        <div className="container mx-auto">
          <h1 className="text-3xl font-black text-yellow-500 tracking-tighter">IMDb LITE</h1>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <SearchBar onSearch={fetchMovies} />

        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={{
                  id: movie.id,
                  title: movie.title,
                  year: movie.release_date ? movie.release_date.split('-')[0] : 'N/A',
                  avgRating: movie.vote_average,
                  poster: movie.poster_path 
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                    : 'https://via.placeholder.com/500x750?text=No+Poster',
                  description: movie.overview
                }}
                onOpen={setSelectedMovie}
              />
            ))}
          </div>
        )}
      </main>

      <MovieDetails 
        movie={selectedMovie} 
        onClose={() => setSelectedMovie(null)} 
      />
    </div>
  );
}

export default App;