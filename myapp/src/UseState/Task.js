import React from "react";
import { useState } from "react";
const Task = () => {
  var [value, setvalue] = useState(0);
  function changevalue() {
    setvalue(value + 1);
  }
  function changevalues() {
    setvalue(value - 1);
  }
  return (
    <div>
      <div>
        <h3>{value}</h3>
        <button onClick={changevalue}>Increment</button>
        <button onClick={changevalues}>Decrement</button>
      </div>
    </div>
  );
};

export default Task;
