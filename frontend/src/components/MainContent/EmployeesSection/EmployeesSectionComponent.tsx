import { Employee } from "../../../types/employee";
import { ViewMode } from "../../../types/mainContent";
import EmployeesGridView from "./EmployeesGridView";
import EmployeesToolbar from "./EmployeesToolbar";
import EmployeeTableView from "./EmployeeTableView";

interface EmployeesSectionProps {
  employees: Employee[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export default function EmployeesSectionComponent({
  employees,
  viewMode,
  onViewModeChange,
}: EmployeesSectionProps) {
  return (
    <section className="employees-section">
      <EmployeesToolbar
        count={employees.length}
        onViewModeChange={onViewModeChange}
        viewMode={viewMode}
      />
      <EmployeesGridView employees={employees} isActive={viewMode === "grid"} />
      <EmployeeTableView employees={employees} isActive={viewMode === "list"} />
    </section>
  );
}
