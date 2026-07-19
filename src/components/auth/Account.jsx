import { useEffect } from "react";
import { useAuth } from "./AuthContext";
import Book from "../library/Book";

export default function Account() {
  const { getUserInfo, userInfo } = useAuth();
  useEffect(() => {
    getUserInfo();
  }, []);

  return (
    <>
      {userInfo && (
        <>
          <main>
            <h1>User Details</h1>
            <h3>First Name: {userInfo.firstname}</h3>
            <h3>Last Name: {userInfo.lastname}</h3>
            <h3>Email: {userInfo.email}</h3>
            <ul>
              {userInfo.reservations.map((reservation) => (
                <li key={reservation.id}>
                  <Book
                    book={{
                      title: reservation.title,
                      author: reservation.author,
                      description: reservation.description,
                      coverimage: reservation.coverimage,
                      available: false,
                    }}
                  />
                </li>
              ))}
            </ul>
          </main>
        </>
      )}
    </>
  );
}
