import { useReadingList } from "../context/ReadingListContext";

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  if (readingList.length === 0) {
    return <p className="p-4">Your reading list is empty.</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">My Reading List</h1>
      <ul>
        {readingList.map((book) => (
          <li key={book.id} className="flex gap-4 mb-2">
            <span>{book.title}</span>
            <button
              onClick={() => dispatch({ type: "REMOVE_BOOK", payload: book.id })}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => dispatch({ type: "CLEAR_LIST" })}>
        Clear List
      </button>
    </div>
  );
}