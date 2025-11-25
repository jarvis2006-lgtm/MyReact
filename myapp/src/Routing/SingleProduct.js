import { useParams } from "react-router-dom"
import { productinfo } from "../Productinfo"

const SingleProduct=()=>{
    var {productId}=useParams();
    var item=productinfo.find((p)=>{
        return p.id===parseInt(productId);
    })
    return(<div>
        <h3>Name:{item.name}</h3>
        <img src={item.imgpath} alt="not found" width="200px" height="200px"/>
        <h3>Price:{item.price}</h3>
        <h3>Brand:{item.brand}</h3>
    </div>)
}
export default SingleProduct