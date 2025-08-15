import Prop3 from "./Prop3";

function Prop2({username,age,data,setData}) {
    return(
        <div>
            You did this {username}
            
            <span> data right now is  <button className="bg-blue-white border- w-[20px] rounded-2xl shadow-lg text-black" onClick={()=> setData(data-1)}> - </button>
         <span className="bg-blue-white border- w-fit h-fit rounded-3xl shadow-lg text-black">    {data}</span></span>
            <button className="bg-blue-white border- w-[20px] rounded-2xl shadow-lg text-black" onClick={()=> setData(data+1)}> +</button>
            <Prop3 userAge={age} />
        </div>
    )
}
export default Prop2;