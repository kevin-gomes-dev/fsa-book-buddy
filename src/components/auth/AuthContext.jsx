import { useContext, useState, createContext } from "react";
import { getAccountDetails, loginOrRegister } from "../../api";
const AuthContext = createContext();
export function AuthProvider({ children }) {
  // State
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  const [userInfo, setUserInfo] = useState();

  // Route whether we are logging in or registering a new account
  async function routeAuth(creds, isLogin) {
    try {
      const data = isLogin ? await loginOrRegister(creds, true) : await loginOrRegister(creds, false);
      setToken(data.token);
      sessionStorage.setItem("token", data.token);
    } catch (e) {
      throw new Error(e);
    }
  }

  async function login(creds) {
    try {
      await routeAuth(creds, true);
    } catch (e) {
      throw Error(e);
    }
  }

  async function register(creds) {
    try {
      await routeAuth(creds, false);
    } catch (e) {
      throw Error(e);
    }
  }

  async function logout() {
    setToken(null);
    sessionStorage.removeItem("token");
  }

  async function getUserInfo() {
    try {
      const data = await getAccountDetails(token);
      setUserInfo(data);
    } catch (e) {
      throw Error(e);
    }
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
