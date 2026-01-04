// import { useState } from "react";
// import { Role } from "../types/employee";
// import { updateUserRole } from "../services/updateUserRole";

// export default function useRoleUpdate() {
//   const [updating, setUpdating] = useState<string | null>(null);

//   const updateRole = async (
//     userId: string,
//     newRole: Role,
//     onSuccess?: (userId: string, newRole: Role) => void
//   ) => {
//     setUpdating(userId);
//     try {
//       await updateUserRole(userId, newRole);
//       onSuccess?.(userId, newRole);
//       return true;
//     } catch (error) {
//       console.error(error);
//       return false;
//     } finally {
//       setUpdating(null);
//     }
//   };
// }
