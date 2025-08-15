import { useState } from "react"

const TaskAdd = () => {
    const[taskName, setTaskName] = useState()
    const [task,setTask] = useState()
    return(
        <div>
            <input  className="bg-black text-white" onChange={(e) => setTaskName(e.target.value)}/>
            <button onClick={() => setTask(taskName)}>Add Task</button>

            <div className="mt-10 text-blue-300 ">
                {task}
            </div>
        </div>
    )
}
export default TaskAdd;