function Home(){
    return(
        <div className="relative flex w-full  overflow-hidden items-center">
            <img src="/Assets/Background.png"
            className="w-full h-[1034px] mb-[0px] object-fit"/>
       
         <div className="absolute top-[315px] right-[300px]   bg-[#DFE9F4] rounded-[20px] p-8 w-[733px] h-[503px] shadow-lg flex flex-col justify-center gap-y-10">
   
        <p className="text-sm text-gray-600 tracking-[4px] uppercase mb-2">New Arrival</p>

        <h1 className="text-4xl font-extrabold text-[#003057] leading-tight mb-2">
          Discover Our <br />
          New Collection
        </h1>

        <p className="text-gray-600 text-base mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
        </p>

        <button className="bg-[#003057] hover:bg-[#001f3f] text-white font-semibold py-3 px-8 rounded-full w-[180px] h-[65px] cursor-pointer">
          BUY NOW
        </button></div>
         <div className=" bg-[#F2F5FF] w-full h-[100px] pr-30 pl-30 mt-[949px] absolute gap-2 justify-between flex p-8 items-center  ">
    <div>
       <button> <img src="/Assets/Group 104.png" className="cursor-pointer  hover:drop-shadow-md"/></button>
    </div>
    <div>
         <button>  <img src="/Assets/Group 103.png" className="cursor-pointer  hover:drop-shadow-md"/></button>
    </div>
    <div>
        <button>   <img src="/Assets/Group 102.png" className="cursor-pointer hover:drop-shadow-md"/></button>
    </div>
    
     
</div>
        
      </div>
     
      
      
    

    )

}
export default Home;
