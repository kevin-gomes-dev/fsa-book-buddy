import { useContext, useState, createContext } from "react";
import { getAccountDetails, loginOrRegister } from "../../api";
const AuthContext = createContext();
export function AuthProvider({ children }) {
  // State
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  const [userInfo, setUserInfo] = useState();

  // Route whether we are logging in or registering a new account
  async function routeAuth(creds, isLogin) {
    const data = isLogin ? await loginOrRegister(creds, true) : await loginOrRegister(creds, false);
    setToken(data.token);
    sessionStorage.setItem("token", data.token);
  }

  async function login(creds) {
    routeAuth(creds, true);
  }

  async function register(creds) {
    routeAuth(creds, false);
  }

  async function logout() {
    setToken(null);
    sessionStorage.removeItem("token");
  }

  async function getUserInfo() {
    const data = await getAccountDetails(token);
    setUserInfo(data);
  }

  // Provider
  const value = { token, login, register, logout, getUserInfo, userInfo };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("Used outside of AuthProvider");
  return context;
}
