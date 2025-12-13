import { Employee } from "../../../types/employee";
import MobileEmployeeCard from "./MobileEmployeeCard";

interface MobileEmployeesListProps {
  employees: Employee[];
}

export default function MobileEmployeesList({
  employees,
}: MobileEmployeesListProps) {
  return (
    <section className="employees-mobile">
      <div className="center">
        <p className="employees-count">
          <span className="count">{employees.length}</span> employees displayed
        </p>
        <div className="employees-list">
          {employees.map((employee) => {
            return (
              <MobileEmployeeCard employee={employee} key={employee._id} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
