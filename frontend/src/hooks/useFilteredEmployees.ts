import { useMemo } from "react";
import { Employee } from "../types/employee";
import { SearchMode, SearchParams } from "../types/mainContent";

export default function useFilteredEmployees(
  employees: Employee[],
  searchMode: SearchMode,
  searchParams: SearchParams
) {
  return useMemo(() => {
    let filtered = employees;

    if (searchMode === "basic" && searchParams.search) {
      // simple search logic
      const searchLower = searchParams.search.toLowerCase();
      console.log(searchLower);

      filtered = employees.filter((emp) => {
        return (
          emp.first_name.toLowerCase().includes(searchLower) ||
          emp.last_name.toLowerCase().includes(searchLower)
        );
      });
    } else {
      // advanced search logic
      if (searchParams.name) {
        const nameLower = searchParams.name.toLowerCase();
        filtered = filtered.filter(
          (emp) =>
            emp.first_name.toLowerCase().includes(nameLower) ||
            emp.last_name.toLowerCase().includes(nameLower)
        );
      }
      if (searchParams.email) {
        filtered = filtered.filter((emp) =>
          emp.email.toLowerCase().includes(searchParams.email!.toLowerCase())
        );
      }
      if (searchParams.phone) {
        filtered = filtered.filter((emp) =>
          emp.phone.includes(searchParams.phone!)
        );
      }
      if (searchParams.skype) {
        filtered = filtered.filter((emp) =>
          emp.skype.includes(searchParams.skype!)
        );
      }
      if (searchParams.building && searchParams.building !== "any") {
        filtered = filtered.filter(
          (emp) => emp.building === searchParams.building
        );
      }
      if (searchParams.room) {
        filtered = filtered.filter((emp) =>
          emp.room.includes(searchParams.room!)
        );
      }
      if (searchParams.department && searchParams.department !== "any") {
        filtered = filtered.filter(
          (emp) => emp.department === searchParams.department
        );
      }
    }
    return filtered;
  }, [searchParams, employees, searchMode]);
}
