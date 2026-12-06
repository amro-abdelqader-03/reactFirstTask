import React  from "react";
import { Button, Table } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import array from "./array";
import { Link, useNavigate } from "react-router-dom";

function Home() {
    let history = useNavigate();

    // Function to set the ID, Name, and Value in local storage
    function setID(id, customerName, accountNumber, accountType) {
        localStorage.setItem("id", id);
        localStorage.setItem("customerName", customerName);
        localStorage.setItem("accountNumber", accountNumber);
        localStorage.setItem("accountType", accountType);
    }
    // Function to delete an entry
    function deleted(id) {
        let index = array.findIndex(item => item.id === id);

        // Deleting the entry with the specified index
        array.splice(index, 1);

        // Redirecting to the same page to re-render
        history("/");
    }

    return (
        <div style={{ margin: "2rem" }}>
            <h1 className="text-center mb-4">Account Management</h1>
            <Table striped bordered hover responsive className="shadow-sm">
                <thead className="thead-dark">
                    <tr>
                        <th>customerName</th>
                        <th>accountNumber</th>
                        <th>accountType</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {array.map((item, index) => {
                        return (
                            <tr key={index}>
                                <td>{item.customerName}</td>
                                <td>{item.accountNumber}</td>
                                <td>{item.accountType}</td>
                                <td>
                                    <Link to={`/edit/${item.id}`}>
                                        <Button
                                            onClick={() => setID(item.id, item.customerName, item.accountNumber, item.accountType)}
                                            variant="info"
                                            className="me-2"
                                        >
                                            Update
                                        </Button>
                                    </Link>
                                    <Button
                                        onClick={() => deleted(item.id)}
                                        variant="danger"
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </Table>
            <div className="d-grid gap-2 mt-4">
                <Link to="/create">
                    <Button variant="success" size="lg">
                        Create New Account
                    </Button>
                </Link>
            </div>
        </div>
    );
}

export default Home;