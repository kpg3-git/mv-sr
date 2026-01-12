import noPoster from "../assets/no-poster.png";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, onFavClick, isFav }) {
  return (
    <div className="relative hover:scale-105 transition">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : noPoster}
          alt={movie.Title}
          className="rounded h-72 w-full object-cover"
          onError={(e) => {
            e.target.src = noPoster;
          }}
        />
        <p className="mt-2 text-sm font-semibold text-center text-white">
          {movie.Title}
        </p>
      </Link>

      <button
        onClick={() => onFavClick(movie)}
        className="absolute top-2 right-2 text-xl"
      >
        {isFav ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
