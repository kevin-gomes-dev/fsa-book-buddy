import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";
import { useState } from "react";
export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState();

  async function handleRegister(formData) {
    // ev.preventDefault();
    // const formData = new FormData(ev.target);
    const creds = {
      firstname: formData.get("firstname"),
      lastname: formData.get("lastname"),
      email: formData.get("email"),
      password: formData.get("password"),
    };
    try {
      await register(creds);
      nav("/");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <h1>Register!</h1>
      <form action={handleRegister}>
        <label>
          First Name:
          <input name="firstname" />
        </label>
        <label>
          Last Name:
          <input name="lastname" />
        </label>
        <label>
          Email:
          <input name="email" type="email" required />
        </label>
        <label>
          Password:
          <input name="password" type="password" required />
        </label>
        <input type="submit" value="Register" />
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
