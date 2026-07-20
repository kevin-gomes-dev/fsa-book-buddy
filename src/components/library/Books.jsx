import { Link } from "react-router";
import Book from "./Book";
import { useLibrary } from "./LibraryContext";

// TODO: Books not refreshing on checkout, wrong highlighted links

export default function Books() {
  const { books } = useLibrary();
  return (
    <>
      <h1>Books!</h1>
      <ul className="books">
        {books.map((book) => (
          <Link key={book.id} to={"/books/" + book.id} className="book">
            <li>
              <Book book={book} />
            </li>
          </Link>
        ))}
      </ul>
    </>
  );
}
