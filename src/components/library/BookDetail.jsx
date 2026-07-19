import { useParams } from "react-router";
import { useEffect } from "react";
import { getBook } from "../../api";
import { useLibrary } from "./LibraryContext";
import Book from "./Book";

export default function BookDetail() {
  const { bookId } = useParams();
  const { getSelectedBook, selectedBook } = useLibrary();
  useEffect(() => {
    getSelectedBook(bookId);
  }, []);
  return (
    <>
      <h1>Book Detail</h1>
      {selectedBook && (
        <figure id="selectedBook">
          <Book book={selectedBook} />
        </figure>
      )}
    </>
  );
}
