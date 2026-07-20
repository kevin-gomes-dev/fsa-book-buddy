import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  function handleLogin(formData) {
    // ev.preventDefault();
    // const formData = new FormData(ev.target);
    const creds = { email: formData.get("email"), password: formData.get("password") };
    login(creds);
    nav("/books");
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
        <button>Login</button>
      </form>
    </>
  );
}
