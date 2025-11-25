import React from "react";

const UseStateData = () => {
  var name = "Yash";
  var changeName = () => {
    console.log(name);
    name = "Prathamesh";
    console.log(name);
  };
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={changeName}>Change Name</button>
    </div>
  );
};

export default UseStateData;
