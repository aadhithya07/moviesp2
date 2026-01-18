import React, { useState } from 'react';

const MovieCard = ({ movie, onOpen }) => {
  const [userRating, setUserRating] = useState(0);

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-xl hover:scale-105 transition-transform duration-300">
      <img 
        src={movie.poster} 
        alt={movie.title} 
        className="w-full h-80 object-cover cursor-pointer"
        onClick={() => onOpen(movie)}
      />
      <div className="p-4">
        <h3 className="font-bold text-lg truncate text-white">{movie.title}</h3>
        <p className="text-gray-400 text-sm mb-2">{movie.year}</p>
        
        <div className="flex items-center gap-1 mb-3">
          <span className="text-yellow-500 font-bold">★ {movie.avgRating}</span>
          <span className="text-gray-500 text-xs">/ 10</span>
        </div>
        
        <div className="border-t border-gray-700 pt-3">
          <p className="text-[10px] uppercase text-gray-500 font-bold mb-1">Rate It:</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star}
                onClick={() => setUserRating(star)}
                className={`text-xl ${star <= userRating ? 'text-yellow-400' : 'text-gray-600'}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;