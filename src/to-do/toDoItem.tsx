import { Button } from "react-bootstrap";

interface ToDoItemProps{
    index:number;
    doneTask:(index:number)=>void;
    deleteTask:(index:number)=>void;
}

export default function ToDoItem({index,doneTask, deleteTask}:ToDoItemProps){
    return(
    <>
    <Button variant='outline-danger' 
    style={{float:'right'}}
        onClick={()=>deleteTask(index)}>
            Delete
    </Button> 

    <Button variant='outline-success' 
    style={{float:'right'}}
    className="me-2"
        onClick={()=>doneTask(index)}>
            Done
    </Button>

    </>
    );
}