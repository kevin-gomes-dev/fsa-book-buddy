import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import { getBookDetails } from "../../api";
import { useLibrary } from "./LibraryContext";
import Book from "./Book";
import { useAuth } from "../auth/AuthContext";

export default function BookDetail() {
  const { token } = useAuth();
  const { bookId } = useParams();
  const { getAndSelectBook, selectedBook, reserve, syncBooks } = useLibrary();
  const nav = useNavigate();
  useEffect(() => {
    getAndSelectBook(bookId);
  }, []);
  return (
    <>
      <h1>Book Detail</h1>
      {selectedBook && (
        <figure id="selectedBook">
          <Book book={selectedBook} />
          {token && selectedBook.available && (
            <button
              onClick={async () => {
                reserve(token, selectedBook.id);
                nav("/books");
              }}
            >
              Reserve
            </button>
          )}
        </figure>
      )}
    </>
  );
}
