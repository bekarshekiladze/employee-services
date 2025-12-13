import { useEffect, useState } from "react";
import { Employee } from "../types/employee";
import { API_BASE_URL } from "../config";

export default function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      const res = await fetch(`${API_BASE_URL}/users`);
      const data = await res.json();
      setEmployees(data);
      setIsLoading(false);
    };
    fetchEmployees();
  }, []);

  return { employees, isLoading };
}
