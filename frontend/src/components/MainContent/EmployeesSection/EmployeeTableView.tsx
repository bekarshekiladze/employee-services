import { Employee } from "../../../types/employee";
import EmployeeRowComponent from "./EmployeeRowComponent";

interface EmployeesTableViewProps {
  employees: Employee[];
  isActive: boolean;
}

export default function EmployeeTableView({
  employees,
  isActive,
}: EmployeesTableViewProps) {
  return (
    <div className={`employees-list ${isActive ? "active" : ""}`}>
      <table className="employees-table">
        <thead></thead>
        <tbody className="employees-list-desktop">
          {employees.map((employee) => {
            return (
              <EmployeeRowComponent key={employee._id} employee={employee} />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
