import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav>
      <NavLink to={"/"}>Home</NavLink>
      <NavLink to={"login"}>Login</NavLink>
      <NavLink to={"/logout"}>Logout</NavLink>
      <NavLink to={"/books"}>Books</NavLink>
      <NavLink to={"/register"}>Register</NavLink>
      <NavLink to={"/account"}>Account</NavLink>
    </nav>
  );
}
