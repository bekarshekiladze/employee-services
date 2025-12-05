import { Employee } from "../../types/employee.js";
import { getData } from "./getData.js";

export const getUser = async (id: string) => {
  const employees: Employee[] = await getData("/assets/data/employees.json");
  const user = employees.find((e) => e._id === id);

  return user || null;
};
