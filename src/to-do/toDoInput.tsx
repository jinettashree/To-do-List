import {Col, Form, Row, Button} from 'react-bootstrap';

interface ToDoInputProps {
    task: string;
    setTask: (value:string) => void;
    handleAddTask: () => void;
}

export default function ToDoInput({task, setTask, handleAddTask}: ToDoInputProps){
    return(
    <>
        <Row className='mt-4'>
        <Col md={10}>
            <Form>
                <Form.Group>
                    <Form.Control
                    type="text"
                    placeholder="Add your new To-Do" 
                    value={task}
                    onChange={(e)=>setTask(e.target.value)
                    }
                    />
                </Form.Group>
            </Form>
        </Col>

        <Col md={2}>
                <Button variant='outline-primary' onClick={handleAddTask}>Add</Button>
        </Col>
        </Row>
    </>
    );
}