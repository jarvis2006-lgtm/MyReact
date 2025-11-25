import React from "react";
import { useState } from "react";
import bookinfo from "../bookinfo";
const USeStateArrayOfObjects = () => {
  var [books, setBooks] = useState(bookinfo);
  var removeBooks = () => {
    setBooks([]);
  };
  var addAllBooks = () => {
    setBooks(bookinfo);
  };
  var removeSingleBook = (bid) => {
    var balancebook = books.filter((book) => book.id !== bid); //100!==101,101!==101

    setBooks(balancebook);
  };
  return (
    <div>
      {books.length !== 0 ? (
        <button onClick={removeBooks}>Remove all Books</button>
      ) : (
        <button onClick={addAllBooks}>Add all Books</button>
      )}

      <table border="1">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Image</th>
            <th>Author</th>
            <th>Remove Book</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => {
            var { id, title, imgpath, author } = book;
            return (
              <tr>
                <td>{id}</td>
                <td>{title}</td>
                <td>
                  <img
                    src={imgpath}
                    alt="not found"
                    height="150px"
                    width="150px"
                  ></img>
                </td>
                <td>{author}</td>
                <td>
                  <button onClick={() => removeSingleBook(id)}>
                    Remove All Books
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default USeStateArrayOfObjects;
