import React, { useState } from "react";

const Multi_Input_Form = () => {
  var [person, setPerson] = useState({
    uname: "",
    upassword: "",
    uemail: "",
    uage: "",
  });
  var [people, setPeople] = useState([]);
  var changeData = (event) => {
    console.log(event.target.id);
    console.log(event.target.value);
    var key = event.target.id;
    var value = event.target.value;
    setPerson({ ...person, [key]: value });
  };
  var handleSubmit = (event) => {
    event.preventDefault();
    if (person.uname && person.upassword && person.uemail && person.uage) {
      setPeople((p) => {
        return [...p, person];
      });
    }
    setPerson({ uname: "", upassword: "", uemail: "", uage: "" });
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          id="uname"
          onChange={changeData}
          value={person.uname}
        />
        <br />
        <br />
        <label>UserPassword</label>
        <input
          type="password"
          id="upassword"
          onChange={changeData}
          value={person.upassword}
        />
        <br />
        <br />
        <label>UserEmail</label>
        <input
          type="text"
          id="uemail"
          onChange={changeData}
          value={person.uemail}
        />
        <br />
        <br />
        <label>UserAge</label>
        <input
          type="number"
          id="uage"
          onChange={changeData}
          value={person.uage}
        />
        <br />
        <br />
        <input type="submit" value="submit" />
        <br />
      </form>
      <h3>
        {person.uname}---{person.upassword}---{person.uemail}---{person.uage}
      </h3>
      {people.map((person) => {
        return (
          <div>
            <h2>
              {person.uname}---{person.upassword}---{person.uemail}---
              {person.uage}
            </h2>
          </div>
        );
      })}
    </div>
  );
};

export default Multi_Input_Form;
