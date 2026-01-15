import { Employee, Role } from "../types/employee";
import { useState } from "react";
import { avatar } from "../utils/assetLoader";
// import { NavLink } from "react-router-dom";
import Link from "next/link";

interface SettingsComponentProps {
  employees: Employee[];
  updateEmployeeRole: (userId: string, role: Role) => Promise<boolean>;
  // updatingUserId: string | null;
}

export default function SettingsComponent({
  employees,
  updateEmployeeRole,
}: SettingsComponentProps) {
  const [filter, setFilter] = useState("");

  const filteredEmployees = employees.filter((emp) => {
    const searchTerm = filter.toLowerCase();
    return (
      emp.first_name.toLowerCase().includes(searchTerm) ||
      emp.last_name.toLowerCase().includes(searchTerm) ||
      emp.first_native_name.toLowerCase().includes(searchTerm) ||
      emp.last_native_name.toLowerCase().includes(searchTerm)
    );
  });

  const handleRoleClick = async (userId: string, newRole: Role) => {
    const success = await updateEmployeeRole(userId, newRole);
    if (success) console.log("You successfully updated a role");
  };

  return (
    <section className="section settings-section">
      <div className="center settings-center">
        <div className="section-header settings-header">
          <h2 className="title">roles & permissions</h2>
        </div>
        <table className="settings-table">
          <thead>
            <tr>
              <th>
                <form
                  className="user-filter-form"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="search"
                    name="filter"
                    className="filter"
                    placeholder="Type to search"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  />
                </form>
              </th>
              <th>
                <h4>Address book role</h4>
              </th>
              <th>
                <h4>Vacation role</h4>
              </th>
              <th>
                <h4>Admin</h4>
              </th>
            </tr>
          </thead>
          <tbody className="employees-rows">
            {filteredEmployees.map((employee) => (
              // single user
              <tr key={employee._id} className="row user-row">
                <td>
                  <div className="user">
                    <div className="avatar-wrapper">
                      <img
                        src={avatar(employee.user_avatar)}
                        className="img avatar"
                        alt={`${employee.first_name} ${employee.last_name}`}
                      />
                    </div>
                    <Link
                      href={`/users/${employee._id}`}
                      className="name-wrapper"
                    >
                      <h5>
                        {employee.first_name} {employee.last_name}
                      </h5>
                      <h5>
                        {employee.first_native_name} {employee.last_native_name}
                      </h5>
                    </Link>
                  </div>
                </td>
                <td>
                  <div className="roles-container address-book-role">
                    <button
                      className={`role-btn btn ${
                        employee.role === "Employee" ? "active" : ""
                      }`}
                      onClick={() => {
                        handleRoleClick(employee._id, "Employee");
                      }}
                    >
                      employee
                    </button>
                    <button
                      className={`role-btn btn ${
                        employee.role === "HR" ? "active" : ""
                      }`}
                      onClick={() => {
                        handleRoleClick(employee._id, "HR");
                      }}
                    >
                      hr
                    </button>
                  </div>
                </td>
                <td>
                  <div className="roles-container vacation-role">
                    <button className="role-btn btn active">employee</button>
                    <button className="role-btn btn">PO</button>
                    <button className="role-btn btn">DD</button>
                  </div>
                </td>
                <td>
                  <div className="roles-container admin-role">
                    <button
                      className={`role-btn btn ${
                        employee.role === "Admin" ? "active" : ""
                      }`}
                      onClick={() => {
                        handleRoleClick(employee._id, "Admin");
                      }}
                    >
                      admin
                    </button>
                  </div>
                </td>
              </tr>
              // end of single user
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
