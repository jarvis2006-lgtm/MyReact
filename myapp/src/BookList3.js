import React from "react";
import { bookinfo } from "./Booklist2";
import { Book3 } from "./Book3";
export const BookList3 = () => {
  return (
    <div className="myclass">
      {bookinfo.map((book) => {
        return (
          <>
            <Book3></Book3>
          </>
        );
      })}
    </div>
  );
};

export default BookList3;
