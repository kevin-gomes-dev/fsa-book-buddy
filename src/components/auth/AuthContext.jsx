import { useContext, useState, createContext } from "react";
import { loginOrRegister } from "../../api";
const AuthContext = createContext();
export function AuthProvider({ children }) {
  // State
  const [token, setToken] = useState(sessionStorage.getItem("token"));

  // Logic
  async function login(creds) {
    const data = await loginOrRegister(creds, true);
    console.log(data);
    setToken(data.token);
    sessionStorage.setItem("token", data.token);
  }

  // Register
  async function register(creds) {
    const data = await loginOrRegister(creds, false);
    console.log(data);
    setToken(data.token);
    sessionStorage.setItem("token", data.token);
  }

  // Logout
  async function logout() {
    setToken(null);
    sessionStorage.removeItem("token");
  }

  // Provider
  const value = { token, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("Used outside of AuthProvider");
  return context;
}
