import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext.jsx";

export default function BookCard({ book }) {
  const { dispatch } = useReadingList();

  return (
    <div className="flex flex-col justify-between rounded-lg border border-gray-200 p-4 shadow-sm transition hover:shadow-md">
      <Link to={`/books/${book.id}`} className="block">
        <h2 className="text-lg font-semibold">{book.title}</h2>
        <p className="text-gray-600">by {book.author}</p>
        {book.genre?.name && (
          <span className="mt-2 inline-block rounded bg-blue-100 px-2 py-1 text-xs text-blue-800">
            {book.genre.name}
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={() => dispatch({ type: "ADD_BOOK", payload: book })}
        className="mt-4 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
      >
        Add to Reading List
      </button>
    </div>
  );
}