import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";
import "./index.css";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  const addEmployee = async (data) => {
    await api.post("/employees", data);
    loadEmployees();
  };

  useEffect(() => { loadEmployees(); }, []);

  return (
    <div className="page">
      <h2>Employees</h2>

      <EmployeeForm onSubmit={addEmployee} />

      <ul>
        {employees.map((e) => (
          <li key={e.id}>
            {e.name} — {e.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
