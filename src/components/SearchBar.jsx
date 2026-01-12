export default function SearchBar({ onSearch, onTypeChange }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search movies..."
        className="p-3 rounded bg-gray-800 text-white w-full
             border border-gray-700
             focus:outline-none
             focus:ring-2 focus:ring-red-600
             hover:border-red-500
             transition duration-200"
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        className="p-3 rounded bg-gray-800 text-white
             border border-gray-700
             hover:border-red-500
             focus:outline-none
             focus:ring-2 focus:ring-red-600
             transition duration-200"
        onChange={(e) => onTypeChange(e.target.value)}
      >
        <option value="">All</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>
    </div>
  );
}
