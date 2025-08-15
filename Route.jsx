import { Route, Routes } from "react-router-dom";
import Navsec from "./src/components/Navsec";
import Home from "./Furniture/Home";
import Service from "./Furniture/Service";
import Information from "./Furniture/Information";
import Products from "./Furniture/Products";
import Contact from "./Furniture/Contact";
import Gallery from "./Furniture/Gallery";
import Prop1 from "./src/components/AddToCart/Prop1";
import Cart from "./Furniture/Cart";

function TheFurniture() {
    return(
       <Routes>
        <Route path="/" element={<Navsec/>}>
        <Route index element={<Home/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="service" element={<Prop1/>}/>
        <Route path="Information" element={<Information/>}/>
        <Route path="Products" element={<Products/>}/>
        <Route path="Gallery" element={<Gallery/>}/>
        <Route path="Contact" element={<Contact/>}/>
        <Route path="Cart" element={<Cart/>}/>
      

        </Route>
       </Routes>
    )
}
export default TheFurniture;