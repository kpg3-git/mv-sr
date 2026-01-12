import { useEffect, useState } from "react";
import { searchMovies } from "../api/omdbService";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import MovieCard from "../components/MovieCard";
import { getFavourites, saveFavourites } from "../utils/favourites";
import { Link } from "react-router-dom";

export default function Home() {
  const [query, setQuery] = useState("avengers");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [error, setError] = useState("");
  const [favs, setFavs] = useState(getFavourites());

  useEffect(() => {
    const fetchData = async () => {
      setError("");
      const data = await searchMovies(query, page, type);

      if (data.Response === "False") {
        setMovies([]);
        setError(data.Error);
      } else {
        setMovies(data.Search);
      }
    };

    fetchData();
  }, [query, page, type]);

  const toggleFavourite = (movie) => {
    let updatedFavs;
    const exists = favs.find((f) => f.imdbID === movie.imdbID);

    if (exists) {
      updatedFavs = favs.filter((f) => f.imdbID !== movie.imdbID);
    } else {
      updatedFavs = [...favs, movie];
    }

    setFavs(updatedFavs);
    saveFavourites(updatedFavs);
  };

  return (
    <div className="min-h-screen bg-black text-white">

      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur border-b border-gray-800 px-6 py-4">

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-red-600">
            Movie Searching App
          </h1>

          <Link
            to="/favourites"
            className="flex items-center gap-1 text-red-500
                      hover:text-red-400 hover:scale-105
                      transition duration-200"
          >
            ❤️ Favorites
          </Link>
        </div>

        {/* Search + Filter */}
        <SearchBar
          onSearch={(q) => {
            setQuery(q);
            setPage(1);
          }}
          onTypeChange={(t) => {
            setType(t);
            setPage(1);
          }}
        />

      </div>

      <div className="p-6">
        {error && <p className="text-red-500">{error}</p>}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavClick={toggleFavourite}
              isFav={favs.some((f) => f.imdbID === movie.imdbID)}
            />
          ))}
        </div>

        <Pagination page={page} setPage={setPage} />
      </div>
    </div>
  );
}
