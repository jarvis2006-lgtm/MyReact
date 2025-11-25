import { useEffect, useState } from "react";
export const UseEffect = () => {
  var [name, setname] = useState("Yash");
  var changeName = () => {
    setname("Dev");
  };
  useEffect(() => {
    alert("Hello,Good Morning"); //empty dependency to stop alert []
  });
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={changeName}>Change Name</button>
      <h3>This is useEffect component</h3>
    </div>
  );
};

export default UseEffect;
