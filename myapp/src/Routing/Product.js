import React from 'react'
import { productinfo } from '../Productinfo'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
    var [items,setItems]=useState(productinfo);
    
  return (
    <div>
      {items.map((product)=>{
      // return <SingleProduct product={product}></SingleProduct>
      return (
        <div>
            <h3>{product.name}</h3>
            <Link to={`/product/${product.name}`}>Click here for more details......</Link>
            </div>
        
      )
      
      })}
    </div>
  )
}
export default Product;
