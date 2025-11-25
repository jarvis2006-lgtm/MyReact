import React from "react";
import { useState } from "react";
export const UseStateData01 = () => {
  // var name = "Yash";
  var [name, setname] = useState("Yash");
  var changeName = () => {
    console.log(name);
    setname("Prathamesh");
    console.log(name);
  };
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={changeName}>Change Name</button>
    </div>
  );
};

export default UseStateData01;
