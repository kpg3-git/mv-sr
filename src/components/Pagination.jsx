export default function Pagination({ page, setPage }) {
  return (
    <div className="flex justify-center gap-4 mt-8">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50 hover:bg-gray-500"
      >
        Prev
      </button>

      <button
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-500"
      >
        Next
      </button>
    </div>
  );
}
