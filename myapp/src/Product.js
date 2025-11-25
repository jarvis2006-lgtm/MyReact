import React from "react";
import { productinfo } from "./Productinfo";
const Product = () => {
  return (
    <div className="myclass">
      {productinfo.map((products) => {
        var { name, imgpath, price, brand } = products;
        return (
          <div>
            <img src={imgpath} alt="not found" height="150px" />
            <p>{name}</p>
            <p>{price}</p>
            <p>{brand}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Product;
