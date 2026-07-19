import axios from "axios";
const API = import.meta.env.VITE_API;

/**
 * Private helper to log errors of requests, meant to be used in the catch block
 * @param {*} error
 */
function logError(error, funcName = "") {
  console.error("Error in " + funcName);
  if (error.response) {
    console.error("data", error.response.data);
    console.error("status", error.response.status);
    console.error("headers", error.response.headers);
  } else if (error.request) {
    console.error("No response from server", error.request);
  } else console.error("Unknown request error", error.message);
}

/**
 * GET all books from API
 * @return {*} The request's data
 */
export async function getBooks() {
  try {
    const req = await axios.get(API + "/books");
    if (req.status === 200) return req.data;
  } catch (e) {
    logError(e, "getBooks");
    return [];
  }
}

/**
 * GET a single book from API
 * @param {number} id The id of the book you wish to get
 * @return {*} The request's data
 */
export async function getBook(id) {
  try {
    const req = await axios.get(API + "/books/" + id);
    if (req.status === 200) return req.data;
  } catch (e) {
    logError(e, "getBook");
    return null;
  }
}

/**
 * Does a POST request to login/register depending on bool
 * @param {object} credentials Your credentials to login/register, different for either
 * @param {boolean} isLogin Whether logging in (true) or registering (false)
 * @return {*} The request's data
 */
export async function loginOrRegister(credentials, isLogin) {
  const url = isLogin ? "/users/login" : "/users/register";
  try {
    const req = await axios.post(API + url, credentials);
    if (req.status === 200) return req.data;
  } catch (e) {
    logError(e, "getBook");
    return null;
  }
}

/**
 * GET account info
 * @param {string} token The logged in account's token
 */
export async function getAccountDetails(token) {
  try {
    const req = await axios.get(API + "/users/me", { headers: { Authorization: "Bearer " + token } });
    if (req.status === 200) return req.data;
  } catch (e) {
    logError(e, "getAccountDetails");
    return null;
  }
}
