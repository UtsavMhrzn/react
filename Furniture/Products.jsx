import { useState } from "react";
import Cart from "./Cart";

function Products(){
    const [data, setData] = useState(0)
   
    return(
     
        <div className="w-full h-full  bg-white py-0 gap-8 items-center flex flex-col ">
            <div><span className="text-[32px] flex mt-50 font-bold text-[#333333]"> Browse The Range</span> </div>
            <div><span className="text-xl text-[#666666] font-normal mont">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span></div>
            <div className="flex flex-row gap-5 items-center justify-center">
               <div> <img src="/Assets/Browse 1.png"/><div className="flex items-center justify-center py-7" ><span className="text-[24px] font-semibold  leading-[100%]font-color-[#333333]"> Dining</span></div>
               <div className="text-lg text-[#666666] font-normal mont"><span>Quantity</span></div>
               </div>
                <div> <img src="/Assets/Browse 2.png"/> <div className="flex items-center justify-center py-7" ><span className="text-[24px] font-semibold leading-[100%] font-color-[#333333]"> Living</span></div>
                <div className="text-lg text-[#666666] font-normal mont"><span>Quantity</span></div></div>
                 <div> <img src="/Assets/Browse 3.png"/> <div className="flex items-center justify-center py-7" ><span className="text-[24px] font-semibold leading-[100%] font-color-[#333333]"> Bedroom</span></div>
                 <div className="text-lg text-[#666666] font-normal mont">
                     <span>Quantity: {data}</span>
                    <button onClick={()=> setData(data + 1)}>add+ </button>
                    </div>
                    </div>
            </div>
            <div className="flex mt-20 w-full h-[1px] bg-[#D7D6D6]"></div>
                   

     </div>
    )
}
export default Products;