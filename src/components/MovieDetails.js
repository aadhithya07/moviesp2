import React from 'react';

const MovieDetails = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-gray-900 rounded-xl max-w-3xl w-full border border-gray-700 overflow-hidden relative shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white hover:text-yellow-500 text-3xl font-bold z-10"
        >
          &times;
        </button>
        
        <div className="flex flex-col md:flex-row">
          <img 
            src={movie.poster} 
            alt={movie.title} 
            className="w-full md:w-1/3 h-64 md:h-auto object-cover" 
          />
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-2">{movie.title}</h2>
            <div className="flex gap-3 mb-4">
              <span className="bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">{movie.year}</span>
              <span className="border border-gray-600 text-gray-300 px-2 py-1 rounded text-xs">Rating: {movie.avgRating}</span>
            </div>
            <h3 className="text-yellow-500 font-bold uppercase text-xs tracking-widest mb-2">Overview</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">{movie.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;