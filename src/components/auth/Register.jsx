import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";
export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  function handleRegister(ev) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    const creds = {
      firstname: formData.get("firstname"),
      lastname: formData.get("lastname"),
      email: formData.get("email"),
      password: formData.get("password"),
    };
    register(creds);
    nav("/");
  }
  return (
    <>
      <h1>Register!</h1>
      <form onSubmit={handleRegister}>
        <label>
          First Name:
          <input name="firstname" value="Your" />
        </label>
        <label>
          Last Name:
          <input name="lastname" value="Mom" />
        </label>
        <label>
          Email:
          <input name="email" type="email" required />
        </label>
        <label>
          Password:
          <input name="password" type="password" required value="password" />
        </label>
        {/* <input type="submit" value="Login" /> */}
        <button>test</button>
      </form>
    </>
  );
}
