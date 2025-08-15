import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function Navsec({data,setData})   {
    
     const links =[
        {name: 'Home', path:'/'},
        { name: 'Service', path: '/service'},
        { name: 'Information', path: '/information'},
        { name: 'Products', path: '/products'},
        { name: 'Gallery', path: '/gallery'},
        { name: 'Contact', path: '/contact'},
        { path: '/cart', img: '/Assets/Cart.png'}
    ]; 
    const navigate = useNavigate();
    const [activeLink, setactivelink] = useState()
   

    return(
        <>
        <div className=" bg-white drop-shadow-md
 flex flex-row justify-between items-center p-12 pl-25 pr-25 fixed top-0 z-50 w-full">
            <div>
        <img  src= "/Assets/SkinClinic.png" className="h-[41px] w-[170px] object-contain cursor-pointer" />
            </div>
            <div className="gap-18 hidden md:flex font-medium text-base">
               
                {links.map((link) => (
                    
                    
             
             <span 
             
             
                   
             onClick={() =>{ 
                setactivelink(link.name);
                navigate(link.path);
                }}
                
                className={`cursor-pointer
                ${activeLink === link.name ? ' underline text-[#333333]':`text-[#333333]`}  hover:drop-shadow-md`}
                >
                    {link.img && ( 
                        <img src={link.img}  className="w-10 h-10 object-contain"></img>
                    )}
                   <span> {link.name} </span></span>
                      )
                     )
                     
                    }
               
          </div>
          </div>
           <div >
                    <Outlet/>
                </div>
                </>
       
    );
}
export default Navsec;