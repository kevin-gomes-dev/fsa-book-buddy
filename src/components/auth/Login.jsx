import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  function handleLogin(ev) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    const creds = { email: formData.get("email"), password: formData.get("password") };
    login(creds);
    nav("/");
  }
  return (
    <>
      <h1>Login!</h1>
      <form onSubmit={handleLogin}>
        <label>
          Email:
          <input name="email" type="email" required />
        </label>
        <label>
          Password:
          <input name="password" type="password" required />
        </label>
        <button>test</button>
      </form>
    </>
  );
}
