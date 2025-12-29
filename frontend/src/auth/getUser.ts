import { API_BASE_URL } from "../config.js";
import { Employee } from "../types/employee.js";
import { getData } from "../utils/getData.js";

export const getUser = async (id: string) => {
  const employee: Employee = await getData(`${API_BASE_URL}/users/${id}`);

  return employee || null;
};
