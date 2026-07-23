/**
 * @typedef Book A book
 * @property {string} coverimage The link to an image of the book
 * @property {string} title
 * @property {string} author
 * @property {string} description
 * @property {boolean} available Boolean for if it's available or not
 */

/**
 * @param {object} props Standard reactjs
 * @param {Book} props.book The book to display
 * @returns {*} A figure component with the book, title given class name "bookTitle"
 */
export default function Book({ book }) {
  return (
    <figure>
      <img src={book.coverimage} alt={book.title + " Cover Image"} />
      <h2 className="bookTitle">{book.title}</h2>
      <h3>{book.author}</h3>
      <p>{book.description}</p>
      {book.available ? <h3 className="available">Available!</h3> : <h3 className="unavailable">Unavailable</h3>}
    </figure>
  );
}
