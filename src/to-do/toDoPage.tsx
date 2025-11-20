import { Card, Container } from "react-bootstrap";
import ToDoInput from "./toDoInput";
import ToDoList from "./toDoList";

interface ToDoPageProps{
    task: string;
    setTask: (value:string) => void;
    handleAddTask: () => void;
    taskList:{text:string;completed:boolean;}[];
    doneTask:(index:number)=>void;
    deleteTask:(index:number)=>void;
}

export function ToDoPage(props:ToDoPageProps) {
  return (
    <Container>
      <Card
        className="d-flex rounded border-dark"
        style={{
          width: "500px",
        }}
      >
        <h5>My To-Do List</h5>

        <ToDoInput
          task={props.task}
          setTask={props.setTask}
          handleAddTask={props.handleAddTask}/>
        
        <ToDoList
        taskList={props.taskList}
        doneTask={props.doneTask}
        deleteTask={props.deleteTask}/>

      </Card>
    </Container>
  );
}