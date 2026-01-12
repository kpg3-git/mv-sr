import { useState } from "react";
import { getFavourites, saveFavourites } from "../utils/favourites";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [favs, setFavs] = useState(getFavourites());

  const removeFavourite = (movie) => {
    const updated = favs.filter((f) => f.imdbID !== movie.imdbID);
    setFavs(updated);
    saveFavourites(updated);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <Link to="/" className="inline-block mb-4 text-red-500 
      hover:text-red-400 
      hover:underline 
      transition duration-200">
        ⬅ Back
      </Link>

      <h1 className="text-3xl font-bold text-red-600 mt-4 mb-6">
        Your Favorites
      </h1>

      {favs.length === 0 && (
        <p className="text-gray-400">No favorite movies yet</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {favs.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onFavClick={removeFavourite}
            isFav={true}
          />
        ))}
      </div>
    </div>
  );
}
