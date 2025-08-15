import { useState } from "react";
import Prop2 from "./Prop2";

function Prop1() {
    const userData={ name:"Hari", age:21, role:"Admin"}
    const [data, setData]=useState(0)
    return(
        <div className="mt-50">
               
            <Prop2 username={userData.name} age={userData.age} data={data} setData={setData}  />
            </div>
    )

}
export default Prop1;