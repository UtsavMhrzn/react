function Information(){
    return(
        <div className=" relative flex flex-row overflow-hidden  relative h-[1034px] w-full bg-[#F2F5FF] object-fit  ">
            <div className=" absolute flex flex-col gap-6 w-[550px] h-[600px] top-[250px] left-[160px]">
            
               <div className="mont"> <span className=" text-[32px] font-bold">Beautify Your Space</span></div>
               <div> <span className="text-xl text-[#666666] font-normal mont">Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</span></div>
            <button className="text-white  rounded-full hover:bg-[#001f3f] h-[65px] text-lg mt-4 w-[195px] bg-[#054C73] cursor-pointer shadow-lg hover:shadow-lg">Learn More</button>
        </div> 
        <div className=" mt-[200px] h-[]w-[400px]relative object-fit">
            <img src="/Assets/Ellipse 5.png" className="absolute w-[360px] right-[150px] top-[390px] h-[360px] object-cntain"/>
            <img src="/Assets/Mask.png" className="absolute top-[200px] right-[215px] w-[500px] h-[750px] object-contain"/>
        </div>
        </div>
    )
}
export default Information;