import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../api/omdbService";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <p className="text-white">Loading...</p>;

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <Link to="/" className="text-red-500">⬅ Back</Link>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        <img src={movie.Poster} className="w-64 rounded" />

        <div>
          <h1 className="text-3xl font-bold">{movie.Title}</h1>
          <p className="text-gray-400">{movie.Year} • {movie.Genre}</p>
          <p className="mt-4">{movie.Plot}</p>

          <p className="mt-2"><b>Cast:</b> {movie.Actors}</p>
          <p><b>Rating:</b> ⭐ {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}
