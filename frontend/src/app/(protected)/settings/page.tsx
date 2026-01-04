"use client";

import SettingsComponent from "@/components/SettingsComponent";
import useEmployees from "@/hooks/useEmployees";

export default function page() {
  const { employees, isLoading, updateEmployeeRole, updatingUserId } =
    useEmployees();

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <SettingsComponent
      employees={employees}
      updateEmployeeRole={updateEmployeeRole}
    />
  );
}
