import { getData } from "./getData.js";
export const getUser = async (id) => {
    const employees = await getData("/assets/data/employees.json");
    const user = employees.find((e) => e._id === id);
    return user || null;
};
//# sourceMappingURL=getUser.js.map