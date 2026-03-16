import { useState } from "react";
import "../EmployeeForm.css";

function EmployeeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const newEmployee = {
      EmployeeId: Date.now(),
      name,
      email,
      title,
      department
    };

    const existingEmployees =
      JSON.parse(localStorage.getItem("employees")) || [];

    const updatedEmployees = [...existingEmployees, newEmployee];

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setName("");
    setEmail("");
    setTitle("");
    setDepartment("");

    alert("Employee added successfully!");
  };

  return (
    <div className="employee-form">
      <h2>New Employee Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

export default EmployeeForm;