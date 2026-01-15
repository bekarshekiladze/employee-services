"use client";

import { useRouter } from "next/navigation";
// import { useNavigate } from "react-router-dom";

import { Employee } from "../../../types/employee";
import { avatar } from "../../../utils/assetLoader";

interface EmployeeRowProps {
  employee: Employee;
}

export default function EmployeeRowComponent({ employee }: EmployeeRowProps) {
  // const navigate = useNavigate();
  const router = useRouter();

  const handleClick = () => {
    router.push(`/users/${employee._id}`);
  };

  return (
    <tr className="employee" onClick={handleClick}>
      {/* img */}
      <td className={`employee-img ${employee.isRemoteWork ? "remote" : ""}`}>
        <div>
          <img
            src={avatar(employee.user_avatar)}
            alt={employee.first_name}
            className="img"
          />
        </div>
      </td>
      {/* name */}
      <td className="employee-name">
        {employee.first_name} {employee.last_name}
      </td>
      {/* deparmtment */}
      <td className="employee-department">{employee.department}</td>
      {/* room */}
      <td className="employee-room">{employee.room}</td>
    </tr>
  );
}
