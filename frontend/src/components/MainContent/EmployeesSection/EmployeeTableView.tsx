import { Employee } from "../../../types/employee";
import EmployeeRowComponent from "./EmployeeRowComponent";
import { icon } from "../../../utils/assetLoader";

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
        <thead>
          <tr>
            <th>
              <div className="table-header photo">
                <img src={icon("circle.svg")} alt="circle" />
                <span className="th-text">Photo</span>
              </div>
            </th>
            <th>
              <div className="table-header name">
                <img src={icon("user.svg")} alt="user" />
                <span className="th-text">Name</span>
              </div>
            </th>
            <th>
              <div className="table-header department">
                <img src={icon("briefcase.svg")} alt="briefcase" />
                <span className="th-text">Department</span>
              </div>
            </th>
            <th>
              <div className="table-header room">
                <img src={icon("door.svg")} alt="door" />
                <span className="th-text">Room</span>
              </div>
            </th>
          </tr>
          <tr className="spacer">
            <th></th>
          </tr>
        </thead>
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
