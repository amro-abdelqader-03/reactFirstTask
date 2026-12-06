
import { Button, Form } from 'react-bootstrap';
import "bootstrap/dist/css/bootstrap.min.css";
import array from './array';
import { useParams, useNavigate } from 'react-router-dom';

function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();

    function updated(id, customerName, accountNumber, accountType) {
        let index = array.findIndex(item => item.id === id);
        if (index !== -1) {
            array[index] = { id, customerName, accountNumber, accountType };
            navigate("/");   
        }
    }

    return (
        <div style={{ margin: "2rem" }}>
            <h1 className="text-center mb-4">Edit Account</h1>

            <Form>
                <Form.Group className="mb-3" controlId="formCustomerName">
                    <Form.Label>customerName</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter customer name"
                        defaultValue={localStorage.getItem("customerName") || ""}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formAccountNumber">
                    <Form.Label>accountNumber</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter account number"
                        defaultValue={localStorage.getItem("accountNumber") || ""}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formAccountType">
                    <Form.Label>accountType</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter account type"
                        defaultValue={localStorage.getItem("accountType") || ""}
                    />
                </Form.Group>


                <Button
                    variant="primary"
                    onClick={() => updated(
                        id,
                        document.getElementById("formCustomerName").value,
                        document.getElementById("formAccountNumber").value,
                        document.getElementById("formAccountType").value
                    )}
                >
                    Update
                </Button>
            </Form>
        </div>
    );
}

export default Edit;
