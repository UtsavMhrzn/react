function Contact(){
    return(
        <div className=" relative overflow-hidden flex flex-col  w-full h-[1034px] object-contain ">
          <div className="flex flex-col items-center mt-30 gap-9 bg-[#F2F5FF]  h-[500px] w-full ">
            <div><span className="text-[32px] flex relative mt-20 font-bold font-color-[#333333]"> Join Our Mailing List</span> </div>
            <div className=" text-center h-[51px] w-[519px]"><span className="text-xl text-[#666666] font-normal mont ">Sign up to receive inspiration, product updates, and special offers from our team.</span></div>
         
      <div className="w-[486px] relative ">
          <input
            type="email"
            placeholder="example@gmail.com"
            className="border border-[#054C73] p-4 w-full pr-[0px] h-[70px] rounded-r-none rounded-md"
           />
            <button className="bg-[#054C73] mt-0 mr-0 w-[153px] h-[70px] rounded-l-none absolute rounded-md p-4 cursor-pointer text-white ">Search</button>
         </div></div> 
         <div className=" flex w-full h-[450px] mt-0 mb-0  bg-[#03344F]">
             <div className="  flex flex-col overflow-hidden gap-6 w-[550px] h-[600px] mt-[120px] ml-[160px]">
            
               <div className="mont  flex relative ml-[6px]"> <span className=" text-[32px] text-white font-bold">Beautify Your Space</span></div>
               <div> <span className="relative mt-6 text-xl ml-[6px] text-[#666666] font-normal mont">Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</span></div>
                <div className="mont mt-3 flex relative ml-[6px]"> <span className=" text-[32px] text-white font-bold">Folllow Us</span></div>
          </div>
          <div className="mont h-fit w-80 relative flex left-[230px] mt-[120px]"> <span className=" text-[32px] text-white font-bold">Instagram Shop</span></div>
          <div className="flex flex-row   h-fit relative object-contain gap-3 mt-[200px] right-[70px]">
            <img src="/Assets/Shop1.png" />
            <img src="/Assets/Shop2.png"/>
            <img src="/Assets/Shop3.png"/>
              <img src="/Assets/Shop4.png"/>
          </div>
        </div>
         </div>
         
        
    )
}
export default Contact;