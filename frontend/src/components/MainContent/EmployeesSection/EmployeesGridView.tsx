import { Employee } from "../../../types/employee";
import EmployeeCardComponent from "./EmployeeCardComponent";

interface EmployeesGridViewProps {
  employees: Employee[];
  isActive: boolean;
}
export default function EmployeesGridView({
  employees,
  isActive,
}: EmployeesGridViewProps) {
  return (
    <div className={`employee-grid ${isActive ? "active" : ""}`}>
      {employees.map((employee) => (
        <EmployeeCardComponent key={employee._id} employee={employee} />
      ))}
    </div>
  );
}
