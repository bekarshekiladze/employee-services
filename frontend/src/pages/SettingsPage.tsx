import SettingsComponent from "../components/SettingsComponent";
import useEmployees from "../hooks/useEmployees";

export default function SettingsPage() {
  const { employees, isLoading, updateEmployeeRole, updatingUserId } =
    useEmployees();

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <SettingsComponent
      employees={employees}
      updateEmployeeRole={updateEmployeeRole}
      updatingUserId={updatingUserId}
    />
  );
}
