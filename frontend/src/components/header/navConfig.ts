import { Role } from "../../types/employee";

interface NavItem {
  label: string;
  path: string;
  roles: Role[];
}
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Address Book",
    path: "/",
    roles: ["Admin", "Employee", "HR"],
  },
  {
    label: "Settings",
    path: "/settings",
    roles: ["Admin"],
  },
];
