import { React, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import "bootstrap/dist/css/bootstrap.min.css";
import array from './array';
import { v4 as uuid } from 'uuid';
import { useNavigate, Link } from 'react-router-dom';

function Create() {
    // state variables for name and value
    const [customerName, setCustomerName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [accountType, setAccountType] = useState('');

    // useNavigate hook to navigate to different routes
    let history = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (customerName.trim() === '' || accountNumber.trim() === '') {
            alert('Please fill in both fields');
            return;
        }
        // create a new item with a unique id, name, and value
        const newItem = {
            id: uuid(),
            customerName: customerName.toLocaleLowerCase(),
            accountNumber: accountNumber,
            accountType: accountType
        };
        // add the new item to the array
        array.push(newItem);
        // navigate to the home page after submission
        history('/');
    }

    return (
        <div>
            <Form
                className="d-grid gap-2"
                style={{ margin: "5rem" }}
            >
                {/* Fetching a value from input textfirld 
                    in a setname using usestate*/}
                <Form.Group
                    className="mb-3"
                    controlId="formBasicName"
                >
                    <Form.Control
                        onChange={(e) =>
                            setCustomerName(e.target.value)
                        }
                        type="text"
                        placeholder="Enter Customer Name"
                        required
                    />
                </Form.Group>

                {/* Fetching a value from input textfirld in
                    a setage using usestate*/}
                <Form.Group
                    className="mb-3"
                    controlId="formBasicAccountNumber"
                >
                    <Form.Control
                        onChange={(e) =>
                            setAccountNumber(e.target.value)
                        }
                        type="number"
                        placeholder="Enter Account Number"
                        required
                    />
                </Form.Group>

                <Form.Group
                    className="mb-3"
                    controlId="formBasicAccountType"
                >
                    <Form.Control
                        onChange={(e) =>
                            setAccountType(e.target.value)
                        }
                        type="text"
                        placeholder="Enter Account Type"
                        required
                    />
                </Form.Group>

                {/* handing a onclick event in button for
                    firing a function */}
                <Button
                    onClick={(e) => handleSubmit(e)}
                    variant="primary"
                    type="submit"
                >
                    Submit
                </Button>

                {/* Redirecting back to home page */}
                <Link className="d-grid gap-2" to="/">
                    <Button variant="info" size="lg">
                        Home
                    </Button>
                </Link>
            </Form>
        </div>
    );
}

export default Create;