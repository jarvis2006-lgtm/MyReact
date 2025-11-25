import React from "react";
import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";
const Main = () => {
  return (
    <div
      style={{ backgroundColor: "lightgray", width: "600px", height: "300px" }}
    >
      <Link to="/" className="navbar">
        Main
      </Link>
      <Link to="/home" className="navbar">
        Home
      </Link>
      <Link to="/about" className="navbar">
        About
      </Link>
      <Link to="/product" className="navbar">
        Product
      </Link>
      <Outlet />
    </div>
  );
};

export default Main;
