import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { useState } from 'react';
import { ToDoPage } from "./to-do/toDoPage";

export default function App() {
  const [task,setTask]=useState("");
  const [taskList,setTaskList]=useState<{text:string;completed:boolean;}[]>([]);

  const handleAddTask=()=>{
    if(task==="") return;

    setTaskList([...taskList,{text:task, completed:false}]);
    setTask("");
  }

  const deleteTask=(index:number)=>{
  const updatedList=[...taskList];
    updatedList.splice(index, 1);
  setTaskList(updatedList)
    };

    const doneTask=(index:number)=>{
    const updatedList=[...taskList];
    updatedList[index].completed=!updatedList[index].completed;
    setTaskList(updatedList)
    }
  
  return (
    <>
      <ToDoPage
      task={task}
      setTask={setTask}
      handleAddTask={handleAddTask}
      taskList={taskList}
      doneTask={doneTask}
      deleteTask={deleteTask}
      />
    </>
  );
}