export default function Book({ book }) {
  //   console.log(book[Object.keys(book)]);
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
