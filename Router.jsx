import { Route, Routes } from "react-router-dom"
import MainLayout from "./src/components/Layout/MainLayout"
import Home from "./pages/Home2";


import Service from "./pages/Service2";
import Prop1 from "./src/components/AddToCart/Prop1";

function TheRouter () {
    return(
        <Routes>
       
        {/* <Route path="/" element={<MainLayout/>}>
        <Route path="Home2" element={<Home/>}/>
        <Route path="Service2" element={<Service/>}/>
        </Route> */}
        {/* <Route path="/prop1" element={<Prop1/>}/> */}
        </Routes>
        
    )
}
export default TheRouter;
