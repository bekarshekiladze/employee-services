import { useEffect, useState } from "react";
import { Employee, Role } from "../types/employee";
import { API_BASE_URL } from "../config";

export default function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      const res = await fetch(`${API_BASE_URL}/users`);
      const data = await res.json();
      setEmployees(data);
      setIsLoading(false);
    };
    fetchEmployees();
  }, []);

  const updateEmployeeRole = async (userId: string, newRole: Role) => {
    if (updatingUserId) return false;

    setUpdatingUserId(userId);
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}/role`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: newRole }),
      });
      if (!response.ok) throw new Error("Update failed");

      // optimistic update of state
      setEmployees((prev) =>
        prev.map((emp) =>
          emp._id === userId ? { ...emp, role: newRole } : emp
        )
      );
      return true;
    } catch (error) {
      return false;
    } finally {
      setUpdatingUserId(null);
    }
  };

  return { employees, isLoading, updatingUserId, updateEmployeeRole };
}
