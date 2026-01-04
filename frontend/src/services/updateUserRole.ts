// import { API_BASE_URL } from "../config";
// import { Role } from "../types/employee";

// export async function updateUserRole(
//   userId: string,
//   role: Role
// ): Promise<void> {
//   const response = await fetch(`${API_BASE_URL}/users/${userId}/role`, {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ role }),
//   });

//   if (!response.ok) {
//     const error = await response.json();
//     throw new Error(error.message || "Failed to update role");
//   }
// }
