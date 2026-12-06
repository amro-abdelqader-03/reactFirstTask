
import { Button, Form } from 'react-bootstrap';
import "bootstrap/dist/css/bootstrap.min.css";
import array from './array';
import { useParams, useNavigate } from 'react-router-dom';

function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();

    function updated(id, name, value) {
        let index = array.findIndex(item => item.id === id);
        if (index !== -1) {
            array[index] = { id, name, value };
            navigate("/");   
        }
    }

    return (
        <div style={{ margin: "2rem" }}>
            <h1 className="text-center mb-4">Edit Item</h1>

            <Form>
                <Form.Group className="mb-3" controlId="formName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter name"
                        defaultValue={localStorage.getItem("Name") || ""}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formValue">
                    <Form.Label>Value</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter value"
                        defaultValue={localStorage.getItem("Value") || ""}
                    />
                </Form.Group>

                <Button
                    variant="primary"
                    onClick={() => updated(
                        id,
                        document.getElementById("formName").value,
                        document.getElementById("formValue").value
                    )}
                >
                    Update
                </Button>
            </Form>
        </div>
    );
}

export default Edit;
