import React from "react";
import { useState } from "react";
import bookinfo from "../bookinfo";

const PropDrillingDemo = () => {
  const [books, setBooks] = useState(bookinfo);

  const removeBook = (id) => {
    const balancebooks = books.filter((book) => book.id !== id);
    setBooks(balancebooks);
  };

  return (
    <div>
      <List books={books} removeBook={removeBook} />
    </div>
  );
};

const List = ({ books, removeBook }) => {
  return (
    <div>
      {books.map((book) => (
        <div key={book.id}>
          <SingleBook book={book} removeBook={removeBook} />
        </div>
      ))}
    </div>
  );
};

const SingleBook = ({ book, removeBook }) => {
  return (
    <div>
      <h3>
        {book.id} --- {book.title}
      </h3>

      <img src={book.imgpath} alt="not found" width="150px" height="150px" />

      <h3>{book.author}</h3>

      <button onClick={() => removeBook(book.id)}>Remove Book</button>
    </div>
  );
};

export default PropDrillingDemo;
