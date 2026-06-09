import { useState } from "react";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "John Doe",
      role: "Software Engineer",
      department: "Engineering",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Product Manager",
      department: "Product",
    },
  ]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const addEmployee = () => {
    if (!name || !role || !department) {
      alert("Please fill all fields");
      return;
    }
    const newEmployee = {
      id: Date.now(),
      name,
      role,
      department,
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setRole("");
    setDepartment("");
  };
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Employee Dashboard</h2>
      <form
        className="bg-white text-black p-6 rounded-lg shadow-md flex flex-col gap-4 mb-6"
        onSubmit={(e) => {
          e.preventDefault();
          addEmployee();
        }}
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Add Employee
        </button>
      </form>
      {employees.map((employee) => (
        <div
          key={employee.name}
          className="border border-gray-300 rounded-lg p-4 m-4 shadow-lg bg-white text-black"
        >
          <h3 className="text-lg font-semibold">{employee.name}</h3>
          <p>
            <strong>Role:</strong> {employee.role}
          </p>
          <p>
            <strong>Department:</strong> {employee.department}
          </p>
        </div>
      ))}
      <p>Count: {employees.length}</p>
    </div>
  );
}

export default EmployeeDashboard;
