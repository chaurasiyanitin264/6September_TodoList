import {createSlice} from "@reduxjs/toolkit"
const cartSlice=createSlice({
name:'todo',
initialState:{
    task:[]
},
reducers:{
    AddtoCart:(state,actions)=>{
        state.task.push(actions.payload);
    },
    DeleteTask:(state,actions)=>{
        state.task=state.task.filter(task=>task.id!==actions.payload)
    },
    completeTask:(state,actions)=>{
        const task=state.task.find((task)=>task.id===actions.payload)
      if(task)
      {
          task.status=true;
      }
    },
        UncompleteTask:(state,actions)=>{
        const task=state.task.find((task)=>task.id===actions.payload)
        if(task){
            task.status=false;
        }
    },
    EditTask:(state,actions)=>{
        const task=state.task.find(task=>task.id===actions.payload.myid);
        if(task)
        {
            task.work=actions.payload.input;
        }
    }

}
})
export const {AddtoCart,DeleteTask,completeTask,UncompleteTask,EditTask}=cartSlice.actions;
export default cartSlice.reducer;