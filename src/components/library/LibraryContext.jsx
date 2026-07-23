import { useContext, useState, createContext, useEffect } from "react";
import { deleteReservation, getBookDetails, getBooks, getReservations, reserveBook } from "../../api";
import data from "../../../sample_data";
import { useAuth } from "../auth/AuthContext";

const LibraryContext = createContext();

export function LibraryProvider({ children }) {
  // State
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState();
  const [reservations, setReservations] = useState();
  const { token, getUserInfo } = useAuth();

  // Logic
  async function syncBooks() {
    try {
      const newBooks = await getBooks();
      setBooks(newBooks);
    } catch (e) {
      throw new Error(e);
    }
  }

  async function getBook(id) {
    try {
      const book = await getBookDetails(id);
      return book;
    } catch (e) {
      throw new Error(e);
    }
  }

  async function getAndSelectBook(id) {
    try {
      const book = await getBookDetails(id);
      setSelectedBook(book);
    } catch (e) {
      throw new Error(e);
    }
  }

  async function getReservedBooks() {
    try {
      const data = await getReservations(token);
      setReservations(data);
    } catch (e) {
      throw new Error(e);
    }
  }

  async function reserve(token, bookId) {
    try {
      const req = await reserveBook(token, bookId);
      await syncBooks();
    } catch (e) {
      throw new Error(e);
    }
  }

  async function returnBook(reservationId) {
    try {
      const req = await deleteReservation(token, reservationId);
      await getUserInfo();
      await syncBooks();
    } catch (e) {
      throw new Error(e);
    }
  }

  useEffect(() => {
    syncBooks();
  }, []);

  // Provider
  const value = { syncBooks, books, getAndSelectBook, selectedBook, getReservedBooks, reserve, returnBook };
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

// Hook
export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("Used outside of LibraryProvider");
  return context;
}
