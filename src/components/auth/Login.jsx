import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";
import { useState } from "react";
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState();

  async function handleLogin(formData) {
    // ev.preventDefault();
    // const formData = new FormData(ev.target);
    try {
      const creds = { email: formData.get("email"), password: formData.get("password") };
      await login(creds);
      nav("/books");
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <>
      <h1>Login!</h1>
      <form action={handleLogin}>
        <label>
          Email:
          <input name="email" type="email" required />
        </label>
        <label>
          Password:
          <input name="password" type="password" required />
        </label>
        <input type="submit" value="Login" />
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
