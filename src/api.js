import axios from "axios";
const API = import.meta.env.VITE_API;

/** GET all books from API */
export async function getBooks() {
  try {
    const req = await axios.get(API + "/books");
    if (req.status === 200) return req.data;
  } catch (e) {
    console.error(e);
    return [];
  }
}

/**
 * GET a single book from API
 * @param {number} id The id of the book you wish to get
 */
export async function getBook(id) {
  try {
    const req = await axios.get(API + "/books/" + id);
    if (req.status === 200) return req.data;
  } catch (e) {
    console.error(e);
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
    const req = await axios.post(API + url, JSON.stringify(credentials));
    if (req.status === 200) return req.data;
    console.log("Request gave a bad status code: ", req.status, req.statusText, req.data.message);
    return {};
  } catch (e) {
    console.error(e);
    return {};
  }
}
