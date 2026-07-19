import { useContext, useState, createContext, useEffect } from "react";
import { getBook, getBooks } from "../../api";
import data from "../../../sample_data";
const LibraryContext = createContext();
export function LibraryProvider({ children }) {
  // State (remove sample data and use useEffect)
  const [books, setBooks] = useState(data);
  const [selectedBook, setSelectedBook] = useState();

  // Logic
  async function syncBooks() {
    const books = await getBooks();
    setBooks(books);
  }

  async function getSelectedBook(id) {
    const book = await getBook(id);
    setSelectedBook(book);
  }

  // useEffect(() => {
  //   syncBooks();
  // }, []);

  // Provider
  const value = { syncBooks, books, getSelectedBook, selectedBook };
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("Used outside of LibraryProvider");
  return context;
}
