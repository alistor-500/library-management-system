import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="block rounded-lg border border-gray-200 p-4 shadow-sm transition hover:shadow-md"
    >
      <h2 className="text-lg font-semibold">{book.title}</h2>
      <p className="text-gray-600">by {book.author}</p>
      {book.genre?.name && (
        <span className="mt-2 inline-block rounded bg-blue-100 px-2 py-1 text-xs text-blue-800">
          {book.genre.name}
        </span>
      )}
    </Link>
  );
}
