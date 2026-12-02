import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext.jsx";

export default function Navbar() {
  const { readingList } = useReadingList();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link to="/">Catalog</Link>
      <Link to="/reading-list">Reading List ({readingList.length})</Link>
      <Link to="/book-space">Book a Space</Link>
      {token ? (
        <button onClick={handleLogout}>Log Out</button>
      ) : (
        <>
          <Link to="/login">Log In</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}