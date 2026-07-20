import { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import Book from "../library/Book";
import { useLibrary } from "../library/LibraryContext";
import { NavLink } from "react-router";
export default function Account() {
  const [bookReturned, setBookReturned] = useState(false);
  const { getUserInfo, userInfo } = useAuth();
  const { books, getReservedBooks, returnBook, syncBooks } = useLibrary();

  useEffect(() => {
    getUserInfo();
    syncBooks();
    setBookReturned(false);
  }, [bookReturned]);

  return (
    <>
      {userInfo ? (
        <>
          <main>
            <h1>User Details</h1>
            <h3>First Name: {userInfo.firstname}</h3>
            <h3>Last Name: {userInfo.lastname}</h3>
            <h3>Email: {userInfo.email}</h3>
            <h3>Books:</h3>

            <ul>
              {userInfo.reservations.map((reservation) => (
                <li key={reservation.id} className="book">
                  <Book book={books.find((book) => book.id === reservation.bookid)} />
                  <button
                    onClick={async () => {
                      returnBook(reservation.id);
                      setBookReturned(true);
                    }}
                  >
                    Return
                  </button>
                </li>
              ))}
            </ul>
          </main>
        </>
      ) : (
        <>
          <h2>Please either log in or register an account to view your details.</h2>
          <nav>
            <NavLink to={"/login"}>Login</NavLink>
            <NavLink to={"/register"}>Register</NavLink>
          </nav>
        </>
      )}
    </>
  );
}
