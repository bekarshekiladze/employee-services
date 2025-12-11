import { getData } from "../../../utils/getData.js";

export const getEmployees = async () => {
  const employees = await getData("http://localhost:3000/users");
  return employees;
};
