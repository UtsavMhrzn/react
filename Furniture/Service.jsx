function Service() {
  return (
    <div className="w-full bg-white flex flex-col items-center">
      <div className="w-full max-w-[1200px] mt-50  flex flex-col items-center gap-6">

          <div>
          <span className="text-[32px] font-bold text-[#333333]">How It Works</span>
        </div>

        
        <div>
          <span className="text-xl text-[#666666] font-normal mont">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </span>
        </div>

        
        <div className="flex flex-wrap justify-center gap-12 mt-8">
          
          <div className="flex flex-col items-center text-center max-w-[350px]">
            <img src="/Assets/Work1.png" />
            <div className="text-[24px] font-semibold text-[#333333] mt-4">
              Purchase Securely
            </div>
            <div className="text-[18px] text-[#666666] leading-[28px] font-normal mont mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
          </div>


          <div className="flex flex-col items-center text-center max-w-[350px]">
            <img src="/Assets/Work2.png" />
            <div className="text-[24px] font-semibold text-[#333333] mt-4">
              Ships From Warehouse
            </div>
            <div className="text-[18px] text-[#666666] leading-[28px] font-normal mont mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
          </div>

          <div className="flex flex-col items-center text-center max-w-[350px]">
            <img src="/Assets/Work3.png" />
            <div className="text-[24px] font-semibold text-[#333333] mt-4">
              Style Your Room
            </div>
            <div className="text-[18px] text-[#666666] leading-[28px] font-normal mont mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
          </div>
        </div>

     
      </div>
    </div>
  );
}
export default Service;
