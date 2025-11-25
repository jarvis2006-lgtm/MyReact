// import logo from "./logo.svg";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
//import Booklist from "./Booklist";
// import Booklist2 from "./Booklist2";
// import USeStateArrayOfObjects from "./UseState/USeStateArrayOfObjects";
// import Product from "./Product";
// import UseEffect from "./UseEffect/UseEffect";
// import Control_Input_Form from "./Forms/Control_Input_Form.js";
// import Multi_Input_Form from "./Forms/Multi_Input_Form.js";
// import UseRefDemo from "./UseRefHook/UseRefDemo";
// import PropDrillingDemo from "./PropDrilling/PropDrillingDemo";
// import UseContextDemo from "./PropDrilling/UseContextDemo";
// import ReduceCounterDemo from "./ReduceCounter/ReduceCounterDemo";
import { BrowserRouter } from "react-router-dom";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";

import Main from "./Routing/Main";
import Home from "./Routing/Home";
import About from "./Routing/About";
import Product from "./Routing/Product";
import SingleProduct from "./Routing/SingleProduct";
function App() {
  return (
    // in react we use classname
    <div>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<h1>This is main component</h1>}></Route>
          <Route path="/home" element={<h1>This is home component</h1>}></Route>
          <Route
            path="/about"
            element={<h1>This is about component</h1>}
          ></Route> */}
          <Route path='/' element={<Main/>}>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='/product/:productId' element={SingleProduct}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <h1>Hello World</h1>
      <h3>Welcome to react class</h3> */}
      {/* calling Function in two ways */}
      {/* <Greet></Greet>  */}
      {/* <Greet />
      <Greeting />
      <Greeting2 /> */}
      {/* <Booklist></Booklist> */}
      {/* <Booklist2></Booklist2> */}
      {/* <Product></Product> */}
      {/* <USeStateArrayOfObjects></USeStateArrayOfObjects> */}
      {/* // <UseEffect></UseEffect> */}
      {/* <bookinfo /> */}
      {/* <Control_Input_Form></Control_Input_Form> */}
      {/* <Multi_Input_Form></Multi_Input_Form> */}
      {/* <UseRefDemo></UseRefDemo> */}
      {/* <PropDrillingDemo></PropDrillingDemo> */}
      {/* <UseContextDemo></UseContextDemo> */}
      {/* <ReduceCounterDemo></ReduceCounterDemo> */}
    </div>
  );
}

// function Greet() {
//   return (
//     <div>
//       <h3>Good Morning Students this is from greet function</h3>
//     </div>
//   );
// }

// Anonymous Function   it does not have a function name
// var Greeting = function () {
//   return (
//     <div>
//       <h3>Anonymous Function</h3>
//     </div>
//   );
// };
// Arrow Function
// var Greeting2 = () => {
//   return (
//     // Applying CSS in Function
//     <div style={{ color: "red", backgroundColor: "lightgray" }}>
//       <h3>Arrow Function</h3>
//     </div>
//   );
// };
export default App;
