import { useContext, useState, createContext, useEffect } from "react";
import { deleteReservation, getBookDetails, getBooks, getReservations, reserveBook } from "../../api";
import data from "../../../sample_data";
import { useAuth } from "../auth/AuthContext";
const LibraryContext = createContext();
export function LibraryProvider({ children }) {
  // State (remove sample data and use useEffect)
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState();
  const [reservations, setReservations] = useState();
  const { token, getUserInfo } = useAuth();

  // Logic
  async function syncBooks() {
    const newBooks = await getBooks();
    setBooks(newBooks);
  }

  async function getBook(id) {
    const book = await getBookDetails(id);
    return book;
  }

  async function getAndSelectBook(id) {
    const book = await getBook(id);
    setSelectedBook(book);
  }

  async function getReservedBooks() {
    const data = await getReservations(token);
    setReservations(data);
  }

  async function reserve(token, bookId) {
    const req = await reserveBook(token, bookId);
    await syncBooks();
  }

  async function returnBook(reservationId) {
    const req = await deleteReservation(token, reservationId);
    await getUserInfo();
    await syncBooks();
  }

  useEffect(() => {
    syncBooks();
    console.log("books");
  }, []);

  // Provider
  const value = { syncBooks, books, getAndSelectBook, selectedBook, getReservedBooks, reserve, returnBook };
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("Used outside of LibraryProvider");
  return context;
}
