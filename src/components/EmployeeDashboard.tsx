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
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const addEmployee = () => {
    if (!name || !role || !department) {
      alert("Please fill all fields");
      return;
    }
    const newEmployee = {
      id: editingId || Date.now(),
      name,
      role,
      department,
    };
    setEmployees([...employees, newEmployee]);
    setEditingId(null);
    setIsEditing(false);
    setName("");
    setRole("");
    setDepartment("");
  };
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };
  const editEmployee = (id: number) => {
    const employeeToEdit = employees.find((employee) => employee.id === id);
    if (employeeToEdit) {
      setIsEditing(true);
      setEditingId(id);
      setName(employeeToEdit.name);
      setRole(employeeToEdit.role);
      setDepartment(employeeToEdit.department);
      deleteEmployee(id);
    }
  };
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Employee Dashboard</h2>
      <form
        className="bg-white text-black p-6 rounded-lg shadow-md flex flex-row gap-4 mb-6"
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
          {isEditing ? "Update Employee" : "Add Employee"}
        </button>
      </form>
      <div className="flex justify-end mb-4 col-md-12">
        <input
          type="text"
          placeholder="Search Employee"
          className="col-md-3 border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {filteredEmployees.map((employee) => (
        <div
          key={employee.name}
          className="border border-gray-300 rounded-lg p-4 m-4 shadow-lg bg-white text-black flex flex-row justify-between items-center"
        >
          <h3 className="text-lg font-semibold">{employee.name}</h3>
          <p>
            <strong>Role:</strong> {employee.role}
          </p>
          <p>
            <strong>Department:</strong> {employee.department}
          </p>
          <button
            type="button"
            className="bg-yellow-400 text-white px-4 py-1 rounded-md hover:bg-yellow-600 transition"
            onClick={() => editEmployee(employee.id)}
          >
            Edit
          </button>
          <button
            type="button"
            className="bg-red-400 text-white px-4 py-1 rounded-md hover:bg-red-600 transition"
            onClick={() => deleteEmployee(employee.id)}
          >
            Delete
          </button>
        </div>
      ))}
      <p>Count: {filteredEmployees.length}</p>
    </div>
  );
}

export default EmployeeDashboard;
