import { Route, Routes } from "react-router";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Books from "./components/library/Books";
import Layout from "./components/layout/Layout";
import Account from "./components/auth/Account";
import BookDetail from "./components/library/BookDetail";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Books />} />
        <Route path="/books" element={<Books />} />
        <Route path="logout" element={<h2>You are currently logged out.</h2>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/books/:bookId" element={<BookDetail />} />
        <Route path="/account" element={<Account />} />
        <Route path="*" element={<h1>Error 404: Page not found</h1>} />
      </Route>
    </Routes>
  );
}
