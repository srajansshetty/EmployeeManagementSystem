
import { useState, useEffect } from "react";
import "./App.css";

function App() {

    const [employees, setEmployees] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");

    const [error, setError] = useState("");
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    // GET: Display all employees
    function getEmployees() {

        fetch("https://localhost:7213/api/Employee")
            .then(function(response) {

                if (!response.ok) {
                    throw new Error("Failed to get employees");
                }

                return response.json();
            })
            .then(function(data) {

                setEmployees(data);

            })
            .catch(function(error) {

                setError(error.message);

            });
    }

    // Load employees when page opens
    useEffect(function() {

        getEmployees();

    }, []);

    // POST: Add employee
    function addEmployee() {

        if (name === "" || email === "" ||
            department === "" || salary === "") {

            setError("Please fill all fields");
            return;
        }

        const employee = {
            name: name,
            email: email,
            department: department,
            salary: Number(salary)
        };

        fetch("https://localhost:7213/api/Employee", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)

        })
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Failed to add employee");
            }

            return response.json();

        })
        .then(function() {

            setError("");
            clearForm();
            getEmployees();

        })
        .catch(function(error) {

            setError(error.message);

        });
    }

    // PUT: Update employee
    function updateEmployee() {

        if (name === "" || email === "" ||
            department === "" || salary === "") {

            setError("Please fill all fields");
            return;
        }

        const employee = {
            id: editId,
            name: name,
            email: email,
            department: department,
            salary: Number(salary)
        };

        fetch("https://localhost:7213/api/Employee/" + editId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)

        })
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Failed to update employee");
            }

            setError("");
            clearForm();
            getEmployees();

        })
        .catch(function(error) {

            setError(error.message);

        });
    }

    // DELETE: Delete employee
    function deleteEmployee(id) {

        fetch("https://localhost:7213/api/Employee/" + id, {

            method: "DELETE"

        })
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Failed to delete employee");
            }

            setError("");
            getEmployees();

        })
        .catch(function(error) {

            setError(error.message);

        });
    }

    // EDIT: Get employee details into input fields
    function editEmployee(employee) {

        setName(employee.name);
        setEmail(employee.email);
        setDepartment(employee.department || "");
        setSalary(employee.salary || "");

        setEditId(employee.id);

        setError("");
    }

    // Clear input fields
    function clearForm() {

        setName("");
        setEmail("");
        setDepartment("");
        setSalary("");

        setEditId(null);
    }

    // SEARCH: Search employees by name
    const filteredEmployees = employees.filter(function(employee) {

        return employee.name.toLowerCase().includes(search.toLowerCase());

    });

    return (

        <div className="app-container">

            <h1>Employee Management System</h1>

            <h2>
                {editId !== null ? "Update Employee" : "Add Employee"}
            </h2>

            <p>Name</p>
            <input
                type="text"
                value={name}
                onChange={function(event) {
                    setName(event.target.value);
                }}
                placeholder="Enter name"
            />

            <p>Email</p>
            <input
                type="email"
                value={email}
                onChange={function(event) {
                    setEmail(event.target.value);
                }}
                placeholder="Enter email"
            />

            <p>Department</p>
            <input
                type="text"
                value={department}
                onChange={function(event) {
                    setDepartment(event.target.value);
                }}
                placeholder="Enter department"
            />

            <p>Salary</p>
            <input
                type="number"
                value={salary}
                onChange={function(event) {
                    setSalary(event.target.value);
                }}
                placeholder="Enter salary"
            />

            <br /><br />

            <button onClick={function() {

                if (editId !== null) {
                    updateEmployee();
                }
                else {
                    addEmployee();
                }

            }}>
                {editId !== null ? "Update Employee" : "Add Employee"}
            </button>

            {editId !== null && (

                <button onClick={clearForm}>
                    Cancel Edit
                </button>

            )}

            <p>{error}</p>

            <hr />

            <h2>Employee List</h2>

            <input
                type="text"
                value={search}
                onChange={function(event) {
                    setSearch(event.target.value);
                }}
                placeholder="Search employee by name"
            />

            <br /><br />

            {filteredEmployees.map(function(employee) {

                return (

                    <div key={employee.id}>

                        <p>Name: {employee.name}</p>

                        <p>Email: {employee.email}</p>

                        <p>Department: {employee.department}</p>

                        <p>Salary: {employee.salary}</p>

                        <button onClick={function() {
                            editEmployee(employee);
                        }}>
                            Edit
                        </button>

                        <button onClick={function() {
                            deleteEmployee(employee.id);
                        }}>
                            Delete
                        </button>

                        <hr />

                    </div>

                );

            })}

        </div>

    );

}

export default App;
