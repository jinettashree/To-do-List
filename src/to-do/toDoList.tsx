import { ListGroup } from "react-bootstrap";
import ToDoItem from "./toDoItem";
interface ToDoListProps{
    taskList:{text:string;completed:boolean;}[]
    doneTask:(index:number)=>void;
    deleteTask:(index:number)=>void;
}
export default function ToDoList({taskList, doneTask,deleteTask}:ToDoListProps){
return(
<>
    <ListGroup className="mt-3 text-start border-0">
        {taskList.map((item,index)=>(
            <ListGroup.Item key={index}>
                <span>
                {item.completed?(
                    <span style={{ textDecoration: "line-through", color: "green", }}>
                        {item.text}
                    </span>
                ):(
                    item.text
                )
                }
                </span>
                <ToDoItem
                index={index}
                doneTask={doneTask}
                deleteTask={deleteTask}/>
            </ListGroup.Item>
        ))}
    </ListGroup>
</>
);
}