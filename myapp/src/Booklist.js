import React from "react";

/* var title = "Ideas and opinion";
var imgpath =
  "https://www.google.com/url?sa=i&url=https%3A%2F%2Farchive.org%2Fdetails%2Fideasopinionsbas00john&psig=AOvVaw0h6f7EmYbnzRoPeJOTK8nj&ust=1762582796301000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMibpN6y35ADFQAAAAAdAAAAABAE";
var author = "Albert Einstein"; */
// var person = { name: "Amit", age: 21, phone: "9874561230" };
// var samplearr = [
//   { id: 100, name: "Amit", age: 21 },
//   { id: 101, name: "Rohan", age: 22 },
// ];

const Booklist = () => {
  return (
    <div className="myclass">
      {/* <Book /> */}
      <Book1
        title="Ideas and Opinion"
        imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY466_.jpg"
      ></Book1>
      <Book1
        title="Relativity "
        imgpath="https://m.media-amazon.com/images/I/51QWmOT041L._SY445_SX342_ControlCacheEqualizer_.jpg"
      ></Book1>
      <Book1
        title="The World as I See It"
        imgpath="https://m.media-amazon.com/images/I/81RViQwXYuL._SY466_.jpg"
      ></Book1>
    </div>
  );
};

var Book1 = (props) => {
  var { title, imgpath, author, genore, children } = props;
  return (
    <div className="mybook">
      {/* <h3>{props.title}</h3>
      <img src={props.imgpath} alt="not found" width="150px" />
      <h3>{props.author}</h3> */}
      <h3>{title}</h3>
      <img src={imgpath} alt="not found" width="150px"></img>
      <h3>{author}</h3>
      <h3>{genore}</h3>
      <h3>{children}</h3>
    </div>
  );
};
// props means we can pass data from parent component to child componenets

// var Book = () => {
//   return (
//     <div>
//       <h3>Ideas and opinion</h3>
//       <img
//         src="https://m.media-amazon.com/images/I/610jKE0mMlL._SY466_.jpg"
//         alt="not found"
//         width="200px"
//       ></img>
//       <h3>Albert Einstein</h3>
//       <h3>
//         {person.name}--{person.age}--{person.phone}
//       </h3>
//       <h3>
//         {samplearr[0].id}--{samplearr[0].name}--{samplearr[0].age}
//       </h3>
//       <h3>
//         {samplearr[1].id}--{samplearr[1].name}--{samplearr[1].age}
//       </h3>
//     </div>
//   );
// };
export default Booklist;
