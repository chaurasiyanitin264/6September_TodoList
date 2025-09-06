import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AddtoCart,completeTask,DeleteTask, EditTask, UncompleteTask } from "./cartSlice";
const App = () => {
  const [input, setInput] = useState("");
  const [btnstatus,setBtnstatus]=useState(true);
  const [myid,setMyid]=useState("");
  console.log(input)

  const Data = useSelector((state) => state.todo.task)
  const dispatch = useDispatch();
  const handleSubmit = () => {
    dispatch(AddtoCart({ id: Date.now(), work: input, status: false }))
    setInput("")
  }

  const DeleteData=(id)=>{
    dispatch(DeleteTask(id))
  }

  const complete=(id)=>{
    dispatch(completeTask(id))
  }
  const uncomplete=(id)=>{
    dispatch(UncompleteTask(id))
  }

  const editt=(id,work)=>{
    setInput(work);
    setMyid(id);
    setBtnstatus(false)
  }

  const EditDataSave=()=>{
    dispatch(EditTask({myid,input}));
    setInput("");
    setBtnstatus(true);
  }
  let sno;
  const ans = Data.map((key,index) => {
    return (
      <>
        <tr key={key.id}>
          <td>{index + 1}</td>  {/* Serial number */}
          {/* <td>{key.work}</td> */}
          <td>
            {key.status ? (
              <div style={{color:"red",textDecoration:"through-line"}}>{key.work}</div>
            ):(
              <div style={{color:"black"}}>{key.work}</div>
            )}
          </td>
          <td>
            <button onClick={()=>{DeleteData(key.id)}}>Delete</button>
          </td>

          <td>
            <button onClick={()=>{complete(key.id)}}>Complete</button>
          </td>

             <td>
            <button onClick={()=>{uncomplete(key.id)}}>Complete</button>
          </td>
          <td onClick={()=>{editt(key.id,key.work)}}>Edit</td>
        </tr>
      </>
    )
  })

  return (
    <>
      Enter Task:<input type="text"
        value={input} onChange={(e) => { setInput(e.target.value) }} />
      {btnstatus ? <button onClick={handleSubmit}>submit</button>
      : <button onClick={EditDataSave}>EditData</button>}
      {ans}
    </>
  )
}
export default App;