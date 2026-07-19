import { useAuth } from "./AuthContext";
export default function Login() {
  const { login } = useAuth();

  function handleLogin(ev) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    const creds = { email: formData.get("email"), password: formData.get("password") };
    console.log(JSON.stringify(creds));
    login(creds);
  }
  return (
    <>
      <h1>Login!</h1>
      <form onSubmit={handleLogin}>
        <label>
          First Name:
          <input name="firstName" />
        </label>
        <label>
          Last Name:
          <input name="lastName" />
        </label>
        <label>
          Email:
          <input name="email" type="email" value="naomi@roci.io" />
        </label>
        <label>
          Password:
          <input name="password" type="password" value="krypt0n0rbust" />
        </label>
        {/* <input type="submit" value="Login" /> */}
        <button>test</button>
      </form>
    </>
  );
}
