import BookList3 from "./BookList3";

export const Book3 = (props) => {
  var { title, imgpath, author, genore } = props;
  return (
    <div className="mybook">
      <h3>{title}</h3>
      <img src={imgpath} alt="not found" width="150px"></img>
      <h3>{author}</h3>
      <h3>{genore}</h3>
    </div>
  );
};
export default BookList3;
